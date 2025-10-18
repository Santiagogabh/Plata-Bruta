import React from 'react';

export default function StatsCard({ title, value, icon: Icon, bgColor, iconColor }) {
  return (
    <div className={`${bgColor} neo-brutal-border neo-brutal-shadow p-6 hover:scale-105 transition-transform`}>
      <div className="flex items-start justify-between mb-4">
        <div className="bg-white neo-brutal-border p-3">
          <Icon className={`w-8 h-8 ${iconColor}`} strokeWidth={3} />
        </div>
      </div>
      <h3 className="text-sm font-black text-black/60 uppercase mb-2 tracking-wide">
        {title}
      </h3>
      <p className="text-3xl md:text-4xl font-black text-black break-words">
        {value}
      </p>
    </div>
  );
}