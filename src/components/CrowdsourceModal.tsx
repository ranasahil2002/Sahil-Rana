import React, { useState } from 'react';
import { X, Clock, Users, Check, Flame } from 'lucide-react';
import { Language, Clinic, WaitReport } from '../types';
import { getTranslation } from '../lib/i18n';
import { windowStorage } from '../lib/windowStorage';

interface CrowdsourceModalProps {
  lang: Language;
  clinic: Clinic;
  onClose: () => void;
  onSubmitReport: (clinicId: string, reportedMins: number, crowdLevel: 'light' | 'moderate' | 'packed') => void;
}

export const CrowdsourceModal: React.FC<CrowdsourceModalProps> = ({
  lang,
  clinic,
  onClose,
  onSubmitReport,
}) => {
  const t = getTranslation(lang);

  const [reportedMins, setReportedMins] = useState<number>(clinic.waitTimeMins || 15);
  const [crowdLevel, setCrowdLevel] = useState<'light' | 'moderate' | 'packed'>('moderate');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const report: WaitReport = {
      id: `rep-${Date.now()}`,
      clinicId: clinic.id,
      waitTimeMins: reportedMins,
      crowdLevel,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      comment: comment.trim() || undefined,
    };

    // Save report history in window.storage
    const existingReports = windowStorage.getItem<WaitReport[]>('wait-reports') || [];
    windowStorage.setItem('wait-reports', [report, ...existingReports]);

    onSubmitReport(clinic.id, reportedMins, crowdLevel);
    setSubmitted(true);

    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div id="crowdsource-modal-overlay" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div id="crowdsource-modal-card" className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-md w-full p-6 text-slate-800 relative">
        <button
          type="button"
          id="btn-close-report-modal"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Thank You!</h3>
            <p className="text-xs text-slate-500">
              Your live wait time report has been recorded and shared with fellow patients across Canada.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Waze Crowdsourced Wait Times</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-1">
              {t.reportWaitTitle}
            </h3>

            <p className="text-xs text-slate-500 mb-5">
              {clinic.name} ({clinic.city})
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              {/* Wait time slider / selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  {t.howLongWait}
                </label>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-2">
                  <div className="text-3xl font-black text-indigo-600 flex items-center justify-center gap-1">
                    <Clock className="w-6 h-6 text-indigo-600" />
                    <span>{reportedMins} mins</span>
                  </div>
                  <input
                    id="slider-reported-wait"
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={reportedMins}
                    onChange={(e) => setReportedMins(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                    <span>0 min (Instant)</span>
                    <span>30 mins</span>
                    <span>60 mins</span>
                    <span>2+ hrs</span>
                  </div>
                </div>
              </div>

              {/* Crowd Level */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  {t.crowdLevelLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    id="btn-crowd-light"
                    onClick={() => setCrowdLevel('light')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                      crowdLevel === 'light'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {t.crowdLight}
                  </button>

                  <button
                    type="button"
                    id="btn-crowd-moderate"
                    onClick={() => setCrowdLevel('moderate')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                      crowdLevel === 'moderate'
                        ? 'border-amber-500 bg-amber-50 text-amber-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {t.crowdModerate}
                  </button>

                  <button
                    type="button"
                    id="btn-crowd-packed"
                    onClick={() => setCrowdLevel('packed')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                      crowdLevel === 'packed'
                        ? 'border-rose-500 bg-rose-50 text-rose-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {t.crowdPacked}
                  </button>
                </div>
              </div>

              {/* Optional Comment */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Note / Comment (Optional)
                </label>
                <input
                  id="input-report-comment"
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="e.g. 'Waiting room half full, 3 doctors on shift'"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="btn-submit-wait-report"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer"
              >
                {t.submitReportBtn}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
