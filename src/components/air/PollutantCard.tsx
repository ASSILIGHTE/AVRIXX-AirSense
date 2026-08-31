import React from 'react';
import { Activity, Info } from 'lucide-react';

interface PollutantProps {
  name: string; // e.g. "PM2.5"
  fullName: string; // e.g. "Partikel Terhirup Halus"
  value: number;
  unit?: string;
  maxThreshold: number; // e.g. 50 for PM2.5
  description: string;
}

export const PollutantCard: React.FC<PollutantProps> = ({
  name,
  fullName,
  value,
  unit = 'µg/m³',
  maxThreshold,
  description,
}) => {
  const percentage = Math.min(Math.round((value / maxThreshold) * 100), 100);

  // Status color based on threshold percentage
  let statusColor = 'bg-emerald-500 text-emerald-700 dark:text-emerald-400';
  let badgeText = 'Aman';
  let badgeBg = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';

  if (percentage > 75) {
    statusColor = 'bg-rose-500 text-rose-700 dark:text-rose-400';
    badgeText = 'Tinggi';
    badgeBg = 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border-rose-200 dark:border-rose-800';
  } else if (percentage > 45) {
    statusColor = 'bg-amber-500 text-amber-700 dark:text-amber-400';
    badgeText = 'Sedang';
    badgeBg = 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border-amber-200 dark:border-amber-800';
  }

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-4 sm:p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                {name}
              </span>
              <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-md border ${badgeBg}`}>
                {badgeText}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
              {fullName}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 text-slate-400 dark:text-slate-400 group-hover:text-emerald-500 transition-colors">
            <Activity className="w-4 h-4" />
          </div>
        </div>

        {/* Value readout */}
        <div className="my-3 flex items-baseline gap-1">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {value}
          </span>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            {unit}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden mb-2">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${statusColor}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-1 flex items-center gap-1">
        <Info className="w-3 h-3 shrink-0 text-slate-400" />
        <span>{description}</span>
      </p>
    </div>
  );
};
