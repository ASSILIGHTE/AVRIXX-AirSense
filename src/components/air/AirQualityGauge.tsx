import React from 'react';
import type { AQIStatus } from '../../types/airQuality';

interface AirQualityGaugeProps {
  aqi: number;
  status: AQIStatus;
  size?: number;
}

export const AirQualityGauge: React.FC<AirQualityGaugeProps> = ({
  aqi,
  status,
  size = 220,
}) => {
  // SVG Circle Gauge calculations
  const strokeWidth = 14;
  const center = size / 2;
  const radius = center - strokeWidth - 4;
  const circumference = 2 * Math.PI * radius;
  
  // AQI max scale set to 300 for calculation ratio
  const clampedAqi = Math.min(Math.max(aqi, 0), 300);
  const progress = clampedAqi / 300;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center group">
      <div 
        className="relative flex items-center justify-center transition-transform duration-500 hover:scale-[1.02]"
        style={{ width: size, height: size }}
      >
        {/* Glow backdrop */}
        <div 
          className="absolute inset-4 rounded-full opacity-20 dark:opacity-30 blur-2xl transition-all duration-700 pointer-events-none"
          style={{ backgroundColor: status.color }}
        />

        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-100 dark:text-slate-800"
          />

          {/* Animated Value Progress Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke={status.color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Content readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 mb-0.5">
            Indeks AQI
          </span>
          <span 
            className="text-5xl font-extrabold tracking-tight transition-colors duration-300"
            style={{ color: status.color }}
          >
            {aqi}
          </span>
          <span 
            className={`mt-1.5 px-3 py-0.5 text-xs font-bold rounded-full border shadow-sm ${status.bgColor} ${status.darkBgColor}`}
          >
            {status.label}
          </span>
        </div>
      </div>
    </div>
  );
};
