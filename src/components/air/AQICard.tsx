import React from 'react';
import type { AirQualityData } from '../../types/airQuality';
import { AirQualityGauge } from './AirQualityGauge';
import { PollutantCard } from './PollutantCard';
import { MapPin, RefreshCw, Sparkles, Building2 } from 'lucide-react';

interface AQICardProps {
  data: AirQualityData;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export const AQICard: React.FC<AQICardProps> = ({
  data,
  onRefresh,
  isRefreshing = false,
}) => {
  const { city, aqi, status, lastUpdated, pollutants } = data;

  return (
    <div className="space-y-6">
      {/* Top Banner Card */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700/60 shadow-soft relative overflow-hidden">
        {/* Decorative subtle background gradient blob */}
        <div 
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none transition-all duration-700"
          style={{ backgroundColor: status.color }}
        />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          {/* City Info Header */}
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <MapPin className="w-3.5 h-3.5" />
                {city.province}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                {city.region}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                <Sparkles className="w-3 h-3 text-blue-500" />
                API Gratis Open-Meteo
              </span>
              {city.isCapital && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  <Building2 className="w-3 h-3" />
                  Ibu Kota
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-center lg:justify-start gap-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {city.name}
              </h1>
              {onRefresh && (
                <button
                  onClick={onRefresh}
                  disabled={isRefreshing}
                  title="Perbarui Data"
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all hover:rotate-180 duration-500 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>

            {/* Condition Sentence */}
            <div 
              className={`p-4 rounded-2xl border text-sm font-medium leading-relaxed transition-all ${status.bgColor} ${status.darkBgColor}`}
            >
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{status.description}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center lg:justify-start gap-1">
              <span>Terakhir diperbarui:</span>
              <strong className="text-slate-600 dark:text-slate-400 font-semibold">{lastUpdated}</strong>
            </p>
          </div>

          {/* AQI Circular Gauge Component */}
          <div className="shrink-0">
            <AirQualityGauge aqi={aqi} status={status} size={230} />
          </div>
        </div>
      </div>

      {/* Pollutant Cards Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <span>Polutan Utama</span>
          <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
            (Konsentrasi Udara saat ini)
          </span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          <PollutantCard
            name="PM2.5"
            fullName="Partikel Terhirup Halus (<2.5µm)"
            value={pollutants.pm2_5}
            maxThreshold={50}
            description="Polutan paling berbahaya bagi paru-paru & darah"
          />
          <PollutantCard
            name="PM10"
            fullName="Partikel Terhirup Kasar (<10µm)"
            value={pollutants.pm10}
            maxThreshold={100}
            description="Debu kasar, serbuk sari, dan molekul tanah"
          />
          <PollutantCard
            name="CO"
            fullName="Karbon Monoksida"
            value={pollutants.co}
            unit="µg/m³"
            maxThreshold={10000}
            description="Gas tak berbau hasil pembakaran kendaraan"
          />
          <PollutantCard
            name="NO₂"
            fullName="Nitrogen Dioksida"
            value={pollutants.no2}
            maxThreshold={200}
            description="Berasal dari asap lalu lintas & industri"
          />
          <PollutantCard
            name="SO₂"
            fullName="Sulfur Dioksida"
            value={pollutants.so2}
            maxThreshold={350}
            description="Emisi dari pembangkit listrik & pabrik"
          />
          <PollutantCard
            name="O₃"
            fullName="Ozon Permukaan Tanah"
            value={pollutants.o3}
            maxThreshold={100}
            description="Terbentuk dari reaksi kimia sinar matahari"
          />
        </div>
      </div>
    </div>
  );
};
