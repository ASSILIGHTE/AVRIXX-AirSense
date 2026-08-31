import { useState, useEffect, useCallback } from 'react';
import type { AirQualityData, City, NationalStats } from './types/airQuality';
import { INDONESIA_CITIES } from './data/indonesiaCities';
import {
  fetchAllCitiesAirQuality,
  fetchCityAirQuality,
  calculateNationalStats,
  findNearestIndonesianCity,
} from './services/airQualityApi';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AQICard } from './components/air/AQICard';
import { WeatherCard } from './components/air/WeatherCard';
import { AQIChart } from './components/air/AQIChart';
import { ActivityRecommendation } from './components/air/ActivityRecommendation';
import { AirQualityMap } from './components/map/AirQualityMap';
import { SearchLocation } from './components/city/SearchLocation';
import { CityListSection } from './components/city/CityListSection';
import { NationalStatsSection } from './components/stats/NationalStatsSection';
import { CityDetailModal } from './components/modals/CityDetailModal';
import { AboutModal } from './components/modals/AboutModal';

import { Sparkles, AlertCircle } from 'lucide-react';

export function App() {
  const [citiesData, setCitiesData] = useState<AirQualityData[]>([]);
  const [selectedCityId, setSelectedCityId] = useState<string>('jakarta');
  const [currentCityData, setCurrentCityData] = useState<AirQualityData | null>(null);
  const [modalCityData, setModalCityData] = useState<AirQualityData | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [geoError, setGeoError] = useState<string | null>(null);

  // Initialize Dark Mode based on preference or system
  useEffect(() => {
    const savedMode = localStorage.getItem('udara_indonesia_theme');
    if (savedMode === 'dark' || (!savedMode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('udara_indonesia_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('udara_indonesia_theme', 'light');
      }
      return next;
    });
  };

  // Initial Data Fetching
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchAllCitiesAirQuality();
      setCitiesData(data);

      const current = data.find((d) => d.city.id === selectedCityId) || data[0];
      setCurrentCityData(current);
    } catch (err) {
      console.error('Failed loading air quality data', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCityId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle City Selection
  const handleSelectCityId = async (cityId: string, openModal = false) => {
    setSelectedCityId(cityId);
    let found = citiesData.find((d) => d.city.id === cityId);

    if (!found) {
      const cityObj = INDONESIA_CITIES.find((c) => c.id === cityId);
      if (cityObj) {
        found = await fetchCityAirQuality(cityObj);
      }
    }

    if (found) {
      setCurrentCityData(found);
      if (openModal) {
        setModalCityData(found);
      }
    }
  };

  const handleSelectCityObj = (city: City) => {
    handleSelectCityId(city.id);
  };

  // Browser Geolocation
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolokasi tidak didukung oleh peramban Anda.');
      return;
    }

    setIsLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearestCity = findNearestIndonesianCity(latitude, longitude);
        await handleSelectCityId(nearestCity.id);
        setIsLocating(false);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setGeoError('Gagal mendeteksi lokasi. Menggunakan lokasi default (Jakarta).');
        setIsLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats: NationalStats = calculateNationalStats(citiesData);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans antialiased transition-colors duration-300">
      {/* Navbar Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onUseMyLocation={handleUseMyLocation}
        isLocating={isLocating}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12 sm:space-y-16">
        {/* HERO SECTION: Search & Main AQI Display */}
        <section id="hero" className="space-y-8 animate-fade-in">
          {/* Subtitle Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shadow-sm">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Pemantauan Kualitas Udara Real-Time Indonesia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Pantau Udara Bersih di <span className="text-emerald-600 dark:text-emerald-400">Kotamu Hari Ini</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Ketahui indeks kualitas udara (AQI), PM2.5, dan rekomendasi aktivitas secara cepat dan akurat.
            </p>
          </div>

          {/* Search Bar Component */}
          <SearchLocation
            onSelectCity={handleSelectCityObj}
            onUseMyLocation={handleUseMyLocation}
            isLocating={isLocating}
            selectedCityId={selectedCityId}
          />

          {geoError && (
            <div className="max-w-xl mx-auto p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2 border border-amber-200 dark:border-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{geoError}</span>
            </div>
          )}

          {/* Main Hero AQI Card & Highlights */}
          {isLoading || !currentCityData ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 animate-pulse space-y-4">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
              <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded w-full" />
            </div>
          ) : (
            <div className="space-y-6">
              <AQICard
                data={currentCityData}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />

              {/* Weather Overview */}
              <WeatherCard weather={currentCityData.weather} />

              {/* 24-Hour Smooth Trend Chart */}
              <AQIChart
                trendData={currentCityData.trend24h}
                cityName={currentCityData.city.name}
              />

              {/* Activity Recommendations */}
              <ActivityRecommendation status={currentCityData.status} />
            </div>
          )}
        </section>

        {/* MAP SECTION */}
        <section id="peta">
          <AirQualityMap
            citiesData={citiesData}
            selectedCityId={selectedCityId}
            onSelectCity={(id) => handleSelectCityId(id, true)}
            isDarkMode={isDarkMode}
          />
        </section>

        {/* CITIES LIST SECTION */}
        <section id="kota">
          <CityListSection
            citiesData={citiesData}
            selectedCityId={selectedCityId}
            onSelectCity={(id) => handleSelectCityId(id, true)}
            isLoading={isLoading}
          />
        </section>

        {/* NATIONAL STATS SECTION */}
        <section id="tren">
          <NationalStatsSection stats={stats} />
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenAbout={() => setIsAboutOpen(true)} />

      {/* City Detail Modal */}
      <CityDetailModal
        data={modalCityData}
        onClose={() => setModalCityData(null)}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </div>
  );
}

export default App;
