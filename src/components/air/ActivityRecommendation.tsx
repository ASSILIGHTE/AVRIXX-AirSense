import React from 'react';
import { Bike, ShieldAlert, Sparkles, Wind, DoorClosed, Footprints, AirVent } from 'lucide-react';
import type { AQIStatus } from '../../types/airQuality';

interface ActivityRecommendationProps {
  status: AQIStatus;
}

export const ActivityRecommendation: React.FC<ActivityRecommendationProps> = ({ status }) => {
  const getRecommendations = () => {
    switch (status.level) {
      case 'good':
        return [
          { icon: Bike, text: 'Sangat aman untuk olahraga dan aktivitas fisik di luar ruangan.' },
          { icon: AirVent, text: 'Buka jendela rumah untuk pertukaran udara alami yang segar.' },
          { icon: Footprints, text: 'Nikmati jalan santai di taman bersama keluarga.' },
        ];
      case 'moderate':
        return [
          { icon: Bike, text: 'Aktivitas luar ruangan secara umum masih tergolong nyaman.' },
          { icon: AirVent, text: 'Ventilasi udara luar dapat digunakan saat cuaca cerah.' },
          { icon: ShieldAlert, text: 'Individu sensitif (asma/alergi) dapat memantau jika ada timbul gejala.' },
        ];
      case 'unhealthy-sensitive':
        return [
          { icon: Bike, text: 'Kurangi aktivitas olahraga berat berkepanjangan di luar ruangan.' },
          { icon: ShieldAlert, text: 'Kelompok sensitif disarankan mengenakan masker standar saat keluar.' },
          { icon: DoorClosed, text: 'Tutup jendela jika udara di luar terasa tebal atau berdebu.' },
        ];
      case 'unhealthy':
        return [
          { icon: ShieldAlert, text: 'Gunakan masker pelindung (seperti N95/KN95) saat berada di luar.' },
          { icon: DoorClosed, text: 'Tutup pintu & jendela untuk meminimalkan masuknya polusi udara.' },
          { icon: Sparkles, text: 'Nyalakan pemurni udara (Air Purifier) di dalam ruangan utama.' },
        ];
      case 'very-unhealthy':
        return [
          { icon: DoorClosed, text: 'Hindari segala aktivitas luar ruangan yang tidak mendesak.' },
          { icon: ShieldAlert, text: 'Wajib gunakan masker pelindung respirator jika terpaksa keluar.' },
          { icon: Sparkles, text: 'Jaga ventilasi tertutup dan gunakan air purifier secara penuh.' },
        ];
      case 'hazardous':
      default:
        return [
          { icon: DoorClosed, text: 'Tetap berada di dalam ruangan dan hindari keluar rumah.' },
          { icon: ShieldAlert, text: 'Kondisi udara berbahaya bagi kesehatan seluruh lapisan masyarakat.' },
          { icon: Sparkles, text: 'Gunakan pemurni udara berefisiensi tinggi (HEPA filter).' },
        ];
    }
  };

  const recommendations = getRecommendations();

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60 shadow-soft">
      <div className="flex items-center gap-2.5 mb-4">
        <div 
          className="p-2.5 rounded-xl text-white shadow-sm"
          style={{ backgroundColor: status.color }}
        >
          <Wind className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Rekomendasi Aktivitas Harian
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Panduan praktis berdasarkan status kualitas udara saat ini
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {recommendations.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-slate-700/50 hover:bg-slate-100/70 dark:hover:bg-slate-700/70 transition-colors"
            >
              <div 
                className="p-2 rounded-lg shrink-0 mt-0.5"
                style={{ backgroundColor: `${status.color}15`, color: status.color }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
