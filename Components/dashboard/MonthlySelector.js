import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';

export default function MonthSelector({ selectedMonth, onMonthChange }) {
  const handlePrevMonth = () => {
    onMonthChange(subMonths(selectedMonth, 1));
  };

  const handleNextMonth = () => {
    onMonthChange(addMonths(selectedMonth, 1));
  };

  const handleCurrentMonth = () => {
    onMonthChange(new Date());
  };

  return (
    <div className="bg-[#4ECDC4] neo-brutal-border neo-brutal-shadow p-6 mb-8">
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrevMonth}
          className="neo-brutal-btn bg-white text-black p-3"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={3} />
        </button>

        <div className="flex-1 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-black uppercase">
            {format(selectedMonth, 'MMMM yyyy', { locale: es })}
          </h2>
          <button
            onClick={handleCurrentMonth}
            className="neo-brutal-btn bg-[#FFE66D] text-black px-4 py-2 mt-3 text-sm"
          >
            MES ACTUAL
          </button>
        </div>

        <button
          onClick={handleNextMonth}
          className="neo-brutal-btn bg-white text-black p-3"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}