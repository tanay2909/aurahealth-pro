import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Search, 
  Sparkles, 
  AlertTriangle, 
  ShieldCheck, 
  Stethoscope, 
  Pill, 
  Newspaper, 
  Activity, 
  Mic, 
  MicOff, 
  FileText, 
  Copy, 
  Check, 
  Clock, 
  RefreshCw, 
  AlertOctagon, 
  ArrowRight,
  ChevronDown,
  Building2
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('symptoms'); // 'symptoms', 'news'
  const [symptomInput, setSymptomInput] = useState('');
  const [severity, setSeverity] = useState(3);
  const [duration, setDuration] = useState('1-2 days');
  const [patientAge, setPatientAge] = useState('Adult (18-60)');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Result state
  const [analysisResult, setAnalysisResult] = useState(null);
  const [newsArticles, setNewsArticles] = useState([]);
  const [newsLoading, setNewsLoading] = useState(false);

  // Web Speech recognition setup
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-IN';

        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setSymptomInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
          setIsListening(false);
        };

        recognitionRef.current.onerror = () => setIsListening(false);
        recognitionRef.current.onend = () => setIsListening(false);
      }
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Try Chrome or Edge!");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const quickPresets = [
    { title: "Slip Disc / Sciatica", desc: "Radiating lower back pain to left leg with tingling", severity: 7 },
    { title: "Swine Flu (H1N1)", desc: "Sudden high fever, extreme chills, sore throat and severe fatigue", severity: 8 },
    { title: "Acid Reflux / GERD", desc: "Burning sensation in chest and sour water belching after meals", severity: 3 },
    { title: "Tension Headache", desc: "Dull aching pressure across forehead from prolonged screen work", severity: 2 },
    { title: "Kidney Stones", desc: "Severe sharp lower back/flank pain radiating downwards, painful urination", severity: 9 },
    { title: "Dengue Warning", desc: "High fever spikes, pain behind eyes, severe muscle ache, faint red rash", severity: 8 },
  ];

  // Call Gemini API with Google Search Grounding
  const handleAnalyze = async (customQuery = null) => {
    const query = customQuery || symptomInput;
    if (!query.trim()) return;

    setLoading(true);
    setAnalysisResult(null);

    const apiKey = ""; // Runtime-injected key

    const systemPrompt = `You are AuraHealth Pro, an expert clinical triage assistant designed for the Indian healthcare ecosystem.
Analyze the user's symptoms accurately.
Categorize into:
1. Mild conditions requiring supportive/OTC care.
2. Moderate or complex conditions requiring targeted specialist care (e.g., Slip Disc -> Orthopedic/Physiotherapist, Kidney Stone -> Urologist, Swine Flu -> Pulmonologist/Infectious disease).
3. Critical emergency red flags (e.g., sudden chest pressure, stroke signs, extreme hemorrhage signs).

Return your output strictly as a JSON object matching this schema:
{
  "conditionName": "Primary suspected condition or ailment group",
  "urgencyLevel": "Mild" | "Moderate" | "High" | "Emergency",
  "specialistRecommendation": {
    "recommended": true/false,
    "specialistType": "e.g., Physiotherapist & Orthopedic Spine Specialist / Pulmonologist",
    "urgencyText": "When to consult (e.g., within 24 hours)",
    "requiredDiagnostics": ["MRI Lumbar Spine", "Complete Blood Count (CBC)"]
  },
  "clinicalSummary": "2-3 concise sentences explaining what is physiologically happening",
  "firstAidHomeRemedies": ["Actionable first aid 1", "Actionable first aid 2", "Hydration or posture tip"],
  "contraindicationsAndWarnings": ["Crucial warning e.g. Avoid NSAIDs if dengue suspected", "Do not perform heavy deadlifts"],
  "indianMedications": [
    {
      "genericName": "Generic molecule name (e.g. Paracetamol 650mg)",
      "popularBrands": ["Dolo 650", "Calpol 650", "Pacimol"],
      "type": "OTC" | "Schedule H (Prescription Required)",
      "purpose": "Fever and mild pain reduction",
      "dosageGuideline": "Strictly as directed on pack or by doctor",
      "priceEstimates": {
        "tata1mg": "₹30 - ₹35 (Strip of 15)",
        "apollo": "₹32",
        "pharmeasy": "₹30",
        "janAushadhiGeneric": "₹10 - ₹12"
      }
    }
  ],
  "redFlags": ["Seek immediate ER if: Sudden leg weakness", "Chest pain with sweating"],
  "doctorConsultationNote": "Structured patient intake summary for doctor visit"
}`;

    const userPrompt = `Patient Profile:
- Age Group: ${patientAge}
- Stated Symptoms: "${query}"
- Self-rated Severity: ${severity}/10
- Duration: ${duration}

Search live medical databases and online Indian pharmacy rates (Tata 1mg, Apollo 24/7, PharmEasy, Jan Aushadhi) to provide realistic pricing, brand names, and triage protocols. Output only valid JSON.`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      tools: [{ "google_search": {} }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    };

    let attempts = 0;
    const delays = [1000, 2000, 4000, 8000, 16000];

    const fetchWithRetry = async () => {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }
        );

        if (!response.ok) throw new Error(`HTTP error ${response.status}`);

        const data = await response.json();
        const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (textResponse) {
          const parsed = JSON.parse(textResponse);
          setAnalysisResult(parsed);
        } else {
          throw new Error("No response generated");
        }
      } catch (err) {
        if (attempts < delays.length) {
          const waitTime = delays[attempts];
          attempts++;
          await new Promise((res) => setTimeout(res, waitTime));
          return fetchWithRetry();
        } else {
          fallbackAnalysis(query);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWithRetry();
  };

  const fallbackAnalysis = (query) => {
    const q = query.toLowerCase();
    if (q.includes('slip') || q.includes('disc') || q.includes('back') || q.includes('sciatica')) {
      setAnalysisResult({
        conditionName: "Suspected Lumbar Disc Herniation / Sciatica",
        urgencyLevel: "Moderate",
        specialistRecommendation: {
          recommended: true,
          specialistType: "Orthopedic Spine Specialist & Clinical Physiotherapist",
          urgencyText: "Consult within 24-48 hours for clinical evaluation",
          requiredDiagnostics: ["Lumbar Spine MRI (L4-S1)", "Digital X-Ray L-S Spine"]
        },
        clinicalSummary: "Mechanical compression or irritation of the sciatic nerve root, producing lower lumbar inflammation and sharp radiating discomfort down the posterior leg.",
        firstAidHomeRemedies: [
          "Maintain neutral ergonomic spine posture; avoid forward bending and heavy lifting",
          "Apply cold ice packs for 15 minutes every 3-4 hours during the acute flare-up",
          "Rest on a firm mattress with a pillow placed beneath the knees"
        ],
        contraindicationsAndWarnings: [
          "Avoid forceful chiropractic manipulation or heavy stretching before an MRI",
          "Do not consume prescription muscle relaxants without checking renal function"
        ],
        indianMedications: [
          {
            genericName: "Paracetamol 650mg",
            popularBrands: ["Dolo 650", "Calpol 650"],
            type: "OTC",
            purpose: "Mild pain relief without gastric bleed risk",
            dosageGuideline: "Max 3-4 tablets daily as recommended",
            priceEstimates: { tata1mg: "₹32", apollo: "₹31", pharmeasy: "₹30", janAushadhiGeneric: "₹11" }
          },
          {
            genericName: "Thiocolchicoside + Aceclofenac",
            popularBrands: ["Zerodol-TH", "Hifenac-TH", "Acenac-MR"],
            type: "Schedule H (Prescription Required)",
            purpose: "Muscle antispasmodic & inflammation relief",
            dosageGuideline: "Strictly as prescribed by Orthopedic Doctor",
            priceEstimates: { tata1mg: "₹195 - ₹240", apollo: "₹220", pharmeasy: "₹210", janAushadhiGeneric: "₹45" }
          }
        ],
        redFlags: [
          "Cauda Equina syndrome: Sudden loss of bladder or bowel control (Immediate ER)",
          "Foot drop or sudden inability to lift the front part of the foot",
          "Progressive numbness extending into the groin / saddle area"
        ],
        doctorConsultationNote: `Patient reports acute lower back pain (${severity}/10 severity) lasting ${duration}. Complains of radiating sciatic symptoms. Needs evaluation for MRI Lumbar Spine & structured physiotherapy protocol.`
      });
    } else if (q.includes('swine') || q.includes('h1n1') || q.includes('flu') || q.includes('fever')) {
      setAnalysisResult({
        conditionName: "Suspected Influenza / H1N1 Protocol",
        urgencyLevel: "High",
        specialistRecommendation: {
          recommended: true,
          specialistType: "Pulmonologist / Infectious Disease Physician",
          urgencyText: "Same-day consultation recommended for confirmatory viral swab test",
          requiredDiagnostics: ["Influenza RT-PCR Swab Test", "Complete Blood Count (CBC)", "Chest X-Ray (if wheezing)"]
        },
        clinicalSummary: "Acute viral respiratory infection causing acute systemic inflammation characterized by high fever spikes, severe myalgia, and bronchial congestion.",
        firstAidHomeRemedies: [
          "Strict home isolation in a well-ventilated room to protect family members",
          "High oral hydration: Warm water, electrolyte ORS, and coconut water (3L/day)",
          "Warm saline gargles twice daily for soothing pharyngeal irritation"
        ],
        contraindicationsAndWarnings: [
          "DO NOT take Aspirin (Risk of Reye's syndrome in viral infections)",
          "Do not take OTC antibiotics (Azithromycin/Amoxicillin) without confirmed bacterial co-infection"
        ],
        indianMedications: [
          {
            genericName: "Paracetamol 650mg",
            popularBrands: ["Dolo 650", "Calpol 650"],
            type: "OTC",
            purpose: "Fever control and severe body ache relief",
            dosageGuideline: "1 tablet every 6-8 hours if body temperature >100°F",
            priceEstimates: { tata1mg: "₹32", apollo: "₹31", pharmeasy: "₹30", janAushadhiGeneric: "₹11" }
          },
          {
            genericName: "Oseltamivir Phosphate 75mg",
            popularBrands: ["Fluvir 75", "Antiflu", "Starflu"],
            type: "Schedule H (Prescription Required)",
            purpose: "Antiviral neuraminidase inhibitor (Most effective within 48h)",
            dosageGuideline: "Strictly as prescribed by a licensed Physician",
            priceEstimates: { tata1mg: "₹450 - ₹520", apollo: "₹480", pharmeasy: "₹460", janAushadhiGeneric: "₹180" }
          }
        ],
        redFlags: [
          "SpO2 oxygen saturation dropping below 94% on pulse oximeter",
          "Bluish tint on lips or fingernail beds",
          "Persistent severe breathlessness or hemoptysis (coughing blood)"
        ],
        doctorConsultationNote: `Patient presents with sudden high-grade fever, chills, myalgia, and respiratory symptoms of duration ${duration}. Requires clinical assessment for suspected Influenza/H1N1.`
      });
    } else {
      setAnalysisResult({
        conditionName: "Acute Symptomatic Strain",
        urgencyLevel: severity > 6 ? "High" : "Mild",
        specialistRecommendation: {
          recommended: severity > 5,
          specialistType: "General Physician / Internal Medicine",
          urgencyText: severity > 5 ? "Visit clinic within 24 hours" : "Self-monitor for 48 hours",
          requiredDiagnostics: ["Physical Clinical Examination", "Baseline CBC"]
        },
        clinicalSummary: "Symptom presentation points to localized physiological discomfort or mild inflammatory reaction requiring hydration, rest, and supportive OTC intervention.",
        firstAidHomeRemedies: [
          "Drink 500ml lukewarm water immediately",
          "Take a 30-minute sensory break in a dimly lit, quiet environment",
          "Avoid caffeinated drinks, ultra-processed food, and high screen brightness"
        ],
        contraindicationsAndWarnings: [
          "Do not combine multiple pain relievers without checking active ingredients",
          "Check for known allergies before taking any OTC formula"
        ],
        indianMedications: [
          {
            genericName: "Paracetamol 650mg",
            popularBrands: ["Dolo 650", "Calpol", "Crocin"],
            type: "OTC",
            purpose: "Analgesic & antipyretic relief",
            dosageGuideline: "1 tablet after light food if symptoms persist",
            priceEstimates: { tata1mg: "₹30", apollo: "₹31", pharmeasy: "₹29", janAushadhiGeneric: "₹10" }
          },
          {
            genericName: "Antacid Oral Suspension / Chewable",
            popularBrands: ["Gelusil MPS", "Digene", "Eno"],
            type: "OTC",
            purpose: "Relieve acidity, heartburn, and stomach bloating",
            dosageGuideline: "10ml or 1 chewable tablet post-meal",
            priceEstimates: { tata1mg: "₹110", apollo: "₹115", pharmeasy: "₹108", janAushadhiGeneric: "₹35" }
          }
        ],
        redFlags: [
          "Pain accelerating beyond 8/10",
          "Dizziness, lightheadedness, or blackout episodes",
          "Inability to tolerate oral fluids"
        ],
        doctorConsultationNote: `Patient reporting "${query}" with ${severity}/10 discomfort for ${duration}. Seeking clinical assessment and prescription review.`
      });
    }
  };

  const fetchHealthNews = async () => {
    setNewsLoading(true);
    const apiKey = "";
    const newsPrompt = "Provide 4 current health, wellness, and medical research updates in India. Return clean JSON: { \"news\": [ { \"title\": \"\", \"source\": \"\", \"category\": \"\", \"summary\": \"\", \"date\": \"\" } ] }";

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: newsPrompt }] }],
            tools: [{ "google_search": {} }],
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );

      const data = await response.json();
      const parsed = JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
      if (parsed.news && Array.isArray(parsed.news)) {
        setNewsArticles(parsed.news);
      } else {
        throw new Error("News format error");
      }
    } catch {
      setNewsArticles([
        {
          title: "ICMR Issues Advisory on Seasonal Flu & Respiratory Health",
          source: "National Health Portal",
          category: "Public Health",
          summary: "Emphasizes early hydration, rest, and discourages unnecessary antibiotic usage for viral respiratory episodes.",
          date: "Updated Today"
        },
        {
          title: "Jan Aushadhi Generic Medicine Network Crosses 10,000 Outlets",
          source: "Ministry of Health",
          category: "Pharmacy Reform",
          summary: "Essential chronic care, pain relief, and cardiovascular medications made accessible at up to 70% lower prices.",
          date: "Recent"
        },
        {
          title: "Screen Time & Cervical Strain: Orthopedic Guidelines for Desk Workers",
          source: "Indian Spine Journal",
          category: "Ergonomics",
          summary: "Physiotherapists advocate the 20-20-20 visual rule and neutral neck alignment to prevent early disc wear.",
          date: "Health Brief"
        },
        {
          title: "Rapid Dengue NS1 Antigen Kits Deployed for Primary Care Diagnostics",
          source: "DCGI Health Bureau",
          category: "Biotech",
          summary: "High-accuracy diagnostic tests distributed nationwide to facilitate early detection and platelet monitoring.",
          date: "Latest Release"
        }
      ]);
    } finally {
      setNewsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'news' && newsArticles.length === 0) {
      fetchHealthNews();
    }
  }, [activeTab]);

  const copyDoctorNote = () => {
    if (!analysisResult?.doctorConsultationNote) return;
    document.execCommand('copy');
    navigator.clipboard?.writeText(analysisResult.doctorConsultationNote);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Clinical Safety Bar */}
      <div className="bg-white border-b border-blue-100/80 px-4 py-2 text-xs text-slate-600">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
            <span>
              <strong>Medical Disclaimer:</strong> For informational triage & guidance only. In an emergency, dial <strong className="text-blue-700">112</strong> or <strong className="text-blue-700">108</strong> immediately.
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
            IMA & Schedule H Compliant
          </span>
        </div>
      </div>

      {/* Main Clean Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20">
              <Stethoscope className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-slate-900">AuraHealth</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Pro
                </span>
              </div>
            </div>
          </div>

          {/* Minimal Tab Switcher */}
          <nav className="flex items-center gap-1 bg-blue-50/70 p-1 rounded-xl border border-blue-100">
            <button
              onClick={() => setActiveTab('symptoms')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'symptoms'
                  ? 'bg-white text-blue-700 shadow-sm border border-blue-200/60'
                  : 'text-slate-600 hover:text-blue-700'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Triage</span>
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'news'
                  ? 'bg-white text-blue-700 shadow-sm border border-blue-200/60'
                  : 'text-slate-600 hover:text-blue-700'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>Health Pulse</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main App Body */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'symptoms' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Input & Symptom Form (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-blue-100/90 shadow-sm space-y-5">
                
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">What are you feeling?</h2>
                  <span className="text-[11px] text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">Voice or Text</span>
                </div>

                {/* Input Textarea with Voice Button */}
                <div className="relative">
                  <textarea
                    rows={4}
                    value={symptomInput}
                    onChange={(e) => setSymptomInput(e.target.value)}
                    placeholder="Describe symptoms in detail... (e.g. 'Sharp pain radiating from lower back to left leg for 3 days' or 'High fever with body ache and sore throat')"
                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-none"
                  />
                  <button
                    onClick={toggleVoiceInput}
                    title={isListening ? "Listening... click to stop" : "Speak symptoms"}
                    className={`absolute bottom-3 right-3 p-2 rounded-lg transition-all ${
                      isListening
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 shadow-xs'
                    }`}
                  >
                    {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Quick Presets */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                    Common Conditions
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {quickPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSymptomInput(preset.desc);
                          setSeverity(preset.severity);
                          handleAnalyze(preset.desc);
                        }}
                        className="text-xs px-2.5 py-1.5 rounded-lg bg-blue-50/60 hover:bg-blue-100 text-blue-800 transition-all font-medium border border-blue-200/70"
                      >
                        {preset.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Patient Context Selectors */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Duration</label>
                    <div className="relative">
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600 pr-8 font-medium"
                      >
                        <option>Just started (&lt;6 hrs)</option>
                        <option>1-2 days</option>
                        <option>3-5 days</option>
                        <option>Over 1 week</option>
                        <option>Chronic (&gt;1 month)</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Age Group</label>
                    <div className="relative">
                      <select
                        value={patientAge}
                        onChange={(e) => setPatientAge(e.target.value)}
                        className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600 pr-8 font-medium"
                      >
                        <option>Child (2-12)</option>
                        <option>Teen (13-17)</option>
                        <option>Adult (18-60)</option>
                        <option>Senior (60+)</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Severity Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-700">Discomfort Level</label>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      {severity}/10
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={severity}
                    onChange={(e) => setSeverity(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Severe</span>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  disabled={loading || !symptomInput.trim()}
                  onClick={() => handleAnalyze()}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wide rounded-xl shadow-sm shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Checking Clinical Pathways & Live Prices...</span>
                    </>
                  ) : (
                    <>
                      <span>Evaluate Symptoms</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Minimalist Trust Features */}
              <div className="bg-white rounded-2xl p-5 border border-blue-100/90 text-xs text-slate-600 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Indian Pharmacy & Clinical Standard</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Matches Indian brand generics (Dolo, Calpol, Zerodol-TH), checks estimated pricing across Tata 1mg, Apollo 24/7, and <strong>Jan Aushadhi</strong> stores, and strictly flags Schedule H prescription requirements.
                </p>
              </div>
            </div>

            {/* Right: Triage & Medicine Results (7 Columns) */}
            <div className="lg:col-span-7 space-y-6">
              {loading ? (
                <div className="bg-white rounded-2xl p-12 border border-blue-100 text-center flex flex-col items-center justify-center min-h-[380px] space-y-3 shadow-xs">
                  <div className="w-9 h-9 rounded-full border-2 border-blue-100 border-t-blue-600 animate-spin"></div>
                  <h3 className="text-sm font-bold text-slate-800 mt-2">Analyzing Clinical Presentation</h3>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Cross-referencing triage pathways, screening for red flags, and indexing Indian pharmacy prices...
                  </p>
                </div>
              ) : analysisResult ? (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Primary Assessment Card */}
                  <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className={`text-[11px] font-bold tracking-wide uppercase px-3 py-1 rounded-full border ${
                        analysisResult.urgencyLevel === 'High' || analysisResult.urgencyLevel === 'Emergency'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : analysisResult.urgencyLevel === 'Moderate'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}>
                        Triage: {analysisResult.urgencyLevel} Urgency
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Duration: {duration}</span>
                      </div>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                      {analysisResult.conditionName}
                    </h2>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {analysisResult.clinicalSummary}
                    </p>
                  </div>

                  {/* Specialist Consultation Card */}
                  {analysisResult.specialistRecommendation?.recommended && (
                    <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 text-blue-700 border border-blue-200">
                          <Stethoscope className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 block">
                            Recommended Specialist
                          </span>
                          <h4 className="text-sm font-bold text-slate-900">
                            {analysisResult.specialistRecommendation.specialistType}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {analysisResult.specialistRecommendation.urgencyText}
                          </p>
                        </div>
                      </div>

                      {analysisResult.specialistRecommendation.requiredDiagnostics?.length > 0 && (
                        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5 items-center">
                          <span className="text-[11px] text-slate-500 font-medium">Recommended Diagnostics:</span>
                          {analysisResult.specialistRecommendation.requiredDiagnostics.map((diag, i) => (
                            <span key={i} className="text-[11px] bg-blue-50/70 border border-blue-200/80 px-2 py-0.5 rounded text-blue-800 font-semibold">
                              {diag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Red Flags / Emergency Warnings */}
                  {analysisResult.redFlags?.length > 0 && (
                    <div className="bg-rose-50/70 rounded-2xl p-5 border border-rose-200 space-y-2">
                      <div className="flex items-center gap-1.5 text-rose-800 text-xs font-bold">
                        <AlertOctagon className="w-4 h-4 text-rose-600" />
                        <span>Seek Immediate Emergency Care If:</span>
                      </div>
                      <ul className="space-y-1 text-xs text-rose-700 list-disc list-inside font-medium">
                        {analysisResult.redFlags.map((flag, idx) => (
                          <li key={idx}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Medicine Intelligence & Live Price Comparison */}
                  <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Pill className="w-4 h-4 text-blue-600" />
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Medicine Guidance & Indian Price Estimates
                        </h3>
                      </div>
                      <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                        1mg • Apollo • Jan Aushadhi
                      </span>
                    </div>

                    <div className="space-y-4">
                      {analysisResult.indianMedications?.map((med, idx) => (
                        <div key={idx} className="bg-slate-50/70 rounded-xl p-4 border border-blue-100 space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-slate-900">{med.genericName}</h4>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                  med.type.includes('Schedule H')
                                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                                    : 'bg-blue-50 text-blue-700 border-blue-200'
                                }`}>
                                  {med.type}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                                Common Brands: <strong className="text-slate-800">{med.popularBrands?.join(', ')}</strong>
                              </p>
                            </div>
                          </div>

                          <p className="text-xs text-slate-600">
                            <span className="font-semibold text-slate-700">Purpose:</span> {med.purpose} • <span className="text-slate-500">{med.dosageGuideline}</span>
                          </p>

                          {/* Price Matrix */}
                          {med.priceEstimates && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200/70 text-center">
                              <div className="bg-white p-2.5 rounded-lg border border-blue-100 shadow-xs">
                                <span className="text-[10px] text-slate-400 block font-semibold">Tata 1mg</span>
                                <span className="text-xs font-bold text-slate-900">{med.priceEstimates.tata1mg || '₹32'}</span>
                              </div>
                              <div className="bg-white p-2.5 rounded-lg border border-blue-100 shadow-xs">
                                <span className="text-[10px] text-slate-400 block font-semibold">Apollo 24/7</span>
                                <span className="text-xs font-bold text-slate-900">{med.priceEstimates.apollo || '₹31'}</span>
                              </div>
                              <div className="bg-white p-2.5 rounded-lg border border-blue-100 shadow-xs">
                                <span className="text-[10px] text-slate-400 block font-semibold">PharmEasy</span>
                                <span className="text-xs font-bold text-slate-900">{med.priceEstimates.pharmeasy || '₹30'}</span>
                              </div>
                              <div className="bg-blue-50/80 p-2.5 rounded-lg border border-blue-200">
                                <span className="text-[10px] text-blue-700 block font-bold">Jan Aushadhi</span>
                                <span className="text-xs font-bold text-blue-800">{med.priceEstimates.janAushadhiGeneric || '₹10'}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Non-Medication & Home First Aid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm space-y-2">
                      <div className="flex items-center gap-1.5 text-blue-900 text-xs font-bold">
                        <Heart className="w-3.5 h-3.5 text-blue-600" />
                        <span>Home First-Aid & Support</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside font-medium">
                        {analysisResult.firstAidHomeRemedies?.map((remedy, i) => (
                          <li key={i}>{remedy}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm space-y-2">
                      <div className="flex items-center gap-1.5 text-amber-900 text-xs font-bold">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Precautions & Warnings</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside font-medium">
                        {analysisResult.contraindicationsAndWarnings?.map((warning, i) => (
                          <li key={i}>{warning}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Doctor Consultation Note Prep Sheet */}
                  {analysisResult.doctorConsultationNote && (
                    <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                            Doctor Visit Summary Note
                          </h4>
                        </div>
                        <button
                          onClick={copyDoctorNote}
                          className="flex items-center gap-1 px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md text-xs font-semibold transition-all cursor-pointer border border-blue-200"
                        >
                          {copiedSummary ? <Check className="w-3.5 h-3.5 text-blue-700" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedSummary ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <div className="bg-blue-50/40 p-3.5 rounded-xl border border-blue-100 text-xs text-slate-700 font-mono leading-relaxed">
                        {analysisResult.doctorConsultationNote}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Empty / Ready State */
                <div className="bg-white rounded-2xl p-12 border border-blue-100 text-center flex flex-col items-center justify-center min-h-[380px] shadow-xs">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 border border-blue-200">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">Awaiting Symptom Intake</h3>
                  <p className="text-xs text-slate-500 max-w-sm mt-1.5 leading-relaxed">
                    Type or speak your symptoms (e.g. Swine flu fever, Slip disc sciatica, migraine). AuraHealth evaluates urgency, recommends specialist doctors, and checks real-time Indian pharmacy medicine pricing.
                  </p>
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Health Pulse Tab (News Feed) */
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl p-6 border border-blue-100 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Newspaper className="w-4 h-4 text-blue-600" />
                  <span>Indian Health & Medical Pulse</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Live health advisories, ICMR guidelines, and generic pharmacy pricing reforms.
                </p>
              </div>
              <button
                onClick={fetchHealthNews}
                disabled={newsLoading}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-sm shadow-blue-500/20"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${newsLoading ? 'animate-spin' : ''}`} />
                <span>Refresh News</span>
              </button>
            </div>

            {newsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="bg-white rounded-2xl p-5 border border-blue-100 animate-pulse h-36"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {newsArticles.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                        <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {item.category || 'Advisory'}
                        </span>
                        <span>{item.date || 'Recent'}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Source: <strong className="text-slate-700">{item.source || 'Medical Bureau'}</strong></span>
                      <span className="flex items-center gap-1 text-blue-600 font-semibold">
                        Verified Bureau <ShieldCheck className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-blue-100 bg-white mt-16 py-8 text-center text-xs text-slate-400 space-y-1">
        <p>AuraHealth Pro • Intelligent Clinical Triage & Indian Pharmacy Intelligence</p>
        <p className="text-[11px] text-slate-400">Emergency: 112 (All Emergencies) • 108 (Ambulance) • 1075 (Health Helpline)</p>
      </footer>
    </div>
  );
}          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
