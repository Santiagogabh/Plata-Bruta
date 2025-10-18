import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';

export default function MonthlyChart({ transactions }) {
  const chartData = useMemo(() => {
    const last6Months = Array.from({ length: 6 }, (_, i) => subMonths(new Date(), 5 - i));
    
    return last6Months.map(month => {
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);
      
      const monthTransactions = transactions.filter(t => {
        const tDate = new Date(t.fecha);
        return tDate >= monthStart && tDate <= monthEnd;
      });
      
      const ingresos = monthTransactions
        .filter(t => t.tipo === "ingreso")
        .reduce((sum, t) => sum + (t.monto || 0), 0);
      
      const gastos = monthTransactions
        .filter(t => t.tipo === "gasto")
        .reduce((sum, t) => sum + (t.monto || 0), 0);
      
      return {
        mes: format(month, 'MMM', { locale: es }).toUpperCase(),
        ingresos: ingresos / 1000,
        gastos: gastos / 1000,
        balance: (ingresos - gastos) / 1000
      };
    });
  }, [transactions]);

  const formatCOP = (value) => {
    return `$${value.toFixed(0)}K`;
  };

  return (
    <div className="bg-white neo-brutal-border neo-brutal-shadow p-6 mb-8">
      <h2 className="text-2xl font-black text-black uppercase mb-6 border-b-4 border-black pb-2">
        📊 ÚLTIMOS 6 MESES
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeWidth={3} stroke="#000000" />
          <XAxis 
            dataKey="mes" 
            stroke="#000000"
            strokeWidth={3}
            style={{ fontSize: '14px', fontWeight: 'bold' }}
          />
          <YAxis 
            stroke="#000000"
            strokeWidth={3}
            style={{ fontSize: '14px', fontWeight: 'bold' }}
            tickFormatter={formatCOP}
          />
          <Tooltip 
            contentStyle={{
              border: '4px solid #000000',
              boxShadow: '4px 4px 0px 0px #000000',
              backgroundColor: '#FFE66D',
              fontWeight: 'bold'
            }}
            formatter={(value) => `$${(value * 1000).toLocaleString('es-CO')} COP`}
          />
          <Bar dataKey="ingresos" fill="#95E1D3" stroke="#000000" strokeWidth={3} />
          <Bar dataKey="gastos" fill="#FF6B6B" stroke="#000000" strokeWidth={3} />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#95E1D3] neo-brutal-border"></div>
          <span className="font-bold text-black">INGRESOS</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#FF6B6B] neo-brutal-border"></div>
          <span className="font-bold text-black">GASTOS</span>
        </div>
      </div>
    </div>
  );
}