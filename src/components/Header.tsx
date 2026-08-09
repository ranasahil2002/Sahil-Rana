import React from 'react';
import { Stethoscope, Globe, ShieldAlert, Users, MapPin } from 'lucide-react';
import { Language, UserProfile, HouseholdMember } from '../types';
import { getTranslation } from '../lib/i18n';

interface HeaderProps {
  lang: Language;
  onLanguageToggle: (lang: Language) => void;
  userProfile: UserProfile | null;
  activeMember: HouseholdMember | null;
  onSelectMember: (member: HouseholdMember) => void;
  activeTab: 'checkin' | 'waittimes' | 'history' | 'settings';
  setActiveTab: (tab: 'checkin' | 'waittimes' | 'history' | 'settings') => void;
  onEmergencyTrigger: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageToggle,
  userProfile,
  activeMember,
  onSelectMember,
  activeTab,
  setActiveTab,
  onEmergencyTrigger,
}) => {
  const t = getTranslation(lang);

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white text-slate-800 shadow-sm border-b border-slate-200">
      {/* Top Disclaimer Banner */}
      <div id="disclaimer-bar" className="bg-slate-900 text-slate-300 text-xs px-4 py-1.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2 max-w-6xl mx-auto w-full">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <p className="truncate font-medium text-slate-300">{t.disclaimerBar}</p>
        </div>
        <button
          id="btn-quick-911"
          onClick={onEmergencyTrigger}
          className="ml-2 px-2.5 py-0.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>911 / ER</span>
        </button>
      </div>

      {/* Main Header Content */}
      <div id="header-container" className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between flex-wrap gap-3">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">CareRoute</h1>
              <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                Canada Primary Care
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Location & Household & Language Controls */}
        <div className="flex items-center gap-3">
          {/* Active Postal Code Badge */}
          {userProfile?.postalCode && (
            <div id="badge-postal-code" className="hidden md:flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 font-medium">
              <MapPin className="w-3.5 h-3.5 text-indigo-600" />
              <span className="font-semibold text-slate-800">{userProfile.postalCode || userProfile.city}</span>
            </div>
          )}

          {/* Household Selector Dropdown */}
          {userProfile?.householdMembers && userProfile.householdMembers.length > 0 && (
            <div id="household-selector" className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 text-xs">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              <select
                id="select-active-patient"
                value={activeMember?.id || 'self'}
                onChange={(e) => {
                  const member = userProfile.householdMembers.find((m) => m.id === e.target.value);
                  if (member) onSelectMember(member);
                }}
                className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer py-1"
              >
                {userProfile.householdMembers.map((m) => (
                  <option key={m.id} value={m.id} className="bg-white text-slate-800">
                    {m.name} ({m.relationship})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Bilingual EN / FR Toggle */}
          <div id="language-switcher" className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-bold">
            <button
              id="btn-lang-en"
              onClick={() => onLanguageToggle('en')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                lang === 'en' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              id="btn-lang-fr"
              onClick={() => onLanguageToggle('fr')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                lang === 'fr' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FR
            </button>
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <nav id="main-navigation" className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-6 overflow-x-auto border-t border-slate-100 text-sm font-medium">
        <button
          id="nav-tab-checkin"
          onClick={() => setActiveTab('checkin')}
          className={`py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === 'checkin'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>{t.navCheckIn}</span>
        </button>

        <button
          id="nav-tab-waittimes"
          onClick={() => setActiveTab('waittimes')}
          className={`py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === 'waittimes'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>{t.navWaitTimes}</span>
        </button>

        <button
          id="nav-tab-history"
          onClick={() => setActiveTab('history')}
          className={`py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === 'history'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t.navHistory}</span>
        </button>

        <button
          id="nav-tab-settings"
          onClick={() => setActiveTab('settings')}
          className={`py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === 'settings'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>{t.navSettings}</span>
        </button>
      </nav>
    </header>
  );
};
