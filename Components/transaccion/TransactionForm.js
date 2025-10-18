import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, XCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { format } from 'date-fns';

const FUENTES_INGRESO = [
  "Salario",
  "Freelance",
  "Negocio",
  "Inversiones",
  "Venta",
  "Regalo",
  "Otro"
];

const CATEGORIAS_GASTO = [
  "Alimentación",
  "Transporte",
  "Vivienda",
  "Servicios",
  "Entretenimiento",
  "Salud",
  "Educación",
  "Ropa",
  "Tecnología",
  "Otro"
];

export default function TransactionForm({ onSubmit, onCancel, isProcessing }) {
  const [formData, setFormData] = useState({
    tipo: "gasto",
    monto: "",
    nombre: "",
    fuente: "",
    persona: "",
    fecha: format(new Date(), 'yyyy-MM-dd'),
    notas: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      monto: parseFloat(formData.monto)
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const fuentesOpciones = formData.tipo === "ingreso" ? FUENTES_INGRESO : CATEGORIAS_GASTO;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tipo de Transacción */}
      <div className="bg-[#FFE66D] neo-brutal-border neo-brutal-shadow p-6">
        <Label className="text-lg font-black text-black uppercase mb-4 block">
          TIPO DE MOVIMIENTO
        </Label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleChange("tipo", "ingreso")}
            className={`neo-brutal-btn p-6 ${
              formData.tipo === "ingreso" ? "bg-[#95E1D3]" : "bg-white"
            } text-black`}
          >
            <TrendingUp className="w-8 h-8 mx-auto mb-2" strokeWidth={3} />
            <span className="text-xl font-black">INGRESO</span>
          </button>
          <button
            type="button"
            onClick={() => handleChange("tipo", "gasto")}
            className={`neo-brutal-btn p-6 ${
              formData.tipo === "gasto" ? "bg-[#FF6B6B]" : "bg-white"
            } text-black`}
          >
            <TrendingDown className="w-8 h-8 mx-auto mb-2" strokeWidth={3} />
            <span className="text-xl font-black">GASTO</span>
          </button>
        </div>
      </div>

      {/* Datos Principales */}
      <div className={`${formData.tipo === "ingreso" ? "bg-[#95E1D3]" : "bg-[#FFB6C1]"} neo-brutal-border neo-brutal-shadow p-6`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="nombre" className="text-base font-black text-black uppercase mb-2 block">
              Nombre del {formData.tipo}
            </Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => handleChange("nombre", e.target.value)}
              placeholder={formData.tipo === "ingreso" ? "ej: Salario Diciembre" : "ej: Mercado del mes"}
              required
              className="neo-brutal-border bg-white text-black font-bold text-lg h-14"
            />
          </div>

          <div>
            <Label htmlFor="monto" className="text-base font-black text-black uppercase mb-2 block">
              Monto (COP)
            </Label>
            <Input
              id="monto"
              type="number"
              value={formData.monto}
              onChange={(e) => handleChange("monto", e.target.value)}
              placeholder="0"
              required
              min="0"
              step="1000"
              className="neo-brutal-border bg-white text-black font-black text-2xl h-14"
            />
          </div>

          <div>
            <Label htmlFor="fuente" className="text-base font-black text-black uppercase mb-2 block">
              {formData.tipo === "ingreso" ? "Fuente de ingreso" : "Categoría"}
            </Label>
            <Select value={formData.fuente} onValueChange={(value) => handleChange("fuente", value)}>
              <SelectTrigger className="neo-brutal-border bg-white font-bold text-lg h-14">
                <SelectValue placeholder="Selecciona..." />
              </SelectTrigger>
              <SelectContent className="neo-brutal-border bg-white">
                {fuentesOpciones.map((opcion) => (
                  <SelectItem key={opcion} value={opcion} className="font-bold text-lg">
                    {opcion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="persona" className="text-base font-black text-black uppercase mb-2 block">
              Registrado por
            </Label>
            <Input
              id="persona"
              value={formData.persona}
              onChange={(e) => handleChange("persona", e.target.value)}
              placeholder="Tu nombre"
              required
              className="neo-brutal-border bg-white text-black font-bold text-lg h-14"
            />
          </div>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="bg-white neo-brutal-border neo-brutal-shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="fecha" className="text-base font-black text-black uppercase mb-2 block">
              Fecha
            </Label>
            <Input
              id="fecha"
              type="date"
              value={formData.fecha}
              onChange={(e) => handleChange("fecha", e.target.value)}
              required
              className="neo-brutal-border bg-[#FAFAF9] text-black font-bold text-lg h-14"
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="notas" className="text-base font-black text-black uppercase mb-2 block">
              Notas (Opcional)
            </Label>
            <Textarea
              id="notas"
              value={formData.notas}
              onChange={(e) => handleChange("notas", e.target.value)}
              placeholder="Agrega detalles adicionales..."
              rows={4}
              className="neo-brutal-border bg-[#FAFAF9] text-black font-bold text-base resize-none"
            />
          </div>
        </div>
      </div>

      {/* Botones */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className="neo-brutal-btn bg-white text-black px-8 py-4 text-lg flex-1"
        >
          <XCircle className="w-6 h-6 inline mr-2" strokeWidth={3} />
          CANCELAR
        </button>
        <button
          type="submit"
          disabled={isProcessing}
          className={`neo-brutal-btn ${
            formData.tipo === "ingreso" ? "bg-[#95E1D3]" : "bg-[#FF6B6B]"
          } text-black px-8 py-4 text-lg flex-1`}
        >
          <Save className="w-6 h-6 inline mr-2" strokeWidth={3} />
          {isProcessing ? "GUARDANDO..." : "GUARDAR"}
        </button>
      </div>
    </form>
  );
}