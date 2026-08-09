import React, { useState } from 'react';
import { Globe, Users, Bell, ShieldCheck, Plus, Trash2, Building, Check, Briefcase } from 'lucide-react';
import { Language, UserProfile, HouseholdMember } from '../types';
import { getTranslation } from '../lib/i18n';
import { windowStorage } from '../lib/windowStorage';

interface SettingsViewProps {
  lang: Language;
  onLanguageToggle: (lang: Language) => void;
  userProfile: UserProfile | null;
  onUpdateProfile: (updated: UserProfile) => void;
  onClearAllData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  lang,
  onLanguageToggle,
  userProfile,
  onUpdateProfile,
  onClearAllData,
}) => {
  const t = getTranslation(lang);

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRel, setNewMemberRel] = useState<'spouse' | 'child' | 'parent' | 'other'>('child');
  const [newMemberAge, setNewMemberAge] = useState(8);

  const [waitAlerts, setWaitAlerts] = useState(true);
  const [renewalReminders, setRenewalReminders] = useState(true);

  const [enterprisePlan, setEnterprisePlan] = useState(false);

  const handleAddHouseholdMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !userProfile) return;

    const newMem: HouseholdMember = {
      id: `mem-${Date.now()}`,
      name: newMemberName.trim(),
      relationship: newMemberRel,
      age: newMemberAge,
    };

    const updatedProfile: UserProfile = {
      ...userProfile,
      householdMembers: [...userProfile.householdMembers, newMem],
    };

    windowStorage.setItem('user-profile', updatedProfile);
    onUpdateProfile(updatedProfile);
    setNewMemberName('');
  };

  const handleRemoveMember = (id: string) => {
    if (!userProfile) return;
    if (id === 'self') return; // Cannot delete self

    const updatedProfile: UserProfile = {
      ...userProfile,
      householdMembers: userProfile.householdMembers.filter((m) => m.id !== id),
    };

    windowStorage.setItem('user-profile', updatedProfile);
    onUpdateProfile(updatedProfile);
  };

  return (
    <div id="settings-view-container" className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm text-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Globe className="w-6 h-6 text-indigo-600" />
          <span>{t.settingsTitle}</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your language, family members, notification preferences, and health privacy.
        </p>
      </div>

      {/* Language Section */}
      <div id="section-lang-setting" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-600" />
          <span>{t.preferredLang}</span>
        </h3>

        <div className="flex items-center gap-3">
          <button
            type="button"
            id="btn-set-lang-en"
            onClick={() => onLanguageToggle('en')}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              lang === 'en'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            English (EN)
          </button>

          <button
            type="button"
            id="btn-set-lang-fr"
            onClick={() => onLanguageToggle('fr')}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              lang === 'fr'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            Français (FR)
          </button>
        </div>
      </div>

      {/* Household Member Management */}
      <div id="section-household" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          <span>{t.householdTitle}</span>
        </h3>

        {/* Existing Members */}
        <div className="space-y-2">
          {userProfile?.householdMembers.map((m) => (
            <div
              key={m.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-bold text-slate-900 text-sm block">{m.name}</span>
                <span className="text-slate-500 capitalize">{m.relationship} • {m.age} years old</span>
              </div>

              {m.relationship !== 'self' && (
                <button
                  type="button"
                  id={`btn-remove-member-${m.id}`}
                  onClick={() => handleRemoveMember(m.id)}
                  className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Add New Household Member Form */}
        <form onSubmit={handleAddHouseholdMember} className="pt-3 border-t border-slate-100 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
            {t.addMemberBtn}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              id="input-member-name"
              type="text"
              required
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              placeholder={t.memberNamePlaceholder}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500"
            />

            <select
              id="select-member-rel"
              value={newMemberRel}
              onChange={(e) => setNewMemberRel(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="spouse">Spouse / Partner</option>
              <option value="child">Child / Dependant</option>
              <option value="parent">Parent</option>
              <option value="other">Other Relative</option>
            </select>

            <input
              id="input-member-age"
              type="number"
              min="0"
              max="120"
              value={newMemberAge}
              onChange={(e) => setNewMemberAge(Number(e.target.value))}
              placeholder={t.ageLabel}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            id="btn-add-member"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addMemberBtn}</span>
          </button>
        </form>
      </div>

      {/* Notification Preferences */}
      <div id="section-notifications" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-600" />
          <span>{t.notificationsTitle}</span>
        </h3>

        <div className="space-y-2 text-xs text-slate-700">
          <label className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 cursor-pointer">
            <input
              id="toggle-wait-alerts"
              type="checkbox"
              checked={waitAlerts}
              onChange={(e) => setWaitAlerts(e.target.checked)}
              className="accent-indigo-600 w-4 h-4 rounded"
            />
            <span>{t.waitAlertsToggle}</span>
          </label>

          <label className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 cursor-pointer">
            <input
              id="toggle-renewal-reminders"
              type="checkbox"
              checked={renewalReminders}
              onChange={(e) => setRenewalReminders(e.target.checked)}
              className="accent-indigo-600 w-4 h-4 rounded"
            />
            <span>{t.renewalRemindersToggle}</span>
          </label>
        </div>
      </div>

      {/* B2B2C Employer Wedge Banner */}
      <div id="b2b-enterprise-card" className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 border border-indigo-800 rounded-2xl p-5 sm:p-6 shadow-md text-white space-y-3">
        <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-wider">
          <Briefcase className="w-4 h-4" />
          <span>B2B2C Enterprise Product Wedge</span>
        </div>

        <h3 className="text-lg font-bold text-white">
          {t.b2bBannerTitle}
        </h3>

        <p className="text-xs text-slate-300 leading-relaxed">
          {t.b2bBannerText} Frame care routing explicitly as a way to lower emergency department costs and keep staff healthy.
        </p>

        <button
          type="button"
          id="btn-toggle-enterprise"
          onClick={() => setEnterprisePlan(!enterprisePlan)}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-2 ${
            enterprisePlan
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>{enterprisePlan ? 'Enterprise Plan Active ✓' : t.b2bLearnMore}</span>
        </button>
      </div>

      {/* Health Privacy & PIPEDA Compliance */}
      <div id="section-privacy" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <span>{t.privacyTitle}</span>
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed">
          {t.privacyText}
        </p>

        <div className="pt-2">
          <button
            type="button"
            id="btn-clear-window-data"
            onClick={onClearAllData}
            className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            {t.clearDataBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
