import React from 'react';
import { ShieldAlert, Phone, MapPin, X, AlertOctagon } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../lib/i18n';

interface EmergencyModalProps {
  lang: Language;
  onClose: () => void;
  onFindEr: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  lang,
  onClose,
  onFindEr,
}) => {
  const t = getTranslation(lang);

  return (
    <div id="emergency-modal-overlay" className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div id="emergency-modal-card" className="bg-white border-2 border-rose-600 rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 text-slate-800 relative">
        <button
          type="button"
          id="btn-close-emergency-modal"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 text-rose-600 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center animate-pulse">
            <AlertOctagon className="w-7 h-7 text-rose-600" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider bg-rose-600 text-white px-2 py-0.5 rounded">
              High Risk Detected
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              {t.emergencyTitle}
            </h2>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 font-medium bg-rose-50 p-4 rounded-xl border border-rose-200">
          {t.emergencyWarning}
        </p>

        <div className="space-y-3">
          {/* Call 911 Action */}
          <a
            href="tel:911"
            id="btn-call-911-modal"
            className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-base rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform transform hover:scale-[1.01]"
          >
            <Phone className="w-5 h-5" />
            <span>{t.call911Action}</span>
          </a>

          {/* Find Nearest ER */}
          <button
            type="button"
            id="btn-find-er-modal"
            onClick={() => {
              onFindEr();
              onClose();
            }}
            className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl border border-slate-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-rose-600" />
            <span>{t.findErBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
