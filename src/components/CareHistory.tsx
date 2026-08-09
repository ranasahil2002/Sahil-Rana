import React from 'react';
import { History, Calendar, User, Stethoscope, ArrowRight, Trash2, CheckCircle, Pill, Building2, Video, Home, ShieldAlert } from 'lucide-react';
import { Language, CareHistoryItem, PathwayType } from '../types';
import { getTranslation } from '../lib/i18n';

interface CareHistoryProps {
  lang: Language;
  historyItems: CareHistoryItem[];
  onClearHistory: () => void;
}

export const CareHistory: React.FC<CareHistoryProps> = ({
  lang,
  historyItems,
  onClearHistory,
}) => {
  const t = getTranslation(lang);

  const getPathwayBadge = (pathway: PathwayType) => {
    switch (pathway) {
      case 'pharmacist':
        return { label: t.pathwayPharmacist, icon: Pill, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'walk_in':
        return { label: t.pathwayWalkIn, icon: Building2, color: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'virtual_md':
        return { label: t.pathwayVirtualMd, icon: Video, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'self_care':
        return { label: t.pathwaySelfCare, icon: Home, color: 'bg-teal-50 text-teal-700 border-teal-200' };
      case 'emergency':
      default:
        return { label: t.pathwayEmergency, icon: ShieldAlert, color: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
  };

  return (
    <div id="care-history-view" className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <History className="w-6 h-6 text-indigo-600" />
            <span>{t.historyTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {t.historySub}
          </p>
        </div>

        {historyItems.length > 0 && (
          <button
            type="button"
            id="btn-clear-care-history"
            onClick={onClearHistory}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5 text-slate-500" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {historyItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-3 shadow-sm">
          <Stethoscope className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">{t.noHistoryYet}</h3>
          <p className="text-xs max-w-md mx-auto text-slate-500">
            When you perform a symptom check-in or check in at a local clinic, your care routing history will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyItems.map((item) => {
            const badge = getPathwayBadge(item.pathway);
            const IconComp = badge.icon;

            return (
              <div
                key={item.id}
                id={`history-item-${item.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border flex items-center gap-1.5 ${badge.color}`}>
                      <IconComp className="w-3.5 h-3.5" />
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <User className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{item.patientName}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.timestamp}</span>
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    {t.historySymptoms}
                  </span>
                  <p className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    "{item.symptoms}"
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block mb-1">
                    Care Routing Decision:
                  </span>
                  <p className="text-xs text-slate-600">
                    {item.reason}
                  </p>
                </div>

                {item.selectedClinicName && (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Checked in at: <strong>{item.selectedClinicName}</strong></span>
                    {item.reportedWaitMins !== undefined && (
                      <span className="text-slate-500 font-normal">({item.reportedWaitMins}m reported wait)</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
