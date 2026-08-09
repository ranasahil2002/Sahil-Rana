import React, { useState } from 'react';
import { Sparkles, Send, ShieldAlert, User, Zap, Info, ArrowRight } from 'lucide-react';
import { Language, UserProfile, HouseholdMember, TriageResult } from '../types';
import { getTranslation } from '../lib/i18n';

interface SymptomCheckInProps {
  lang: Language;
  userProfile: UserProfile | null;
  activeMember: HouseholdMember | null;
  onSelectMember: (member: HouseholdMember) => void;
  onTriageComplete: (symptoms: string, result: TriageResult) => void;
  onEmergencyTrigger: () => void;
}

export const SymptomCheckIn: React.FC<SymptomCheckInProps> = ({
  lang,
  userProfile,
  activeMember,
  onSelectMember,
  onTriageComplete,
  onEmergencyTrigger,
}) => {
  const t = getTranslation(lang);

  const [symptomText, setSymptomText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const symptomChips = [
    { id: 'uti', label: t.chipUti, prompt: lang === 'fr' ? "Brûlure lors de la miction et envie fréquente d'uriner depuis hier" : "Burning sensation when urinating and frequent urge for 2 days" },
    { id: 'cold_sore', label: t.chipColdSore, prompt: lang === 'fr' ? "Feu sauvage / bouton de fièvre naissant sur la lèvre supérieure" : "Tingling cold sore starting to form on upper lip" },
    { id: 'pink_eye', label: t.chipPinkEye, prompt: lang === 'fr' ? "Œil rouge avec écoulement jaunâtre au réveil" : "Red eye with mild yellow discharge upon waking up" },
    { id: 'renewal', label: t.chipRenewal, prompt: lang === 'fr' ? "Besoin de renouvellement d'ordonnance pour la tension artérielle" : "Prescription renewal needed for blood pressure medication" },
    { id: 'rash', label: t.chipRash, prompt: lang === 'fr' ? "Démangeaison et éruption cutanée légère sur les avant-bras" : "Mild itchy red rash on forearm after gardening" },
    { id: 'fever', label: t.chipFever, prompt: lang === 'fr' ? "Fièvre légère 38.2°C, frissons et fatigue depuis 24h" : "Low grade fever 38.2°C, chills and tiredness for 24 hours" },
    { id: 'cough', label: t.chipCough, prompt: lang === 'fr' ? "Toux sèche légère et congestion nasale sans essoufflement" : "Mild dry cough and runny nose, no shortness of breath" },
    { id: 'sore_throat', label: t.chipSoreThroat, prompt: lang === 'fr' ? "Mal de gorge en avalant sans difficulté à respirer" : "Sore throat when swallowing, no breathing issues" },
    { id: 'earache', label: t.chipEarache, prompt: lang === 'fr' ? "Douleur légère à l'oreille droite depuis hier soir" : "Dull earache in right ear since yesterday evening" },
    { id: 'sprain', label: t.chipSprain, prompt: lang === 'fr' ? "Cheville légèrement enflée après une foulure en marchant" : "Slightly swollen ankle after twisting it on curb" },
  ];

  // Emergency Red Flag check
  const RED_FLAG_KEYWORDS = [
    "chest pain", "douleur thoracique", "douleur à la poitrine",
    "stroke", "avc", "facial drooping", "visage affaissé",
    "cannot breathe", "difficulty breathing", "difficulté à respirer",
    "severe bleeding", "saignement grave", "saignement abondant",
    "loss of consciousness", "perte de connaissance",
    "anaphylaxis", "gorge qui se ferme"
  ];

  const handleChipClick = (promptText: string) => {
    setSymptomText(promptText);
  };

  const handleTriageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = symptomText.trim();
    if (!cleanInput) return;

    setErrorMsg(null);

    // 1. Client-Side Emergency Red-Flag Precheck
    const isEmergency = RED_FLAG_KEYWORDS.some(kw => cleanInput.toLowerCase().includes(kw));
    if (isEmergency) {
      onEmergencyTrigger();
      onTriageComplete(cleanInput, {
        emergency: true,
        recommended_pathway: "emergency",
        reason: lang === 'fr'
          ? "Avertissement de sécurité : Vos symptômes présentent des signes d'urgence potentiels. Rendez-vous immédiatement aux urgences ou composez le 911."
          : "Safety Alert: Your reported symptoms indicate potential emergency warning signs. Call 911 or visit the ER immediately.",
        self_care_tip: null,
        confidence: "high"
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: cleanInput,
          lang,
          postalCode: userProfile?.postalCode || 'M5V 2T6',
          ageGroup: activeMember?.relationship === 'child' ? 'child' : 'adult',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze symptoms');
      }

      const data: TriageResult = await response.json();
      onTriageComplete(cleanInput, data);
    } catch (err: any) {
      console.error("Triage error:", err);
      setErrorMsg(
        lang === 'fr'
          ? "Nous avons rencontré un problème lors de l'analyse en direct. Par précaution, nous avons préparé votre itinéraire vers une clinique sans rendez-vous locale."
          : "We encountered an issue during live analysis. Out of caution, we have prepared your routing to a local walk-in clinic."
      );

      // Graceful fallback
      onTriageComplete(cleanInput, {
        emergency: false,
        recommended_pathway: 'walk_in',
        reason: lang === 'fr'
          ? "Analyse temporairement hors ligne. Pour l'évaluation physique de vos symptômes, une clinique sans rendez-vous est l'option la plus sûre."
          : "Analysis temporarily offline. For physical assessment of your symptoms, a walk-in clinic is the safest option.",
        self_care_tip: null,
        confidence: "low"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="symptom-checkin-container" className="max-w-4xl mx-auto space-y-6">
      {/* Patient Selection & Context Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm text-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Triage Assistant (Non-Diagnostic)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t.checkInTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            {t.checkInSub}
          </p>
        </div>

        {/* Patient Selection Pill */}
        {userProfile?.householdMembers && userProfile.householdMembers.length > 0 && (
          <div id="patient-selector-card" className="bg-slate-50 p-3 rounded-xl border border-slate-200 shrink-0 w-full md:w-auto">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              {t.patientSelectLabel}
            </span>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-600" />
              <select
                id="select-symptom-patient"
                value={activeMember?.id || 'self'}
                onChange={(e) => {
                  const m = userProfile.householdMembers.find((mem) => mem.id === e.target.value);
                  if (m) onSelectMember(m);
                }}
                className="bg-transparent text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                {userProfile.householdMembers.map((m) => (
                  <option key={m.id} value={m.id} className="bg-white text-slate-800">
                    {m.name} ({m.relationship})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Main Input Form */}
      <div id="symptom-input-card" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
        <form onSubmit={handleTriageSubmit} className="space-y-5">
          <div>
            <textarea
              id="textarea-symptoms"
              rows={4}
              required
              value={symptomText}
              onChange={(e) => setSymptomText(e.target.value)}
              placeholder={t.symptomInputPlaceholder}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all leading-relaxed resize-none"
            />
          </div>

          {errorMsg && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
              {errorMsg}
            </div>
          )}

          {/* Quick Select Chips */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-2">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.quickSelectLabel}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {symptomChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  id={`chip-${chip.id}`}
                  onClick={() => handleChipClick(chip.prompt)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pharmacist-First Educational Note */}
          <div className="p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-start gap-2 text-xs text-indigo-900">
            <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <strong className="text-indigo-950">Pharmacist Prescribing in Canada:</strong> In most provinces (ON, QC, BC, AB, etc.), pharmacists can directly treat and prescribe for minor ailments (UTIs, pink eye, cold sores, rash, allergies) in 15 minutes!
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="btn-submit-triage"
            disabled={loading || !symptomText.trim()}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>{t.checkingAi}</span>
              </div>
            ) : (
              <>
                <span>{t.checkSymptomsBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
