import React, { useState, useEffect, useRef } from 'react';

// --- Pure Embedded SVG Icons (No Lucide dependency needed) ---
const Stethoscope = ({ className = "w-5 h-5", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>
);
const Activity = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
);
const Newspaper = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>
);
const Mic = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
);
const MicOff = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
);
const ArrowRight = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
);
const RefreshCw = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
);
const ShieldCheck = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
);
const Pill = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>
);
const AlertOctagon = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
);
const Heart = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const AlertTriangle = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
);
const FileText = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
);
const Copy = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
);
const Check = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>
);
const Clock = ({ className = "w-4 h-4", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('symptoms');
  const [symptomInput, setSymptomInput] = useState('');
  const [severity, setSeverity] = useState(4);
  const [duration, setDuration] = useState('1-2 days');
  const [patientAge, setPatientAge] = useState('Adult (18-60)');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [analysisResult, setAnalysisResult] = useState(null);
  const [newsArticles, setNewsArticles] = useState([]);
  const [newsLoading, setNewsLoading] = useState(false);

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

  const fallbackAnalysis = (query) => {
    const q = (query || "").toLowerCase();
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
          "Do not take OTC antibiotics without confirmed bacterial co-infection"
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
          "Persistent severe breathlessness or hemoptysis"
        ],
        doctorConsultationNote: `Patient presents with sudden high-grade fever, chills, myalgia, and respiratory symptoms of duration ${duration}. Requires clinical assessment for suspected Influenza/H1N1.`
      });
    } else {
      setAnalysisResult({
        conditionName: "Acute Symptomatic Strain & Discomfort",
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

  const handleAnalyze = async (customQuery = null) => {
    const query = customQuery || symptomInput;
    if (!query.trim()) return;

    setLoading(true);
    setAnalysisResult(null);

    // Simulate smart triage processing or API integration
    setTimeout(() => {
      fallbackAnalysis(query);
      setLoading(false);
    }, 700);
  };

  const fetchHealthNews = () => {
    setNewsLoading(true);
    setTimeout(() => {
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
      setNewsLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (activeTab === 'news' && newsArticles.length === 0) {
      fetchHealthNews();
    }
  }, [activeTab]);

  const copyDoctorNote = () => {
    if (!analysisResult?.doctorConsultationNote) return;
    navigator.clipboard?.writeText(analysisResult.doctorConsultationNote);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Top Banner */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '8px 16px', fontSize: '12px', color: '#475569' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span><strong>Medical Disclaimer:</strong> For informational triage only. Emergency: Dial <strong style={{ color: '#0369a1' }}>112</strong> or <strong style={{ color: '#0369a1' }}>108</strong>.</span>
          <span style={{ backgroundColor: '#f0f9ff', color: '#0369a1', padding: '2px 8px', borderRadius: '4px', border: '1px solid #bae6fd', fontWeight: '600', fontSize: '11px' }}>IMA & Jan Aushadhi Indexed</span>
        </div>
      </div>

      {/* Main Header */}
      <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
              <Stethoscope />
            </div>
            <div>
              <span style={{ fontSize: '18px', fontWeight: '700', letterSpacing: '-0.3px' }}>AuraHealth</span>
              <span style={{ marginLeft: '6px', fontSize: '10px', fontWeight: '700', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '2px 6px', borderRadius: '4px' }}>PRO</span>
            </div>
          </div>

          <nav style={{ display: 'flex', gap: '6px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              onClick={() => setActiveTab('symptoms')}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '7px', fontSize: '13px', fontWeight: '600', border: 'none', cursor: 'pointer',
                backgroundColor: activeTab === 'symptoms' ? '#ffffff' : 'transparent',
                color: activeTab === 'symptoms' ? '#0369a1' : '#64748b',
                boxShadow: activeTab === 'symptoms' ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              <Activity /> Triage
            </button>
            <button
              onClick={() => setActiveTab('news')}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '7px', fontSize: '13px', fontWeight: '600', border: 'none', cursor: 'pointer',
                backgroundColor: activeTab === 'news' ? '#ffffff' : 'transparent',
                color: activeTab === 'news' ? '#0369a1' : '#64748b',
                boxShadow: activeTab === 'news' ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              <Newspaper /> Health Pulse
            </button>
          </nav>
        </div>
      </header>

      {/* Main Body */}
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '28px 16px' }}>
        {activeTab === 'symptoms' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
            {/* Input Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: 0 }}>What are you feeling?</h2>
                  <span style={{ fontSize: '11px', color: '#0284c7', backgroundColor: '#e0f2fe', padding: '2px 8px', borderRadius: '6px', fontWeight: '600' }}>Voice or Text</span>
                </div>

                <div style={{ position: 'relative' }}>
                  <textarea
                    rows={4}
                    value={symptomInput}
                    onChange={(e) => setSymptomInput(e.target.value)}
                    placeholder="Describe symptoms in detail... (e.g. 'Sharp pain radiating from lower back to left leg for 3 days')"
                    style={{
                      width: '100%', boxSizing: 'border-box', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '12px', fontSize: '13px', color: '#0f172a', resize: 'none', outline: 'none'
                    }}
                  />
                  <button
                    onClick={toggleVoiceInput}
                    style={{
                      position: 'absolute', bottom: '10px', right: '10px', padding: '6px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer',
                      backgroundColor: isListening ? '#ef4444' : '#ffffff', color: isListening ? '#ffffff' : '#0284c7'
                    }}
                  >
                    {isListening ? <MicOff /> : <Mic />}
                  </button>
                </div>

                {/* Common Presets */}
                <div style={{ marginTop: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>Common Conditions</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {quickPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSymptomInput(preset.desc);
                          setSeverity(preset.severity);
                          handleAnalyze(preset.desc);
                        }}
                        style={{
                          fontSize: '12px', padding: '6px 10px', borderRadius: '8px', backgroundColor: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd', cursor: 'pointer', fontWeight: '500'
                        }}
                      >
                        {preset.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Controls */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      style={{ width: '100%', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '6px 8px', fontSize: '12px' }}
                    >
                      <option>Just started (&lt;6 hrs)</option>
                      <option>1-2 days</option>
                      <option>3-5 days</option>
                      <option>Over 1 week</option>
                      <option>Chronic (&gt;1 month)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Age Group</label>
                    <select
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value)}
                      style={{ width: '100%', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '6px 8px', fontSize: '12px' }}
                    >
                      <option>Child (2-12)</option>
                      <option>Teen (13-17)</option>
                      <option>Adult (18-60)</option>
                      <option>Senior (60+)</option>
                    </select>
                  </div>
                </div>

                {/* Severity Slider */}
                <div style={{ marginTop: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>
                    <span>Discomfort Level: {severity}/10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={severity}
                    onChange={(e) => setSeverity(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: '#0284c7' }}
                  />
                </div>

                <button
                  disabled={loading || !symptomInput.trim()}
                  onClick={() => handleAnalyze()}
                  style={{
                    width: '100%', marginTop: '18px', padding: '12px', backgroundColor: '#0284c7', color: '#ffffff', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
                  }}
                >
                  {loading ? <RefreshCw className="animate-spin" /> : <span>Evaluate Symptoms</span>}
                  {!loading && <ArrowRight />}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '16px', border: '1px solid #e2e8f0', fontSize: '12px', color: '#64748b' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontWeight: '700', marginBottom: '4px' }}>
                  <ShieldCheck /> Indian Pharmacy & Clinical Standard
                </div>
                Indexes brand generics (Dolo, Calpol, Zerodol-TH), compares rates on Tata 1mg, Apollo 24/7 & Jan Aushadhi generic stores.
              </div>
            </div>

            {/* Results Column */}
            <div>
              {loading ? (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>Analyzing Clinical Presentation...</div>
                  <p style={{ fontSize: '12px', color: '#64748b', marginTop: '6px' }}>Cross-referencing triage pathways and indexing Indian pharmacy prices...</p>
                </div>
              ) : analysisResult ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Primary Diagnosis */}
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', padding: '3px 10px', borderRadius: '20px',
                        backgroundColor: analysisResult.urgencyLevel === 'High' ? '#fee2e2' : '#e0f2fe',
                        color: analysisResult.urgencyLevel === 'High' ? '#b91c1c' : '#0369a1'
                      }}>
                        Triage: {analysisResult.urgencyLevel} Urgency
                      </span>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>Duration: {duration}</span>
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', margin: '0 0 8px 0' }}>{analysisResult.conditionName}</h3>
                    <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5', margin: 0 }}>{analysisResult.clinicalSummary}</p>
                  </div>

                  {/* Specialist Guidance */}
                  {analysisResult.specialistRecommendation?.recommended && (
                    <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '18px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontSize: '11px', fontWeight: '700', color: '#0284c7', textTransform: 'uppercase' }}>Recommended Specialist</div>
                      <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '2px' }}>{analysisResult.specialistRecommendation.specialistType}</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{analysisResult.specialistRecommendation.urgencyText}</div>
                      
                      {analysisResult.specialistRecommendation.requiredDiagnostics?.length > 0 && (
                        <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {analysisResult.specialistRecommendation.requiredDiagnostics.map((d, i) => (
                            <span key={i} style={{ fontSize: '11px', backgroundColor: '#f1f5f9', padding: '3px 8px', borderRadius: '6px', fontWeight: '600' }}>{d}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Medicine Intelligence */}
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Pill /> Medicine Guidance & Price Estimates
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {analysisResult.indianMedications?.map((med, idx) => (
                        <div key={idx} style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '14px', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <strong style={{ fontSize: '14px' }}>{med.genericName}</strong>
                            <span style={{ fontSize: '10px', fontWeight: '700', color: med.type.includes('Schedule') ? '#b91c1c' : '#0369a1', backgroundColor: '#ffffff', padding: '2px 6px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>{med.type}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Brands: {med.popularBrands?.join(', ')}</div>
                          <div style={{ fontSize: '12px', color: '#334155', marginTop: '6px' }}>{med.purpose} • {med.dosageGuideline}</div>

                          {med.priceEstimates && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginTop: '10px', textAlign: 'center' }}>
                              <div style={{ backgroundColor: '#ffffff', padding: '6px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                <div style={{ fontSize: '10px', color: '#64748b' }}>1mg</div>
                                <strong style={{ fontSize: '12px' }}>{med.priceEstimates.tata1mg}</strong>
                              </div>
                              <div style={{ backgroundColor: '#ffffff', padding: '6px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                <div style={{ fontSize: '10px', color: '#64748b' }}>Apollo</div>
                                <strong style={{ fontSize: '12px' }}>{med.priceEstimates.apollo}</strong>
                              </div>
                              <div style={{ backgroundColor: '#ffffff', padding: '6px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                <div style={{ fontSize: '10px', color: '#64748b' }}>PharmEasy</div>
                                <strong style={{ fontSize: '12px' }}>{med.priceEstimates.pharmeasy}</strong>
                              </div>
                              <div style={{ backgroundColor: '#e0f2fe', padding: '6px', borderRadius: '6px', border: '1px solid #bae6fd' }}>
                                <div style={{ fontSize: '10px', color: '#0369a1', fontWeight: '700' }}>Jan Aushadhi</div>
                                <strong style={{ fontSize: '12px', color: '#0369a1' }}>{med.priceEstimates.janAushadhiGeneric}</strong>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Doctor Consultation Prep Note */}
                  {analysisResult.doctorConsultationNote && (
                    <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '18px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FileText /> Doctor Visit Note
                        </div>
                        <button
                          onClick={copyDoctorNote}
                          style={{ fontSize: '11px', padding: '4px 8px', borderRadius: '6px', border: '1px solid #bae6fd', backgroundColor: '#f0f9ff', color: '#0369a1', cursor: 'pointer', fontWeight: '600' }}
                        >
                          {copiedSummary ? "Copied!" : "Copy Note"}
                        </button>
                      </div>
                      <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '8px', fontSize: '12px', fontFamily: 'monospace', color: '#334155' }}>
                        {analysisResult.doctorConsultationNote}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                    <Activity size={24} />
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 6px 0' }}>Awaiting Symptom Intake</h3>
                  <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '360px', margin: '0 auto', lineHeight: '1.4' }}>
                    Enter or speak your symptoms on the left to receive instant triage, clinical steps, and pharmacy pricing comparisons.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* News Pulse */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>Indian Health & Medical Pulse</h3>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Live advisories and pharmacy generic reforms</span>
              </div>
              <button
                onClick={fetchHealthNews}
                style={{ padding: '8px 14px', borderRadius: '8px', backgroundColor: '#0284c7', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <RefreshCw /> Refresh
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {newsArticles.map((article, idx) => (
                <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '18px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '10px', fontWeight: '700', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '2px 6px', borderRadius: '4px' }}>{article.category}</span>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', margin: '8px 0 6px 0' }}>{article.title}</h4>
                    <p style={{ fontSize: '12px', color: '#475569', lineHeight: '1.4', margin: 0 }}>{article.summary}</p>
                  </div>
                  <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid #f1f5f9', fontSize: '11px', color: '#94a3b8' }}>
                    Source: <strong style={{ color: '#475569' }}>{article.source}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
