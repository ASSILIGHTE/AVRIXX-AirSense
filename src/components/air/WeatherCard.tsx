import React from 'react';
import { CloudSun, Droplets, Gauge, Sun, Wind } from 'lucide-react';
import type { WeatherData } from '../../types/airQuality';

interface WeatherCardProps {
  weather: WeatherData;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60 shadow-soft">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-700/60">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
            <CloudSun className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Kondisi Cuaca Real-Time
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {weather.conditionText}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {weather.temperature}°C
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Humidity */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
          <div className="p-2 rounded-lg bg-blue-100/70 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-400">
              Kelembapan
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {weather.humidity}%
            </span>
          </div>
        </div>

        {/* Wind Speed & Direction */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
          <div className="p-2 rounded-lg bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-400">
              Kecepatan Angin
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {weather.windSpeed} km/h
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block">
              dari {weather.windDirection}
            </span>
          </div>
        </div>

        {/* Pressure */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
          <div className="p-2 rounded-lg bg-purple-100/70 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-400">
              Tekanan Udara
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {weather.pressure} hPa
            </span>
          </div>
        </div>

        {/* UV Index */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
          <div className="p-2 rounded-lg bg-amber-100/70 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">
            <Sun className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-400">
              Indeks UV
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {weather.uvIndex}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
