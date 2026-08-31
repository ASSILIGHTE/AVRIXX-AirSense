import React from 'react';
import { Wind, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAbout }) => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300 pt-12 pb-24 md:pb-12 text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand Info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-600 text-white shadow-sm">
                <Wind className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                AVRIXX <span className="text-emerald-600 dark:text-emerald-400">AirSense</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              Platform independen pemantauan Indeks Kualitas Udara (AQI) dan cuaca real-time di seluruh kota Indonesia. Dirancang dengan tampilan modern, responsif, dan mudah dipahami.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Data Terverifikasi Open-Meteo & Satelit Pemantau</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Navigasi Layanan
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="#hero" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Pemantauan Beranda
                </a>
              </li>
              <li>
                <a href="#peta" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Peta Kualitas Udara
                </a>
              </li>
              <li>
                <a href="#kota" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Kualitas Udara Kota
                </a>
              </li>
              <li>
                <a href="#tren" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Statistik Ringkasan
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Methodology */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Informasi & Bantuan
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={onOpenAbout} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Standar Skala AQI & ISPU
                </button>
              </li>
              <li>
                <button onClick={onOpenAbout} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Panduan Rekomendasi Kesehatan
                </button>
              </li>
              <li>
                <button onClick={onOpenAbout} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Sumber Data & Integrasi API
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>
            © {new Date().getFullYear()} <strong>AVRIXX AirSense</strong>. Seluruh hak cipta dilindungi.
          </p>
          <div>
            <span className="font-bold text-slate-700 dark:text-slate-300">Aufariq Rajabi Fristyan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
