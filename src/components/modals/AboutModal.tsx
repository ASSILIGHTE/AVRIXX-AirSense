import React, { useEffect } from 'react';
import { X, Wind, Info, ShieldCheck, Database } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 my-8 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Top Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shadow-sm">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl">
                Tentang AVRIXX AirSense
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Platform Pemantauan Kualitas Udara Real-Time Nasional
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800">
            <h3 className="font-bold text-emerald-900 dark:text-emerald-300 text-base mb-1 flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-600" />
              Misi Platform
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300">
              <strong>AVRIXX AirSense</strong> dirancang untuk memberikan informasi kualitas udara real-time yang akurat, intuitif, dan mudah dipahami oleh seluruh masyarakat Indonesia. Kami percaya akses terhadap udara bersih dimulai dari kesadaran data yang transparan.
            </p>
          </div>

          {/* AQI Scale Breakdown */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              Standar Skala Indeks AQI
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Skala AQI (Air Quality Index) mengelompokkan tingkat kesehatan udara ke dalam 6 kategori warna:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#10B981] shrink-0" />
                <div>
                  <strong className="text-emerald-800 dark:text-emerald-300 block">0 - 50: Baik</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Aman untuk semua aktivitas luar ruangan.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#F59E0B] shrink-0" />
                <div>
                  <strong className="text-amber-800 dark:text-amber-300 block">51 - 100: Sedang</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Masih dapat diterima bagi publik umum.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#F97316] shrink-0" />
                <div>
                  <strong className="text-orange-800 dark:text-orange-300 block">101 - 150: Sensitif</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Kelompok rentan perlu berhati-hati.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#EF4444] shrink-0" />
                <div>
                  <strong className="text-rose-800 dark:text-rose-300 block">151 - 200: Tidak Sehat</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Gunakan masker pelindung saat keluar.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#8B5CF6] shrink-0" />
                <div>
                  <strong className="text-purple-800 dark:text-purple-300 block">201 - 300: Sangat Tidak Sehat</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Peringatan kondisi udara sangat buruk.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-rose-900/10 dark:bg-rose-950/70 border border-rose-900/20 flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-[#881337] shrink-0" />
                <div>
                  <strong className="text-rose-950 dark:text-rose-200 block">300+: Berbahaya</strong>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">Tingkat darurat kesehatan publik.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Data Sources */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              API Gratis & Sumber Data Terbuka
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Aplikasi ini menggunakan <strong>API Gratis (Open-Meteo Air Quality & Weather API)</strong> yang dapat diakses publik tanpa biaya subscription maupun API key berbayar. API ini mengombinasikan data stasiun pemantau permukaan tanah dan pengukuran satelit Copernicus / ECMWF real-time untuk seluruh koordinat wilayah di Indonesia.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
