import React, { useState, useMemo } from 'react';
import type { AirQualityData } from '../../types/airQuality';
import { CityCard } from './CityCard';
import { PROVINCES } from '../../data/indonesiaCities';
import { Building, Filter, ArrowUpDown, Search, Layers } from 'lucide-react';

interface CityListSectionProps {
  citiesData: AirQualityData[];
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  isLoading?: boolean;
}

export const CityListSection: React.FC<CityListSectionProps> = ({
  citiesData,
  selectedCityId,
  onSelectCity,
  isLoading = false,
}) => {
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'aqi-asc' | 'aqi-desc' | 'name-asc' | 'pm25-desc'>('aqi-desc');

  const regions = ['all', 'Jawa', 'Sumatera', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua'];

  const filteredAndSortedCities = useMemo(() => {
    let result = [...citiesData];

    // Filter by province
    if (selectedProvince !== 'all') {
      result = result.filter((item) => item.city.province === selectedProvince);
    }

    // Filter by region
    if (selectedRegion !== 'all') {
      result = result.filter((item) => item.city.region === selectedRegion);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.city.name.toLowerCase().includes(q) ||
          item.city.province.toLowerCase().includes(q)
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'aqi-asc') return a.aqi - b.aqi;
      if (sortBy === 'aqi-desc') return b.aqi - a.aqi;
      if (sortBy === 'name-asc') return a.city.name.localeCompare(b.city.name);
      if (sortBy === 'pm25-desc') return b.pollutants.pm2_5 - a.pollutants.pm2_5;
      return 0;
    });

    return result;
  }, [citiesData, selectedProvince, selectedRegion, searchQuery, sortBy]);

  return (
    <div id="kota" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-6 h-6 text-emerald-500" />
            <span>Kualitas Udara Kota di Indonesia</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Daftar pemantauan ({filteredAndSortedCities.length} dari {citiesData.length} kota)
          </p>
        </div>

        {/* Sorting Dropdown & Search filter */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Quick inline search */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter kota..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>

          {/* Province Filter */}
          <div className="relative">
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 appearance-none pr-8 cursor-pointer"
            >
              <option value="all">Semua Provinsi</option>
              {PROVINCES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
            <Filter className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Sorting */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 appearance-none pr-8 cursor-pointer"
            >
              <option value="aqi-desc">AQI Tertinggi</option>
              <option value="aqi-asc">AQI Terendah</option>
              <option value="name-asc">Nama Kota (A-Z)</option>
              <option value="pm25-desc">PM2.5 Tertinggi</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Region Pill Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <Layers className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
        {regions.map((reg) => (
          <button
            key={reg}
            onClick={() => setSelectedRegion(reg)}
            className={`px-3 py-1.5 rounded-xl font-semibold shrink-0 transition-all ${
              selectedRegion === reg
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            {reg === 'all' ? 'Semua Wilayah' : reg}
          </button>
        ))}
      </div>

      {/* Cities Grid or Skeleton */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 animate-pulse space-y-3"
            >
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
              <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : filteredAndSortedCities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAndSortedCities.map((data) => (
            <CityCard
              key={data.city.id}
              data={data}
              isSelected={data.city.id === selectedCityId}
              onSelect={() => onSelectCity(data.city.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-10 text-center border border-slate-100 dark:border-slate-700/60 shadow-soft">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Tidak ada kota yang sesuai dengan kriteria filter saat ini.
          </p>
          <button
            onClick={() => {
              setSelectedProvince('all');
              setSelectedRegion('all');
              setSearchQuery('');
            }}
            className="mt-3 text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline"
          >
            Reset Semua Filter
          </button>
        </div>
      )}
    </div>
  );
};
