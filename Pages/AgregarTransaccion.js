import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import TransactionForm from "../components/transaccion/TransactionForm";

export default function AgregarTransaccion() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Transaction.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      navigate(createPageUrl("Dashboard"));
    },
  });

  const handleSubmit = async (data) => {
    setIsProcessing(true);
    try {
      await createMutation.mutateAsync(data);
    } catch (error) {
      console.error("Error creating transaction:", error);
    }
    setIsProcessing(false);
  };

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
            AGREGAR MOVIMIENTO
          </h1>
          <p className="text-lg font-bold text-black/60 mt-1">
            Registra tus ingresos y gastos
          </p>
        </div>
      </div>

      {/* Form */}
      <TransactionForm 
        onSubmit={handleSubmit}
        onCancel={() => navigate(createPageUrl("Dashboard"))}
        isProcessing={isProcessing}
      />
    </div>
  );
}