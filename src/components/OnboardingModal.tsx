import React, { useState } from 'react';
import { HeartPulse, CheckCircle2, MapPin, Globe2, ShieldCheck } from 'lucide-react';
import { Language, UserProfile } from '../types';
import { getTranslation } from '../lib/i18n';
import { windowStorage } from '../lib/windowStorage';

interface OnboardingModalProps {
  lang: Language;
  onLanguageToggle: (lang: Language) => void;
  onComplete: (profile: UserProfile) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  lang,
  onLanguageToggle,
  onComplete,
}) => {
  const t = getTranslation(lang);

  const [postalCode, setPostalCode] = useState('M5V 2T6');
  const [city, setCity] = useState('Toronto');
  const [province, setProvince] = useState('ON');
  const [hasFamilyDoctor, setHasFamilyDoctor] = useState<boolean>(false);
  const [patientName, setPatientName] = useState('Primary User');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProfile: UserProfile = {
      postalCode: postalCode.trim() || 'M5V 2T6',
      city: city.trim() || 'Toronto',
      province: province.trim() || 'ON',
      hasFamilyDoctor,
      language: lang,
      householdMembers: [
        {
          id: 'self',
          name: patientName.trim() || 'Primary User',
          relationship: 'self',
          age: 35,
        },
      ],
      onboarded: true,
      enterpriseMember: false,
    };

    windowStorage.setItem('user-profile', newProfile);
    onComplete(newProfile);
  };

  return (
    <div id="onboarding-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div id="onboarding-card" className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 text-slate-100">
        {/* Header Icon & Title */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <HeartPulse className="w-7 h-7" />
          </div>

          {/* Bilingual Switcher */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs font-bold">
            <button
              type="button"
              onClick={() => onLanguageToggle('en')}
              className={`px-2.5 py-1 rounded transition-colors ${
                lang === 'en' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageToggle('fr')}
              className={`px-2.5 py-1 rounded transition-colors ${
                lang === 'fr' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Français
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-black text-white tracking-tight mb-2">
          {t.onboardingTitle}
        </h2>
        <p className="text-sm text-slate-300 mb-6 leading-relaxed">
          {t.onboardingSub}
        </p>

        {/* Onboarding Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Your Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Your Full Name
            </label>
            <input
              id="input-onboard-name"
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Sahil Rana"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
            />
          </div>

          {/* Postal Code & Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                {t.postalCodeLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  id="input-onboard-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value.toUpperCase())}
                  placeholder={t.postalCodePlaceholder}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                City / Province
              </label>
              <div className="flex gap-2">
                <input
                  id="input-onboard-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Toronto"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                />
                <select
                  id="select-onboard-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="ON">ON</option>
                  <option value="QC">QC</option>
                  <option value="BC">BC</option>
                  <option value="AB">AB</option>
                  <option value="NS">NS</option>
                  <option value="MB">MB</option>
                  <option value="SK">SK</option>
                  <option value="NB">NB</option>
                </select>
              </div>
            </div>
          </div>

          {/* Do you have a family doctor? */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              {t.hasDoctorQuestion}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                id="btn-doc-yes"
                onClick={() => setHasFamilyDoctor(true)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  hasFamilyDoctor
                    ? 'border-teal-500 bg-teal-950/40 text-teal-200'
                    : 'border-slate-800 bg-slate-800/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 ${hasFamilyDoctor ? 'text-teal-400' : 'text-slate-500'}`} />
                <span>{t.yesHaveDoc}</span>
              </button>

              <button
                type="button"
                id="btn-doc-no"
                onClick={() => setHasFamilyDoctor(false)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  !hasFamilyDoctor
                    ? 'border-amber-500 bg-amber-950/40 text-amber-200'
                    : 'border-slate-800 bg-slate-800/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 ${!hasFamilyDoctor ? 'text-amber-400' : 'text-slate-500'}`} />
                <span>{t.noNoDoc}</span>
              </button>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <p>
              Stored strictly on your device in <code className="text-teal-300">window.storage</code>. Compliant with PIPEDA/PHIPA health privacy regulations.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="btn-complete-onboarding"
            className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow-lg shadow-teal-900/40 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.getStartedBtn}</span>
            <Globe2 className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
