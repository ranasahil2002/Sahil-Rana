import React, { useState, useEffect } from 'react';
import { Language, UserProfile, HouseholdMember, TriageResult, Clinic, CareHistoryItem } from './types';
import { windowStorage } from './lib/windowStorage';
import { INITIAL_CLINICS } from './data/mockClinics';
import { Header } from './components/Header';
import { OnboardingModal } from './components/OnboardingModal';
import { SymptomCheckIn } from './components/SymptomCheckIn';
import { TriageResultCard } from './components/TriageResultCard';
import { WaitTimeMapList } from './components/WaitTimeMapList';
import { CareHistory } from './components/CareHistory';
import { SettingsView } from './components/SettingsView';
import { CrowdsourceModal } from './components/CrowdsourceModal';
import { EmergencyModal } from './components/EmergencyModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeMember, setActiveMember] = useState<HouseholdMember | null>(null);
  const [activeTab, setActiveTab] = useState<'checkin' | 'waittimes' | 'history' | 'settings'>('checkin');

  const [clinics, setClinics] = useState<Clinic[]>(INITIAL_CLINICS);
  const [activeSymptoms, setActiveSymptoms] = useState<string>('');
  const [activeTriageResult, setActiveTriageResult] = useState<TriageResult | null>(null);

  const [careHistory, setCareHistory] = useState<CareHistoryItem[]>([]);
  const [reportModalClinic, setReportModalClinic] = useState<Clinic | null>(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);

  // Load persisted user data from window.storage on mount
  useEffect(() => {
    const savedProfile = windowStorage.getItem<UserProfile>('user-profile');
    if (savedProfile) {
      setUserProfile(savedProfile);
      setLang(savedProfile.language || 'en');
      if (savedProfile.householdMembers && savedProfile.householdMembers.length > 0) {
        setActiveMember(savedProfile.householdMembers[0]);
      }
    }

    const savedHistory = windowStorage.getItem<CareHistoryItem[]>('care-history');
    if (savedHistory) {
      setCareHistory(savedHistory);
    }
  }, []);

  // Language switcher
  const handleLanguageToggle = (newLang: Language) => {
    setLang(newLang);
    if (userProfile) {
      const updated = { ...userProfile, language: newLang };
      setUserProfile(updated);
      windowStorage.setItem('user-profile', updated);
    }
  };

  // Onboarding completion
  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setLang(profile.language);
    if (profile.householdMembers && profile.householdMembers.length > 0) {
      setActiveMember(profile.householdMembers[0]);
    }
  };

  // Symptom check-in completion
  const handleTriageComplete = (symptomsText: string, result: TriageResult) => {
    setActiveSymptoms(symptomsText);
    setActiveTriageResult(result);

    // Save to Care History in window.storage
    const historyItem: CareHistoryItem = {
      id: `hist-${Date.now()}`,
      timestamp: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
      patientName: activeMember?.name || 'Primary Patient',
      symptoms: symptomsText,
      pathway: result.recommended_pathway,
      reason: result.reason,
      status: 'routed',
    };

    const updatedHistory = [historyItem, ...careHistory];
    setCareHistory(updatedHistory);
    windowStorage.setItem('care-history', updatedHistory);
  };

  // Clinic Check In
  const handleClinicCheckIn = (clinic: Clinic) => {
    // Update active history item if exists
    if (careHistory.length > 0) {
      const updated = careHistory.map((item, idx) => {
        if (idx === 0) {
          return {
            ...item,
            selectedClinicName: clinic.name,
            reportedWaitMins: clinic.waitTimeMins,
            status: 'checked_in' as const,
          };
        }
        return item;
      });
      setCareHistory(updated);
      windowStorage.setItem('care-history', updated);
    }
  };

  // Submit Crowdsourced Wait Report
  const handleSubmitWaitReport = (clinicId: string, reportedMins: number) => {
    setClinics((prev) =>
      prev.map((c) => {
        if (c.id === clinicId) {
          return {
            ...c,
            waitTimeMins: reportedMins,
            reportedByCount: c.reportedByCount + 1,
            lastReportedTime: 'Just now',
          };
        }
        return c;
      })
    );
  };

  // Clear all data
  const handleClearAllData = () => {
    windowStorage.clear();
    setUserProfile(null);
    setCareHistory([]);
    setActiveTriageResult(null);
    setActiveSymptoms('');
  };

  return (
    <div id="careroute-app" className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <Header
        lang={lang}
        onLanguageToggle={handleLanguageToggle}
        userProfile={userProfile}
        activeMember={activeMember}
        onSelectMember={setActiveMember}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onEmergencyTrigger={() => setShowEmergencyModal(true)}
      />

      {/* Main Content View */}
      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* First-time Onboarding Modal */}
        {(!userProfile || !userProfile.onboarded) && (
          <OnboardingModal
            lang={lang}
            onLanguageToggle={handleLanguageToggle}
            onComplete={handleOnboardingComplete}
          />
        )}

        {/* Tab 1: Symptom Check-In & Triage Output */}
        {activeTab === 'checkin' && (
          <div>
            {!activeTriageResult ? (
              <SymptomCheckIn
                lang={lang}
                userProfile={userProfile}
                activeMember={activeMember}
                onSelectMember={setActiveMember}
                onTriageComplete={handleTriageComplete}
                onEmergencyTrigger={() => setShowEmergencyModal(true)}
              />
            ) : (
              <TriageResultCard
                lang={lang}
                symptomsText={activeSymptoms}
                triageResult={activeTriageResult}
                nearbyClinics={clinics}
                onCheckIn={handleClinicCheckIn}
                onOpenReportModal={(clinic) => setReportModalClinic(clinic)}
                onReset={() => {
                  setActiveTriageResult(null);
                  setActiveSymptoms('');
                }}
              />
            )}
          </div>
        )}

        {/* Tab 2: Wait Times & Interactive Map */}
        {activeTab === 'waittimes' && (
          <WaitTimeMapList
            lang={lang}
            clinics={clinics}
            userPostalCode={userProfile?.postalCode || 'M5V 2T6'}
            onOpenReportModal={(clinic) => setReportModalClinic(clinic)}
            onSelectClinicForCheckIn={(clinic) => {
              handleClinicCheckIn(clinic);
              setActiveTab('checkin');
            }}
          />
        )}

        {/* Tab 3: Care History Timeline */}
        {activeTab === 'history' && (
          <CareHistory
            lang={lang}
            historyItems={careHistory}
            onClearHistory={() => {
              setCareHistory([]);
              windowStorage.removeItem('care-history');
            }}
          />
        )}

        {/* Tab 4: Settings & Preferences */}
        {activeTab === 'settings' && (
          <SettingsView
            lang={lang}
            onLanguageToggle={handleLanguageToggle}
            userProfile={userProfile}
            onUpdateProfile={setUserProfile}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>

      {/* Crowdsourcing Modal */}
      {reportModalClinic && (
        <CrowdsourceModal
          lang={lang}
          clinic={reportModalClinic}
          onClose={() => setReportModalClinic(null)}
          onSubmitReport={handleSubmitWaitReport}
        />
      )}

      {/* Emergency Warning Modal */}
      {showEmergencyModal && (
        <EmergencyModal
          lang={lang}
          onClose={() => setShowEmergencyModal(false)}
          onFindEr={() => {
            setActiveTab('waittimes');
          }}
        />
      )}
    </div>
  );
}
