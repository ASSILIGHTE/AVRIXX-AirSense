import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { TrendPoint } from '../../types/airQuality';
import { getAQIStatus } from '../../services/airQualityApi';
import { TrendingUp, Clock } from 'lucide-react';

interface AQIChartProps {
  trendData: TrendPoint[];
  cityName: string;
}

export const AQIChart: React.FC<AQIChartProps> = ({ trendData, cityName }) => {
  const [metric, setMetric] = useState<'aqi' | 'pm2_5'>('aqi');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      const status = metric === 'aqi' ? getAQIStatus(val) : null;

      return (
        <div className="bg-slate-900/95 text-white p-3 rounded-xl shadow-xl border border-slate-700 backdrop-blur-md text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 mb-1">
            <Clock className="w-3 h-3" />
            <span>Pukul {label}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold">{val}</span>
            <span className="text-slate-400 font-semibold">
              {metric === 'aqi' ? 'AQI' : 'µg/m³'}
            </span>
          </div>
          {status && (
            <div className="mt-1.5">
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                style={{ backgroundColor: `${status.color}25`, color: status.color }}
              >
                {status.label}
              </span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Grafik Tren 24 Jam ({cityName})
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Perubahan riwayat kualitas udara sepanjang hari
          </p>
        </div>

        {/* Metric Selector Buttons */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-700/60 p-1 rounded-xl shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setMetric('aqi')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              metric === 'aqi'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Indeks AQI
          </button>
          <button
            onClick={() => setMetric('pm2_5')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              metric === 'pm2_5'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            PM2.5 (µg/m³)
          </button>
        </div>
      </div>

      {/* Recharts Container */}
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aqiColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="pmColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {metric === 'aqi' && (
              <>
                <ReferenceLine y={50} stroke="#10B981" strokeDasharray="3 3" label={{ value: 'Baik (50)', fill: '#10B981', fontSize: 10, position: 'right' }} />
                <ReferenceLine y={100} stroke="#F59E0B" strokeDasharray="3 3" label={{ value: 'Sedang (100)', fill: '#F59E0B', fontSize: 10, position: 'right' }} />
                <ReferenceLine y={150} stroke="#EF4444" strokeDasharray="3 3" label={{ value: 'Tidak Sehat (150)', fill: '#EF4444', fontSize: 10, position: 'right' }} />
              </>
            )}

            <Area
              type="monotone"
              dataKey={metric}
              stroke={metric === 'aqi' ? '#10B981' : '#3B82F6'}
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#${metric === 'aqi' ? 'aqiColor' : 'pmColor'})`}
              animationDuration={1200}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
