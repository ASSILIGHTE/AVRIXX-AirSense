import React, { useState, useEffect, useRef } from 'react';
import { Search, Navigation, Clock, X, ChevronRight, Check } from 'lucide-react';
import type { City } from '../../types/airQuality';
import { INDONESIA_CITIES } from '../../data/indonesiaCities';

interface SearchLocationProps {
  onSelectCity: (city: City) => void;
  onUseMyLocation: () => void;
  isLocating?: boolean;
  selectedCityId: string;
}

export const SearchLocation: React.FC<SearchLocationProps> = ({
  onSelectCity,
  onUseMyLocation,
  isLocating = false,
  selectedCityId,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentCityIds, setRecentCityIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load recent cities from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('udara_indonesia_recent_cities');
      if (saved) {
        setRecentCityIds(JSON.parse(saved));
      } else {
        setRecentCityIds(['jakarta', 'surabaya', 'bandung', 'denpasar']);
      }
    } catch {
      setRecentCityIds(['jakarta', 'surabaya', 'bandung', 'denpasar']);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city: City) => {
    onSelectCity(city);
    setIsOpen(false);
    setQuery('');

    // Save to recents
    const updated = [city.id, ...recentCityIds.filter((id) => id !== city.id)].slice(0, 5);
    setRecentCityIds(updated);
    try {
      localStorage.setItem('udara_indonesia_recent_cities', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const filteredCities = query.trim()
    ? INDONESIA_CITIES.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.province.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const quickCities = INDONESIA_CITIES.filter((c) =>
    ['jakarta', 'surabaya', 'bandung', 'medan', 'semarang', 'palembang', 'prabumulih', 'yogyakarta', 'makassar', 'denpasar', 'balikpapan'].includes(c.id)
  );

  const recentCities = INDONESIA_CITIES.filter((c) => recentCityIds.includes(c.id));

  return (
    <div ref={containerRef} className="relative w-full max-w-3xl mx-auto space-y-3">
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <div className="absolute left-4 text-slate-400 dark:text-slate-500 pointer-events-none">
          <Search className="w-5 h-5" />
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Cari kota atau daerah di Indonesia..."
          className="w-full pl-12 pr-28 py-3.5 sm:py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 shadow-soft text-sm sm:text-base transition-all"
        />

        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-32 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Use My Location Button */}
        <button
          onClick={onUseMyLocation}
          disabled={isLocating}
          title="Deteksi Lokasi Saya"
          className="absolute right-2 px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-sm disabled:opacity-50"
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Lokasi Saya</span>
        </button>
      </div>

      {/* Quick City Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-slate-400 dark:text-slate-500 shrink-0 font-medium mr-1">
          Populer:
        </span>
        {quickCities.map((city) => {
          const isSelected = city.id === selectedCityId;
          return (
            <button
              key={city.id}
              onClick={() => handleSelect(city)}
              className={`px-3 py-1 rounded-full font-medium shrink-0 transition-all ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>

      {/* Autocomplete & History Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden z-[500] max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
          {query.trim() ? (
            filteredCities.length > 0 ? (
              filteredCities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleSelect(city)}
                  className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center justify-between transition-colors"
                >
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white text-sm block">
                      {city.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Provinsi {city.province} • {city.region}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Tidak ada kota ditemukan dengan nama "{query}"
              </div>
            )
          ) : (
            <div>
              {recentCities.length > 0 && (
                <div className="p-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Terakhir Dicari</span>
                  </div>
                  <div className="space-y-1">
                    {recentCities.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => handleSelect(city)}
                        className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center justify-between text-xs transition-colors"
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {city.name}, {city.province}
                        </span>
                        {city.id === selectedCityId && (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
