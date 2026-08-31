import React, { useEffect } from 'react';
import type { AirQualityData } from '../../types/airQuality';
import { AQICard } from '../air/AQICard';
import { WeatherCard } from '../air/WeatherCard';
import { AQIChart } from '../air/AQIChart';
import { ActivityRecommendation } from '../air/ActivityRecommendation';
import { X, MapPin } from 'lucide-react';

interface CityDetailModalProps {
  data: AirQualityData | null;
  onClose: () => void;
}

export const CityDetailModal: React.FC<CityDetailModalProps> = ({ data, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (data) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl bg-slate-50 dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 my-8 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Top Sticky Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl">
                Rincian Kualitas Udara {data.city.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Provinsi {data.city.province} • Stasiun Pemantauan Real-Time
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <AQICard data={data} />
          
          <WeatherCard weather={data.weather} />

          <AQIChart trendData={data.trend24h} cityName={data.city.name} />

          <ActivityRecommendation status={data.status} />
        </div>
      </div>
    </div>
  );
};
