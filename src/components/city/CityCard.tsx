import React from 'react';
import type { AirQualityData } from '../../types/airQuality';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';

interface CityCardProps {
  data: AirQualityData;
  isSelected?: boolean;
  onSelect: () => void;
}

export const CityCard: React.FC<CityCardProps> = ({
  data,
  isSelected = false,
  onSelect,
}) => {
  const { city, aqi, status, pollutants, lastUpdated } = data;

  return (
    <div
      onClick={onSelect}
      className={`group bg-white dark:bg-slate-800/90 rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1 ${
        isSelected
          ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg'
          : 'border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-500" />
              {city.province}
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {city.name}
            </h3>
          </div>

          <div
            className="px-3 py-1 rounded-xl text-center shadow-sm shrink-0"
            style={{ backgroundColor: status.color, color: '#ffffff' }}
          >
            <span className="block text-[10px] uppercase font-bold opacity-80">AQI</span>
            <span className="text-lg font-black leading-none">{aqi}</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-4">
          <span
            className={`inline-block px-2.5 py-1 text-xs font-bold rounded-lg border ${status.bgColor} ${status.darkBgColor}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          <span>PM2.5: </span>
          <strong className="text-slate-800 dark:text-slate-200 font-bold">
            {pollutants.pm2_5} µg/m³
          </strong>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-400">
          <Clock className="w-3 h-3" />
          <span>{lastUpdated.replace('Hari ini, ', '')}</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500 ml-1" />
        </div>
      </div>
    </div>
  );
};
