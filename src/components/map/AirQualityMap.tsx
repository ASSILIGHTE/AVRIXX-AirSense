import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { AirQualityData } from '../../types/airQuality';
import { MapPin, Info, ArrowRight } from 'lucide-react';

interface AirQualityMapProps {
  citiesData: AirQualityData[];
  selectedCityId?: string;
  onSelectCity: (cityId: string) => void;
  isDarkMode?: boolean;
}

// Controller to smoothly pan/zoom to selected city
const MapController: React.FC<{ selectedData?: AirQualityData }> = ({ selectedData }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedData) {
      map.flyTo([selectedData.city.lat, selectedData.city.lng], 9, {
        duration: 1.5,
      });
    }
  }, [selectedData, map]);
  return null;
};

export const AirQualityMap: React.FC<AirQualityMapProps> = ({
  citiesData,
  selectedCityId,
  onSelectCity,
  isDarkMode = false,
}) => {
  const selectedData = citiesData.find((d) => d.city.id === selectedCityId);

  // Helper to create custom Leaflet DivIcon with AQI value badge & pulsing effect
  const createAQIMarkerIcon = (data: AirQualityData) => {
    const { aqi, status } = data;
    const isHighRisk = aqi > 100;

    const html = `
      <div class="relative flex items-center justify-center group cursor-pointer">
        ${
          isHighRisk
            ? `<div class="absolute inset-0 rounded-full animate-ping opacity-40" style="background-color: ${status.color}; padding: 12px;"></div>`
            : ''
        }
        <div 
          class="relative flex items-center justify-center font-extrabold text-white text-xs rounded-full shadow-lg border-2 border-white dark:border-slate-800 transition-transform duration-300 hover:scale-125 hover:z-50 px-2 py-1 min-w-[32px] h-[32px] text-center"
          style="background-color: ${status.color}; font-family: 'Plus Jakarta Sans', sans-serif;"
        >
          ${aqi}
        </div>
      </div>
    `;

    return L.divIcon({
      html,
      className: 'custom-aqi-marker',
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -18],
    });
  };

  return (
    <div id="peta" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-emerald-500" />
            <span>Peta Kualitas Udara Indonesia</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Klik marker kota di peta untuk melihat detail kualitas udara real-time
          </p>
        </div>
      </div>

      {/* Map Container Box */}
      <div className="relative rounded-3xl overflow-hidden shadow-soft border border-slate-100 dark:border-slate-700/60 h-[450px] sm:h-[550px] w-full">
        <MapContainer
          center={[-2.5489, 118.0149]}
          zoom={5}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          {/* Tile Layer: OpenStreetMap Standard (100% Free, No Watermark) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className={isDarkMode ? 'dark-map-tiles' : ''}
          />

          <MapController selectedData={selectedData} />

          {citiesData.map((data) => (
            <Marker
              key={data.city.id}
              position={[data.city.lat, data.city.lng]}
              icon={createAQIMarkerIcon(data)}
            >
              <Popup>
                <div className="p-4 w-60">
                  <div className="flex items-center justify-between border-b pb-2 mb-2 border-slate-100 dark:border-slate-700">
                    <div>
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-base">
                        {data.city.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {data.city.province}
                      </p>
                    </div>
                    <span
                      className="px-2.5 py-1 text-xs font-bold text-white rounded-lg"
                      style={{ backgroundColor: data.status.color }}
                    >
                      AQI {data.aqi}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 my-2">
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <strong style={{ color: data.status.color }}>
                        {data.status.label}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>PM2.5:</span>
                      <strong>{data.pollutants.pm2_5} µg/m³</strong>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Update:</span>
                      <span>{data.lastUpdated}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectCity(data.city.id)}
                    className="w-full mt-2 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>Lihat Detail Kota</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Map AQI Legend */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-lg z-[400] max-w-md">
          <div className="flex items-center gap-1.5 mb-2">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Legenda Kategori AQI
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">0-50 Baik</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">51-100 Sedang</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">101-150 Sensitif</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">151-200 Tidak Sehat</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">201-300 Sangat T.S.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#881337] shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">300+ Berbahaya</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
