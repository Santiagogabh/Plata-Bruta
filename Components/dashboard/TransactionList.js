import React, { useMemo, useState } from 'react';
import { format, startOfMonth, endOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';
import { TrendingUp, TrendingDown, User, Tag, Calendar, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function TransactionList({ transactions, selectedMonth, isLoading }) {
  const [filterType, setFilterType] = useState("todas");

  const filteredTransactions = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);

    let filtered = transactions.filter(t => {
      const tDate = new Date(t.fecha);
      return tDate >= monthStart && tDate <= monthEnd;
    });

    if (filterType !== "todas") {
      filtered = filtered.filter(t => t.tipo === filterType);
    }

    return filtered;
  }, [transactions, selectedMonth, filterType]);

  const formatCOP = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white neo-brutal-border neo-brutal-shadow p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b-4 border-black">
        <h2 className="text-2xl font-black text-black uppercase">
          💸 MOVIMIENTOS DEL MES
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterType("todas")}
            className={`neo-brutal-btn px-4 py-2 text-sm ${filterType === "todas" ? "bg-[#FFE66D]" : "bg-white"} text-black`}
          >
            TODAS
          </button>
          <button
            onClick={() => setFilterType("ingreso")}
            className={`neo-brutal-btn px-4 py-2 text-sm ${filterType === "ingreso" ? "bg-[#95E1D3]" : "bg-white"} text-black`}
          >
            INGRESOS
          </button>
          <button
            onClick={() => setFilterType("gasto")}
            className={`neo-brutal-btn px-4 py-2 text-sm ${filterType === "gasto" ? "bg-[#FF6B6B]" : "bg-white"} text-black`}
          >
            GASTOS
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array(5).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-2xl font-black text-black/40 uppercase">
            No hay transacciones este mes
          </p>
          <p className="text-lg font-bold text-black/30 mt-2">
            ¡Empieza a registrar tus movimientos!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`neo-brutal-border p-4 ${
                transaction.tipo === "ingreso" ? "bg-[#95E1D3]/30" : "bg-[#FFB6C1]/30"
              } hover:scale-102 transition-transform`}
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`neo-brutal-border p-2 ${
                      transaction.tipo === "ingreso" ? "bg-[#95E1D3]" : "bg-[#FF6B6B]"
                    }`}>
                      {transaction.tipo === "ingreso" ? (
                        <TrendingUp className="w-5 h-5 text-black" strokeWidth={3} />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-black" strokeWidth={3} />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-black uppercase">
                        {transaction.nombre}
                      </h3>
                      <p className="text-sm font-bold text-black/60 uppercase">
                        {transaction.tipo}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-black/60" strokeWidth={3} />
                      <span className="text-sm font-bold text-black">{transaction.fuente}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-black/60" strokeWidth={3} />
                      <span className="text-sm font-bold text-black">{transaction.persona}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-black/60" strokeWidth={3} />
                      <span className="text-sm font-bold text-black">
                        {format(new Date(transaction.fecha), "d 'de' MMMM, yyyy", { locale: es })}
                      </span>
                    </div>
                  </div>
                  
                  {transaction.notas && (
                    <div className="flex items-start gap-2 mt-3 bg-white/50 neo-brutal-border p-2">
                      <FileText className="w-4 h-4 text-black/60 mt-0.5" strokeWidth={3} />
                      <span className="text-sm font-bold text-black/70">{transaction.notas}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center">
                  <div className={`neo-brutal-border p-4 ${
                    transaction.tipo === "ingreso" ? "bg-[#95E1D3]" : "bg-[#FF6B6B]"
                  }`}>
                    <p className="text-2xl md:text-3xl font-black text-black whitespace-nowrap">
                      {transaction.tipo === "ingreso" ? "+" : "-"}
                      {formatCOP(transaction.monto)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}