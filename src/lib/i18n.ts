import { Language } from '../types';

export const translations = {
  en: {
    appName: "CareRoute",
    appTagline: "AI-Powered Canadian Primary Care Routing",
    disclaimerBar: "CareRoute provides guidance & routing, not medical diagnosis. In a life-threatening emergency, call 911 immediately.",
    
    // Nav
    navCheckIn: "Symptom Check-In",
    navWaitTimes: "Wait Times & Map",
    navHistory: "Care History",
    navSettings: "Settings",

    // Onboarding
    onboardingTitle: "Welcome to CareRoute",
    onboardingSub: "Connecting Canadians without a family doctor to the fastest appropriate care option.",
    postalCodeLabel: "Postal Code or City",
    postalCodePlaceholder: "e.g. M5V 2T6, Toronto, ON",
    hasDoctorQuestion: "Do you currently have a regular family doctor or nurse practitioner?",
    yesHaveDoc: "Yes, I have a family doctor",
    noNoDoc: "No, I am waiting or don't have one",
    preferredLang: "Preferred Language",
    getStartedBtn: "Get Started",

    // Symptom Check-In
    checkInTitle: "What's going on today?",
    checkInSub: "Describe your symptoms or choose a common reason below. Our non-diagnostic AI will match you to the fastest appropriate care option.",
    patientSelectLabel: "Who is this check-in for?",
    symptomInputPlaceholder: "Describe what you're feeling (e.g. 'Burning when urinating for 2 days', 'Mild fever and sore throat', 'Need prescription renewal for blood pressure')...",
    quickSelectLabel: "Quick Symptom Select:",
    checkSymptomsBtn: "Find Fastest Care Option",
    checkingAi: "Evaluating safety & analyzing care options...",

    // Chips
    chipFever: "Fever / Temperature",
    chipCough: "Cough & Cold",
    chipUti: "UTI Symptoms (Urinary)",
    chipRash: "Minor Rash / Eczema",
    chipSoreThroat: "Sore Throat",
    chipPinkEye: "Pink Eye / Eye irritation",
    chipColdSore: "Cold Sore",
    chipRenewal: "Prescription Renewal",
    chipEarache: "Ear Pain",
    chipSprain: "Mild Sprain / Muscle Ache",

    // Safety / Emergency
    emergencyTitle: "🚨 EMERGENCY ALERT: Seek Immediate Emergency Care",
    emergencyWarning: "Your symptoms indicate potential high-risk emergency warning signs. Do not wait for a clinic or virtual appointment.",
    call911Action: "Call 911 Immediately",
    findErBtn: "Find Nearest Emergency Room (ER)",

    // Triage Result
    triageResultTitle: "Recommended Care Pathway",
    officialDisclaimer: "Disclaimer: This is routing guidance, not a medical diagnosis. If your symptoms worsen or you experience severe pain, seek emergency medical care immediately.",
    pathwayPharmacist: "Community Pharmacist",
    pathwayPharmacistSub: "15-Minute Direct Treatment (No Doctor Visit Required)",
    pathwayWalkIn: "Walk-in Clinic",
    pathwayWalkInSub: "In-Person Physical Assessment Required",
    pathwayVirtualMd: "Virtual MD / Telehealth",
    pathwayVirtualMdSub: "Same-Day Online Consultation & Renewals",
    pathwaySelfCare: "Self-Care & Home Monitoring",
    pathwaySelfCareSub: "Manageable at Home with OTC Supportive Care",
    pathwayEmergency: "Emergency Room (ER) / 911",
    pathwayEmergencySub: "Immediate Medical Emergency Care",

    whyThisPathway: "Why this pathway?",
    selfCareAdvice: "Home Care Advice:",
    confidenceLabel: "AI Routing Confidence:",

    nearbyOptionsTitle: "Fastest Nearby Options for You",
    checkInHereBtn: "I checked in here",
    reportedWaitLabel: "Live crowdsourced wait time:",
    distanceLabel: "away",
    directionsBtn: "Directions",
    callBtn: "Call Clinic",

    // Wait Time List & Map
    waitTimesTitle: "Live Wait Times & Care Finder",
    filterAll: "All Options",
    filterFastest: "Fastest (<20m)",
    filterPharmacist: "Pharmacist Treatment",
    filterOpenNow: "Open Now",
    filterVirtual: "Virtual Only",
    sortBy: "Sort by:",
    sortWaitTime: "Shortest Wait",
    sortDistance: "Closest",
    reportWaitBtn: "Report Live Wait Time",
    crowdsourcedMoatBanner: "CareRoute Wait Moat: Help fellow Canadians by reporting real check-in wait times like Waze!",

    // Report Wait Modal
    reportWaitTitle: "Report Clinic Wait Time",
    howLongWait: "How long did you wait before seeing a practitioner?",
    crowdLevelLabel: "Crowd Status:",
    crowdLight: "Light / Empty",
    crowdModerate: "Moderate Wait",
    crowdPacked: "Very Busy",
    submitReportBtn: "Submit Crowdsourced Update",

    // Care History
    historyTitle: "My Care Routing History",
    historySub: "Timeline of past symptom check-ins and care routing.",
    noHistoryYet: "No care check-ins recorded yet.",
    historyDate: "Date & Time:",
    historyPatient: "Patient:",
    historySymptoms: "Symptoms:",
    historyRoutedTo: "Routed To:",

    // Settings
    settingsTitle: "Account & Preferences",
    householdTitle: "Household Members",
    addMemberBtn: "Add Family Member",
    memberNamePlaceholder: "Member Name (e.g. Emma)",
    relationshipLabel: "Relationship",
    ageLabel: "Age",
    notificationsTitle: "Notification Preferences",
    waitAlertsToggle: "Alert me when local walk-in wait drops below 30 mins",
    renewalRemindersToggle: "Prescription renewal reminders",
    privacyTitle: "Health Data Privacy & Compliance (PIPEDA / PHIPA)",
    privacyText: "CareRoute stores profile data locally in personal window.storage. Your health check-ins are encrypted in transit and not sold or exposed to third parties.",
    clearDataBtn: "Clear My Local Data",

    // B2B Enterprise Wedge
    b2bBannerTitle: "CareRoute for Employers & Health Insurers",
    b2bBannerText: "Reduce ER over-utilization and employee absenteeism. Offer CareRoute as an employer-sponsored health benefit.",
    b2bLearnMore: "Explore Enterprise Plan",
  },
  fr: {
    appName: "CareRoute",
    appTagline: "Aiguillage intelligent vers les soins de santé primaires au Canada",
    disclaimerBar: "CareRoute fournit des conseils d'orientation et non un diagnostic médical. En cas d'urgence vitale, composez immédiatement le 911.",

    // Nav
    navCheckIn: "Évaluation des symptômes",
    navWaitTimes: "Temps d'attente & Carte",
    navHistory: "Historique des soins",
    navSettings: "Paramètres",

    // Onboarding
    onboardingTitle: "Bienvenue sur CareRoute",
    onboardingSub: "Connecter les Canadiens sans médecin de famille aux options de soins les plus rapides et appropriées.",
    postalCodeLabel: "Code postal ou Ville",
    postalCodePlaceholder: "ex. H2X 1Y6, Montréal, QC",
    hasDoctorQuestion: "Avez-vous actuellement un médecin de famille ou infirmier praticien régulier?",
    yesHaveDoc: "Oui, j'ai un médecin de famille",
    noNoDoc: "Non, je suis en attente ou n'en ai pas",
    preferredLang: "Langue préférée",
    getStartedBtn: "Commencer",

    // Symptom Check-In
    checkInTitle: "Qu'est-ce qui ne va pas aujourd'hui?",
    checkInSub: "Décrivez vos symptômes ou choisissez un motif courant ci-dessous. Notre IA non diagnostique vous orientera vers l'option la plus rapide.",
    patientSelectLabel: "Pour qui est cette consultation?",
    symptomInputPlaceholder: "Décrivez ce que vous ressentez (ex: 'Sensation de brûlure en urinant depuis 2 jours', 'Fièvre légère et mal de gorge', 'Besoin de renouveler mon ordonnance')...",
    quickSelectLabel: "Sélection rapide de symptômes :",
    checkSymptomsBtn: "Trouver l'option de soins la plus rapide",
    checkingAi: "Évaluation de la sécurité et analyse des options...",

    // Chips
    chipFever: "Fièvre / Température",
    chipCough: "Toux & Rhume",
    chipUti: "Symptômes d'infection urinaire",
    chipRash: "Éruption cutanée / Eczéma",
    chipSoreThroat: "Mal de gorge",
    chipPinkEye: "Conjonctivite / Irritation oculaire",
    chipColdSore: "Feu sauvage / Bouton de fièvre",
    chipRenewal: "Renouvellement d'ordonnance",
    chipEarache: "Mal d'oreille",
    chipSprain: "Foulure légère / Douleur musculaire",

    // Safety / Emergency
    emergencyTitle: "🚨 ALERTE D'URGENCE : Consultez immédiatement les urgences",
    emergencyWarning: "Vos symptômes indiquent des signes d'alerte d'urgence potentiellement graves. N'attendez pas de rendez-vous en clinique ou virtuel.",
    call911Action: "Composer le 911 immédiatement",
    findErBtn: "Trouver la salle d'urgence (ÉRR) la plus proche",

    // Triage Result
    triageResultTitle: "Voie de soins recommandée",
    officialDisclaimer: "Avertissement : Il s'agit d'un conseil d'orientation et non d'un diagnostic médical. Si vos symptômes s'agglutinent ou s'aggravent, consultez immédiatement les urgences.",
    pathwayPharmacist: "Pharmacien communautaire",
    pathwayPharmacistSub: "Prise en charge directe en 15 minutes (sans ordonnance de médecin)",
    pathwayWalkIn: "Clinique sans rendez-vous",
    pathwayWalkInSub: "Évaluation physique en personne requise",
    pathwayVirtualMd: "Médecin virtuel / Télétsanté",
    pathwayVirtualMdSub: "Consultation en ligne le jour même et renouvellements",
    pathwaySelfCare: "Soins à domicile & Auto-surveillance",
    pathwaySelfCareSub: "Gérable à la maison avec des soins en vente libre",
    pathwayEmergency: "Salle d'urgence (URG) / 911",
    pathwayEmergencySub: "Soins médicaux d'urgence immédiats",

    whyThisPathway: "Pourquoi cette option?",
    selfCareAdvice: "Conseil de soins à domicile :",
    confidenceLabel: "Confiance de l'aiguillage IA :",

    nearbyOptionsTitle: "Options les plus rapides à proximité",
    checkInHereBtn: "Je me suis enregistré ici",
    reportedWaitLabel: "Temps d'attente participatif :",
    distanceLabel: "de distance",
    directionsBtn: "Itinéraire",
    callBtn: "Appeler la clinique",

    // Wait Time List & Map
    waitTimesTitle: "Temps d'attente en direct & Recherche",
    filterAll: "Toutes les options",
    filterFastest: "Plus rapides (<20m)",
    filterPharmacist: "Soins en pharmacie",
    filterOpenNow: "Ouvert actuellement",
    filterVirtual: "Virtuel uniquement",
    sortBy: "Trier par :",
    sortWaitTime: "Attente la plus courte",
    sortDistance: "Plus proche",
    reportWaitBtn: "Signaler un temps d'attente",
    crowdsourcedMoatBanner: "Réseau participatif CareRoute : Aidez les autres Canadiens en signalant les temps d'attente réels comme sur Waze!",

    // Report Wait Modal
    reportWaitTitle: "Signaler le temps d'attente en clinique",
    howLongWait: "Combien de temps avez-vous attendu avant de voir un professionnel?",
    crowdLevelLabel: "Affluence :",
    crowdLight: "Fluide / Peu de monde",
    crowdModerate: "Attente modérée",
    crowdPacked: "Très occupé",
    submitReportBtn: "Soumettre la mise à jour",

    // Care History
    historyTitle: "Mon historique d'aiguillage",
    historySub: "Chronologie des évaluations de symptômes et orientations.",
    noHistoryYet: "Aucune évaluation enregistrée pour le moment.",
    historyDate: "Date & Heure :",
    historyPatient: "Patient :",
    historySymptoms: "Symptômes :",
    historyRoutedTo: "Orienté vers :",

    // Settings
    settingsTitle: "Compte & Préférences",
    householdTitle: "Membres du foyer",
    addMemberBtn: "Ajouter un membre du foyer",
    memberNamePlaceholder: "Nom du membre (ex. Émma)",
    relationshipLabel: "Lien de parenté",
    ageLabel: "Âge",
    notificationsTitle: "Préférences de notification",
    waitAlertsToggle: "M'alerter lorsque l'attente en clinique descend sous 30 mins",
    renewalRemindersToggle: "Rappels de renouvellement d'ordonnance",
    privacyTitle: "Confidentialité des données de santé (PIPEDA / LPRPS)",
    privacyText: "CareRoute stocke les données de profil localement dans window.storage. Vos évaluations ne sont pas vendues ni divulguées à des tiers.",
    clearDataBtn: "Effacer mes données locales",

    // B2B Enterprise Wedge
    b2bBannerTitle: "CareRoute pour employeurs & assureurs",
    b2bBannerText: "Réduisez le surencombrement des urgences et l'absentéisme des employés. Offrez CareRoute comme avantage social d'entreprise.",
    b2bLearnMore: "Découvrir le plan Entreprise",
  }
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en;
}
