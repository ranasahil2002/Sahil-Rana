import React, { useState } from 'react';
import {
  Pill,
  Building2,
  Video,
  Home,
  ShieldAlert,
  Clock,
  MapPin,
  Phone,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { Language, PathwayType, TriageResult, Clinic } from '../types';
import { getTranslation } from '../lib/i18n';

interface TriageResultCardProps {
  lang: Language;
  symptomsText: string;
  triageResult: TriageResult;
  nearbyClinics: Clinic[];
  onCheckIn: (clinic: Clinic) => void;
  onOpenReportModal: (clinic: Clinic) => void;
  onReset: () => void;
}

export const TriageResultCard: React.FC<TriageResultCardProps> = ({
  lang,
  symptomsText,
  triageResult,
  nearbyClinics,
  onCheckIn,
  onOpenReportModal,
  onReset,
}) => {
  const t = getTranslation(lang);

  const [checkedInClinicId, setCheckedInClinicId] = useState<string | null>(null);

  const getPathwayBadge = (pathway: PathwayType) => {
    switch (pathway) {
      case 'pharmacist':
        return {
          title: t.pathwayPharmacist,
          subtitle: t.pathwayPharmacistSub,
          icon: Pill,
          bgColor: 'bg-emerald-50/80',
          borderColor: 'border-emerald-200',
          textColor: 'text-emerald-700',
          badgeText: 'Pharmacist-First (15 Min Resolution)'
        };
      case 'walk_in':
        return {
          title: t.pathwayWalkIn,
          subtitle: t.pathwayWalkInSub,
          icon: Building2,
          bgColor: 'bg-blue-50/80',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-700',
          badgeText: 'Physical Assessment'
        };
      case 'virtual_md':
        return {
          title: t.pathwayVirtualMd,
          subtitle: t.pathwayVirtualMdSub,
          icon: Video,
          bgColor: 'bg-indigo-50/80',
          borderColor: 'border-indigo-200',
          textColor: 'text-indigo-700',
          badgeText: 'Telehealth / Online'
        };
      case 'self_care':
        return {
          title: t.pathwaySelfCare,
          subtitle: t.pathwaySelfCareSub,
          icon: Home,
          bgColor: 'bg-teal-50/80',
          borderColor: 'border-teal-200',
          textColor: 'text-teal-700',
          badgeText: 'Home Rest & Recovery'
        };
      case 'emergency':
      default:
        return {
          title: t.pathwayEmergency,
          subtitle: t.pathwayEmergencySub,
          icon: ShieldAlert,
          bgColor: 'bg-rose-50/90',
          borderColor: 'border-rose-300',
          textColor: 'text-rose-700',
          badgeText: 'Emergency Escalation'
        };
    }
  };

  const pathwayInfo = getPathwayBadge(triageResult.recommended_pathway);
  const IconComp = pathwayInfo.icon;

  // Filter clinics matching or suitable for the recommended pathway
  const filteredClinics = nearbyClinics.filter((c) => {
    if (triageResult.recommended_pathway === 'pharmacist') {
      return c.type === 'pharmacist' || c.pharmacistMinorAilments;
    }
    if (triageResult.recommended_pathway === 'virtual_md') {
      return c.type === 'virtual_md';
    }
    if (triageResult.recommended_pathway === 'walk_in') {
      return c.type === 'walk_in' || c.type === 'pharmacist';
    }
    if (triageResult.recommended_pathway === 'emergency') {
      return c.type === 'er';
    }
    return true;
  }).slice(0, 3);

  const handleCheckInClick = (clinic: Clinic) => {
    setCheckedInClinicId(clinic.id);
    onCheckIn(clinic);
    onOpenReportModal(clinic);
  };

  return (
    <div id="triage-result-container" className="max-w-4xl mx-auto space-y-6">
      {/* Reset/New Check-in Action Bar */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          CareRoute Triage Outcome
        </span>
        <button
          type="button"
          id="btn-new-checkin"
          onClick={onReset}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
        >
          <span>← New Symptom Check-In</span>
        </button>
      </div>

      {/* Primary Recommended Pathway Card */}
      <div
        id="card-pathway-recommendation"
        className={`rounded-2xl p-6 border shadow-sm ${pathwayInfo.bgColor} ${pathwayInfo.borderColor} text-slate-800 relative overflow-hidden`}
      >
        <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl bg-white border ${pathwayInfo.borderColor} ${pathwayInfo.textColor} shadow-sm`}>
              <IconComp className="w-8 h-8" />
            </div>
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-white border ${pathwayInfo.borderColor} ${pathwayInfo.textColor} mb-1 shadow-sm`}>
                {pathwayInfo.badgeText}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {pathwayInfo.title}
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                {pathwayInfo.subtitle}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">
            <span>{t.confidenceLabel}</span>{' '}
            <span className="text-indigo-600 uppercase">{triageResult.confidence}</span>
          </div>
        </div>

        {/* AI Reason Output */}
        <div className="bg-white/90 rounded-xl p-4 border border-slate-200/80 space-y-2 mb-4 shadow-sm">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">
            {t.whyThisPathway}
          </span>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
            "{triageResult.reason}"
          </p>

          {triageResult.self_care_tip && (
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-600">
              <strong className="text-amber-700">{t.selfCareAdvice}</strong> {triageResult.self_care_tip}
            </div>
          )}
        </div>

        {/* Official Non-Diagnostic Disclaimer */}
        <div className="flex items-start gap-2 bg-amber-50/80 p-3 rounded-xl border border-amber-200/80 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-snug">{t.officialDisclaimer}</p>
        </div>
      </div>

      {/* Recommended Clinics & Facilities Section */}
      <div id="section-nearby-options" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-indigo-600" />
            <span>{t.nearbyOptionsTitle}</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Sorted by fastest care arrival
          </span>
        </div>

        {/* Clinic Cards List */}
        <div className="space-y-3">
          {filteredClinics.map((clinic) => {
            const isCheckedIn = checkedInClinicId === clinic.id;

            return (
              <div
                key={clinic.id}
                id={`clinic-option-${clinic.id}`}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-slate-300 transition-all"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 rounded">
                      {clinic.type === 'pharmacist' ? 'Pharmacy Prescribing' : clinic.type === 'virtual_md' ? 'Virtual Telehealth' : clinic.type === 'er' ? 'ER Emergency' : 'Walk-In Clinic'}
                    </span>
                    <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>{clinic.waitTimeMins === 0 ? 'Instant Queue' : `~${clinic.waitTimeMins} mins wait`}</span>
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900">
                    {clinic.name}
                  </h4>

                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{clinic.address}, {clinic.city} ({clinic.distanceKm} km {t.distanceLabel})</span>
                  </p>

                  <div className="text-[11px] text-slate-500 flex items-center gap-3 pt-1">
                    <span>{t.reportedWaitLabel} <strong className="text-slate-800">{clinic.waitTimeMins}m</strong> ({clinic.reportedByCount} reports)</span>
                    <span className="text-slate-300">•</span>
                    <span>Updated {clinic.lastReportedTime}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
                  {clinic.phone && clinic.phone !== 'N/A' && (
                    <a
                      href={`tel:${clinic.phone}`}
                      className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.callBtn}</span>
                    </a>
                  )}

                  {clinic.bookingUrl ? (
                    <a
                      href={clinic.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Book Online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      id={`btn-checkin-${clinic.id}`}
                      onClick={() => handleCheckInClick(clinic)}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isCheckedIn
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isCheckedIn ? 'Checked In ✓' : t.checkInHereBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
