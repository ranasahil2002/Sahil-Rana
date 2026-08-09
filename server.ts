import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header for AI Studio
let ai: GoogleGenAI | null = null;
function getAiClient() {
  if (!ai && process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// Red flag emergency keywords (Bilingual EN / FR)
const RED_FLAG_KEYWORDS = [
  "chest pain", "douleur thoracique", "douleur à la poitrine",
  "stroke", "avc", "accident vasculaire", "facial drooping", "visage affaissé",
  "slurred speech", "trouble de la parole",
  "numbness on one side", "engourdissement unilatéral",
  "severe bleeding", "saignement abondant", "saignement grave",
  "cannot breathe", "difficulty breathing", "difficulté à respirer", "étouffement",
  "sudden severe headache", "maux de tête soudains et violents",
  "loss of consciousness", "perte de connaissance", "évanouissement",
  "anaphylaxis", "anaphylaxie", "allergic reaction throat closing", "gorge qui se ferme",
  "coughing blood", "cracher du sang",
  "poisoning", "empoisonnement"
];

function checkRedFlags(text: string): boolean {
  const lower = text.toLowerCase();
  return RED_FLAG_KEYWORDS.some((kw) => lower.includes(kw));
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "CareRoute", timestamp: new Date().toISOString() });
});

// AI Triage endpoint
app.post("/api/triage", async (req, res) => {
  try {
    const { symptoms, lang, postalCode, ageGroup } = req.body;

    if (!symptoms || typeof symptoms !== "string" || !symptoms.trim()) {
      return res.status(400).json({ error: "Symptoms text is required" });
    }

    const isFrench = lang === "fr";

    // 1. Mandatory Red-Flag Pre-Check
    if (checkRedFlags(symptoms)) {
      return res.json({
        emergency: true,
        recommended_pathway: "emergency",
        reason: isFrench
          ? "Avertissement de sécurité : Vos symptômes présentent des signes d'urgence potentiels. Veuillez vous rendre aux urgences immédiatement ou composer le 911."
          : "Safety Alert: Your reported symptoms indicate potential emergency warning signs. Please call 911 or visit the nearest Emergency Room immediately.",
        self_care_tip: null,
        confidence: "high"
      });
    }

    const client = getAiClient();

    // 2. Fallback rule-based triage if API key is not configured
    if (!client) {
      console.log("Gemini API key not configured, using smart non-diagnostic rule-based fallback triage.");
      const lower = symptoms.toLowerCase();
      let pathway: "pharmacist" | "walk_in" | "virtual_md" | "self_care" = "walk_in";
      let reasonEn = "Based on your symptoms, a visit to a local walk-in clinic is appropriate for physical assessment.";
      let reasonFr = "En fonction de vos symptômes, une visite dans une clinique sans rendez-vous est recommandée pour une évaluation physique.";
      let tipEn: string | null = null;
      let tipFr: string | null = null;

      // Minor ailments for pharmacists (Canadian provincial scope)
      if (
        lower.includes("uti") || lower.includes("infection urinaire") || lower.includes("burning urine") ||
        lower.includes("cold sore") || lower.includes("feu sauvage") ||
        lower.includes("pink eye") || lower.includes("conjonctivite") ||
        lower.includes("rash") || lower.includes("éruption") || lower.includes("eczema") ||
        lower.includes("allergic rhinitis") || lower.includes("rhume des foins") || lower.includes("allerg") ||
        lower.includes("acid reflux") || lower.includes("reflux") || lower.includes("heartburn") ||
        lower.includes("bug bite") || lower.includes("piqûre")
      ) {
        pathway = "pharmacist";
        reasonEn = "A licensed Canadian pharmacist can assess and prescribe treatment for minor ailments like this directly in 15 minutes without waiting for a doctor.";
        reasonFr = "Un pharmacien canadien agréé peut évaluer et prescrire directement un traitement pour cette affection mineure en 15 minutes sans voir de médecin.";
        tipEn = "Bring your health card and current medications list to the pharmacy.";
        tipFr = "Apportez votre carte d'assurance maladie et votre liste de médicaments à la pharmacie.";
      } else if (
        lower.includes("prescription renewal") || lower.includes("renouvellement") || lower.includes("refill") ||
        lower.includes("mild cold") || lower.includes("rhume léger") || lower.includes("lab result")
      ) {
        pathway = "virtual_md";
        reasonEn = "A telehealth doctor or nurse practitioner can review your health history and issue renewals or guidance virtually today.";
        reasonFr = "Un médecin ou infirmier praticien en télétsanté peut réviser votre dossier et émettre vos renouvellements virtuellement aujourd'hui.";
        tipEn = "Have your pharmacy name and address ready during your virtual call.";
        tipFr = "Ayez le nom et l'adresse de votre pharmacie à portée de main lors de la consultation virtuelle.";
      } else if (
        lower.includes("mild sore throat") || lower.includes("mild cough") || lower.includes("rest") ||
        lower.includes("mild muscle sore") || lower.includes("courbature légère")
      ) {
        pathway = "self_care";
        reasonEn = "Your symptoms appear manageable with home rest, hydration, and over-the-counter supportive care for the next 24-48 hours.";
        reasonFr = "Vos symptômes semblent gérables à domicile avec du repos, de l'hydratation et des soins en vente libre pour les prochaines 24 à 48 heures.";
        tipEn = "Monitor your temperature and drink plenty of fluids. Consult a clinic if symptoms worsen.";
        tipFr = "Surveillez votre température et buvez beaucoup de liquides. Consultez une clinique si l'état s'aggrave.";
      }

      return res.json({
        emergency: false,
        recommended_pathway: pathway,
        reason: isFrench ? reasonFr : reasonEn,
        self_care_tip: isFrench ? tipFr : tipEn,
        confidence: "medium"
      });
    }

    // 3. Gemini API Triage Integration
    const prompt = `You are CareRoute, a non-diagnostic primary care triage routing assistant for Canadian patients lacking family doctors.
Analyze the user's symptoms and classify them into ONE of these care pathways:
- "pharmacist": Minor ailments treatable by Canadian community pharmacists (UTI, cold sores, conjunctivitis/pink eye, mild eczema/rash, seasonal allergies, acid reflux, insect bites, thrush, mild sprains).
- "virtual_md": Non-urgent conditions needing prescription renewals, minor lab consultations, or virtual consultations.
- "walk_in": Physical symptoms requiring in-person examination (fever over 38.5C, severe cough, earache, deep cuts needing assessment, abdominal discomfort, persistent joint pain).
- "self_care": Mild, self-limiting symptoms appropriate for home rest and OTC management.
- "emergency": Red-flag, severe, or life-threatening symptoms requiring immediate 911/ER attention.

CRITICAL INSTRUCTIONS:
- You are NOT a diagnostic tool. Do NOT give a medical diagnosis or specific medication dosage.
- Language of output 'reason' and 'self_care_tip': ${isFrench ? "FRENCH" : "ENGLISH"}.
- Plain language grade 6 reading level. Keep 'reason' to 1 clear concise sentence.
- OUTPUT MUST BE STRICT VALID JSON ONLY (no markdown codeblock, no preamble).

USER SYMPTOMS: "${symptoms}"
PATIENT AGE GROUP: "${ageGroup || "adult"}"
POSTAL / REGION: "${postalCode || "Canada"}"

JSON Structure required:
{
  "emergency": false,
  "recommended_pathway": "pharmacist" | "walk_in" | "virtual_md" | "self_care" | "emergency",
  "reason": "one plain-language sentence explaining the routing logic",
  "self_care_tip": "optional short advice string if self_care or pharmacist, else null",
  "confidence": "low" | "medium" | "high"
}`;

    const response = await client.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text || "";
    // Clean response text if code blocks were included
    const cleanedText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
    const resultObj = JSON.parse(cleanedText);

    return res.json({
      emergency: Boolean(resultObj.emergency),
      recommended_pathway: resultObj.recommended_pathway || "walk_in",
      reason: resultObj.reason || (isFrench ? "Consultation recommandée selon vos symptômes." : "Recommended consultation based on your symptoms."),
      self_care_tip: resultObj.self_care_tip || null,
      confidence: resultObj.confidence || "high",
    });

  } catch (error: any) {
    console.error("Error in /api/triage:", error);
    const isFrench = req.body?.lang === "fr";
    return res.status(500).json({
      error: "Failed to process triage request",
      emergency: false,
      recommended_pathway: "walk_in",
      reason: isFrench
        ? "Nous n'avons pas pu traiter cela en direct. Par précaution, nous vous recommandons de consulter une clinique sans rendez-vous locale."
        : "We couldn't process that live. Out of caution, we recommend visiting a local walk-in clinic.",
      self_care_tip: null,
      confidence: "low"
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareRoute Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
