import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Filter,
  Search,
  Pill,
  Building2,
  Video,
  ShieldAlert,
  SlidersHorizontal,
  Navigation,
  MessageSquarePlus,
  Flame,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { Language, Clinic } from '../types';
import { getTranslation } from '../lib/i18n';

interface WaitTimeMapListProps {
  lang: Language;
  clinics: Clinic[];
  userPostalCode: string;
  onOpenReportModal: (clinic: Clinic) => void;
  onSelectClinicForCheckIn: (clinic: Clinic) => void;
}

export const WaitTimeMapList: React.FC<WaitTimeMapListProps> = ({
  lang,
  clinics,
  userPostalCode,
  onOpenReportModal,
  onSelectClinicForCheckIn,
}) => {
  const t = getTranslation(lang);

  const [activeFilter, setActiveFilter] = useState<'all' | 'fastest' | 'pharmacist' | 'open' | 'virtual'>('all');
  const [sortBy, setSortBy] = useState<'wait' | 'distance'>('wait');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClinicId, setSelectedClinicId] = useState<string>(clinics[0]?.id || 'clinic-1');

  // Filter clinics
  const filteredClinics = clinics.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.postalCode.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'fastest') return c.waitTimeMins <= 20;
    if (activeFilter === 'pharmacist') return c.type === 'pharmacist' || c.pharmacistMinorAilments;
    if (activeFilter === 'open') return c.status === 'Open now' || c.status === 'Virtual 24/7';
    if (activeFilter === 'virtual') return c.type === 'virtual_md';

    return true;
  });

  // Sort clinics
  const sortedClinics = [...filteredClinics].sort((a, b) => {
    if (sortBy === 'wait') return a.waitTimeMins - b.waitTimeMins;
    return a.distanceKm - b.distanceKm;
  });

  const selectedClinic = clinics.find((c) => c.id === selectedClinicId) || clinics[0];

  return (
    <div id="wait-time-map-view" className="max-w-6xl mx-auto space-y-6">
      {/* Moat Banner */}
      <div id="waze-moat-banner" className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 border border-indigo-800 rounded-2xl p-4 sm:p-5 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
            <Flame className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Crowdsourced Care Access (Waze for Wait Times)
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {t.crowdsourcedMoatBanner}
            </p>
          </div>
        </div>

        <button
          type="button"
          id="btn-report-general"
          onClick={() => onOpenReportModal(selectedClinic)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{t.reportWaitBtn}</span>
        </button>
      </div>

      {/* Search Bar & Filter Chips Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="input-clinic-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, clinic name, or postal code (e.g. Toronto, Montreal)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-600 font-bold">{t.sortBy}</span>
            <select
              id="select-sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'wait' | 'distance')}
              className="bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="wait">{t.sortWaitTime}</option>
              <option value="distance">{t.sortDistance}</option>
            </select>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            id="filter-chip-all"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            {t.filterAll}
          </button>

          <button
            type="button"
            id="filter-chip-fastest"
            onClick={() => setActiveFilter('fastest')}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeFilter === 'fastest'
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.filterFastest}</span>
          </button>

          <button
            type="button"
            id="filter-chip-pharmacist"
            onClick={() => setActiveFilter('pharmacist')}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeFilter === 'pharmacist'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Pill className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.filterPharmacist}</span>
          </button>

          <button
            type="button"
            id="filter-chip-open"
            onClick={() => setActiveFilter('open')}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeFilter === 'open'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            {t.filterOpenNow}
          </button>

          <button
            type="button"
            id="filter-chip-virtual"
            onClick={() => setActiveFilter('virtual')}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeFilter === 'virtual'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Video className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t.filterVirtual}</span>
          </button>
        </div>
      </div>

      {/* Main Split View: Visual Route Map Canvas + Clinic List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Visual Map (5 cols) */}
        <div id="visual-map-card" className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col justify-between min-h-[420px]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5 uppercase tracking-wider">
              <Navigation className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              <span>Interactive Care Map View</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              Near {userPostalCode}
            </span>
          </div>

          {/* Interactive SVG Radar Map simulation */}
          <div className="relative flex-1 bg-slate-100 rounded-xl border border-slate-200 p-4 flex items-center justify-center overflow-hidden">
            {/* Background grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

            {/* User Center Pulse */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="w-8 h-8 bg-indigo-500/20 rounded-full animate-ping absolute" />
              <div className="w-4 h-4 bg-indigo-600 rounded-full border-2 border-white shadow-lg z-10 flex items-center justify-center text-[8px] font-black text-white">
                YOU
              </div>
            </div>

            {/* Clinic Pins mapped visually */}
            {sortedClinics.map((clinic, idx) => {
              const isSelected = selectedClinic?.id === clinic.id;
              // Simple relative positioning offsets for visual scatter
              const offsets = [
                { top: '25%', left: '30%' },
                { top: '35%', left: '75%' },
                { top: '65%', left: '25%' },
                { top: '75%', left: '60%' },
                { top: '18%', left: '60%' },
                { top: '80%', left: '80%' },
                { top: '50%', left: '15%' },
                { top: '40%', left: '45%' },
              ];
              const pos = offsets[idx % offsets.length];

              return (
                <button
                  key={clinic.id}
                  type="button"
                  id={`map-pin-${clinic.id}`}
                  onClick={() => setSelectedClinicId(clinic.id)}
                  style={{ top: pos.top, left: pos.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all transform hover:scale-110 cursor-pointer z-20 ${
                    isSelected ? 'scale-125 z-30' : ''
                  }`}
                >
                  <div
                    className={`px-2 py-1 rounded-full text-[10px] font-black shadow-md flex items-center gap-1 border ${
                      clinic.type === 'pharmacist'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : clinic.type === 'virtual_md'
                        ? 'bg-indigo-50 text-indigo-800 border-indigo-300'
                        : clinic.type === 'er'
                        ? 'bg-rose-50 text-rose-800 border-rose-300'
                        : 'bg-white text-slate-800 border-slate-300'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{clinic.waitTimeMins === 0 ? '0m' : `${clinic.waitTimeMins}m`}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map Preview Legend & Card */}
          {selectedClinic && (
            <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
              <div className="truncate pr-2">
                <span className="font-bold text-slate-900 block truncate">{selectedClinic.name}</span>
                <span className="text-slate-500 text-[11px]">{selectedClinic.address} • {selectedClinic.distanceKm} km</span>
              </div>
              <button
                type="button"
                id={`btn-map-report-${selectedClinic.id}`}
                onClick={() => onOpenReportModal(selectedClinic)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-[11px] shrink-0 cursor-pointer shadow-sm"
              >
                Report Wait
              </button>
            </div>
          )}
        </div>

        {/* Right Clinic Cards List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {sortedClinics.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-sm shadow-sm">
              No clinics match your search or filter criteria. Try clearing filters.
            </div>
          ) : (
            sortedClinics.map((clinic) => {
              const isSelected = selectedClinic?.id === clinic.id;

              return (
                <div
                  key={clinic.id}
                  id={`clinic-card-${clinic.id}`}
                  onClick={() => setSelectedClinicId(clinic.id)}
                  className={`bg-white border rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-sm ${
                    isSelected ? 'border-indigo-600 ring-2 ring-indigo-500/20' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${
                        clinic.type === 'pharmacist'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : clinic.type === 'virtual_md'
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : clinic.type === 'er'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}>
                        {clinic.type === 'pharmacist' ? 'Community Pharmacy' : clinic.type === 'virtual_md' ? 'Virtual Telehealth' : clinic.type === 'er' ? 'ER Emergency' : 'Walk-in Clinic'}
                      </span>

                      {clinic.pharmacistMinorAilments && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 rounded">
                          Minor Ailment Prescribing
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold bg-slate-50 px-3 py-1 rounded-lg border border-slate-200 text-amber-700">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{clinic.waitTimeMins === 0 ? 'No Queue' : `Est. Wait: ${clinic.waitTimeMins} mins`}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 mb-1">
                    {clinic.name}
                  </h4>

                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{clinic.address}, {clinic.city} ({clinic.distanceKm} km away)</span>
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 text-[11px]">
                      {t.reportedWaitLabel} <strong className="text-slate-800">{clinic.waitTimeMins}m</strong> ({clinic.reportedByCount} reports • {clinic.lastReportedTime})
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        id={`btn-report-${clinic.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenReportModal(clinic);
                        }}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg border border-slate-200 transition-colors cursor-pointer"
                      >
                        {t.reportWaitBtn}
                      </button>

                      <button
                        type="button"
                        id={`btn-select-checkin-${clinic.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectClinicForCheckIn(clinic);
                        }}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Check In</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
