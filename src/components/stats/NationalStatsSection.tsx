import React from 'react';
import type { NationalStats } from '../../types/airQuality';
import { Award, AlertTriangle, Activity, MapPin, TrendingUp, BarChart3 } from 'lucide-react';

interface NationalStatsSectionProps {
  stats: NationalStats;
}

export const NationalStatsSection: React.FC<NationalStatsSectionProps> = ({ stats }) => {
  return (
    <div id="tren" className="space-y-4">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-emerald-500" />
          <span>Statistik Ringkasan Indonesia</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Gambaran umum kondisi udara nasional berdasarkan stasiun pemantauan
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Kota Udara Terbaik */}
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Udara Terbaik
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white truncate">
            {stats.bestCity.name}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
              AQI {stats.bestCity.aqi}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              {stats.bestCity.status}
            </span>
          </div>
        </div>

        {/* Kota AQI Tertinggi */}
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              AQI Tertinggi
            </span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white truncate">
            {stats.worstCity.name}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200">
              AQI {stats.worstCity.aqi}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              {stats.worstCity.status}
            </span>
          </div>
        </div>

        {/* Rata-Rata AQI Indonesia */}
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Rata-rata AQI Nasional
            </span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {stats.averageAqi}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Indeks rata-rata nasional
          </p>
        </div>

        {/* Jumlah Kota Dipantau */}
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Kota Dipantau
            </span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {stats.totalCities}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Titik stasiun di seluruh Indonesia
          </p>
        </div>

        {/* Kota Perubahan Terbesar */}
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-soft hover:shadow-soft-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Perubahan Terbesar
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white truncate">
            {stats.biggestChangeCity.name}
          </div>
          <div className="mt-2 text-xs font-bold text-slate-700 dark:text-slate-300">
            {stats.biggestChangeCity.direction === 'up' ? '▲' : '▼'}{' '}
            {stats.biggestChangeCity.change} poin / 24j
          </div>
        </div>
      </div>
    </div>
  );
};
