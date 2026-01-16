
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, trend, icon, color }) => {
  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col gap-4 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</span>
        <div className={`p-2 rounded-xl bg-white/80 shadow-sm`} style={{ color }}>
          {icon}
        </div>
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-gray-800">{value}</span>
        {unit && <span className="text-sm font-medium text-gray-400">{unit}</span>}
      </div>

      {trend && (
        <div className="flex items-center gap-1">
          <span className={`text-xs font-semibold ${trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
            {trend}
          </span>
          <span className="text-[10px] text-gray-400">vs ayer</span>
        </div>
      )}

      {/* Background shape */}
      <div className="absolute -bottom-4 -right-4 w-20 h-20 opacity-5 blur-2xl rounded-full" style={{ backgroundColor: color }}></div>
    </div>
  );
};

export default StatCard;
