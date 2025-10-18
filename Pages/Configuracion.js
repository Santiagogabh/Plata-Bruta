
import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Save, DollarSign, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Configuracion() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: currentUser, isLoading } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const [balanceInicial, setBalanceInicial] = useState("");

  React.useEffect(() => {
    if (currentUser) {
      setBalanceInicial(currentUser.balance_inicial?.toString() ?? "637000");
    }
  }, [currentUser]);

  const updateMutation = useMutation({
    mutationFn: (data) => base44.auth.updateMe(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      navigate(createPageUrl("Dashboard"));
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateMutation.mutateAsync({
      balance_inicial: parseFloat(balanceInicial)
    });
  };

  const formatCOP = (amount) => {
    if (!amount) return "$0 COP";
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-2xl font-black text-black">CARGANDO...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(createPageUrl("Dashboard"))}
          className="neo-brutal-btn bg-white text-black p-3"
        >
          <ArrowLeft className="w-6 h-6" strokeWidth={3} />
        </button>
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-black uppercase">
            CONFIGURACIÓN
          </h1>
          <p className="text-lg font-bold text-black/60 mt-1">
            Establece tu balance inicial
          </p>
        </div>
      </div>

      {/* Explicación */}
      <div className="bg-[#4ECDC4] neo-brutal-border neo-brutal-shadow p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="bg-white neo-brutal-border p-3">
            <Settings className="w-8 h-8 text-black" strokeWidth={3} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-black uppercase mb-2">
              ¿QUÉ ES EL BALANCE INICIAL?
            </h2>
            <p className="text-lg font-bold text-black/80 leading-relaxed">
              Es la cantidad de plata con la que empezaste. Tu balance total será este monto inicial 
              MÁS todos tus ingresos MENOS todos tus gastos registrados.
            </p>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit}>
        <div className="bg-[#FFE66D] neo-brutal-border neo-brutal-shadow p-8 mb-6">
          <Label htmlFor="balance_inicial" className="text-2xl font-black text-black uppercase mb-4 block">
            BALANCE INICIAL EN COP
          </Label>
          
          <div className="space-y-4">
            <Input
              id="balance_inicial"
              type="number"
              value={balanceInicial}
              onChange={(e) => setBalanceInicial(e.target.value)}
              placeholder="637000"
              required
              min="0"
              step="1000"
              className="neo-brutal-border bg-white text-black font-black text-3xl h-20 text-center"
            />
            
            <div className="bg-white neo-brutal-border p-4 text-center">
              <p className="text-sm font-bold text-black/60 uppercase mb-1">Vista Previa:</p>
              <p className="text-3xl font-black text-black">
                {formatCOP(parseFloat(balanceInicial) || 0)}
              </p>
            </div>
          </div>
        </div>

        {/* Cálculo Visual */}
        <div className="bg-white neo-brutal-border neo-brutal-shadow p-8 mb-6">
          <h3 className="text-2xl font-black text-black uppercase mb-6 border-b-4 border-black pb-2">
            📊 CÁLCULO DEL BALANCE TOTAL
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-[#FAFAF9] neo-brutal-border">
              <span className="text-lg font-bold text-black">Balance Inicial:</span>
              <span className="text-2xl font-black text-black">
                {formatCOP(parseFloat(balanceInicial) || 0)}
              </span>
            </div>
            
            <div className="flex justify-center">
              <div className="text-3xl font-black text-black">+</div>
            </div>
            
            <div className="flex justify-between items-center p-4 bg-[#95E1D3] neo-brutal-border">
              <span className="text-lg font-bold text-black">Todos tus Ingresos</span>
              <span className="text-2xl font-black text-black">+ $$$</span>
            </div>
            
            <div className="flex justify-center">
              <div className="text-3xl font-black text-black">-</div>
            </div>
            
            <div className="flex justify-between items-center p-4 bg-[#FF6B6B] neo-brutal-border">
              <span className="text-lg font-bold text-black">Todos tus Gastos</span>
              <span className="text-2xl font-black text-black">- $$$</span>
            </div>
            
            <div className="flex justify-center">
              <div className="text-3xl font-black text-black">=</div>
            </div>
            
            <div className="flex justify-between items-center p-6 bg-[#FFE66D] neo-brutal-border">
              <span className="text-xl font-black text-black uppercase">Balance Total:</span>
              <span className="text-3xl font-black text-black">💰 TOTAL</span>
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex flex-col md:flex-row gap-4">
          <button
            type="button"
            onClick={() => navigate(createPageUrl("Dashboard"))}
            className="neo-brutal-btn bg-white text-black px-8 py-4 text-lg flex-1"
          >
            CANCELAR
          </button>
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="neo-brutal-btn bg-[#95E1D3] text-black px-8 py-4 text-lg flex-1"
          >
            <Save className="w-6 h-6 inline mr-2" strokeWidth={3} />
            {updateMutation.isPending ? "GUARDANDO..." : "GUARDAR BALANCE INICIAL"}
          </button>
        </div>
      </form>
    </div>
  );
}