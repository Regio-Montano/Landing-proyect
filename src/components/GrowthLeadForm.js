import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import {copy} from '../i18n/copy';
import {phoneLocalization} from '../i18n/phone';
import {growthCopy} from '../i18n/growthCopy';
import {readAttribution} from '../i18n/attribution.mjs';

import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const API_BASE = "https://lead-verification.sy447014.workers.dev";

// This isolated preview never sends personal data, SMS or conversions.
const PREVIEW_ONLY = true;
const ModernLeadForm = ({lang="en",detectedCountry="",previewVariant="a"}) => {

  const [entryQuery] = useState(() => window.location.search);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [country, setCountry] = useState('us');

  const [step, setStep] = useState("form");
  const [session] = useState(()=>{
    try {
      const id=sessionStorage.getItem("mc-registration")||crypto.randomUUID();
      sessionStorage.setItem("mc-registration",id);
      return id;
    } catch { return crypto.randomUUID(); }
  });
  const [consent,setConsent]=useState(false);
  const [ads,setAds]=useState(false);
  const [otp, setOtp] = useState("");

  const {ui,quiz}=copy(lang);
  useEffect(()=>{if(detectedCountry) setCountry(detectedCountry.toLowerCase());},[detectedCountry]);

  const formatPhone = () => {
    return `+${formData.phone}`;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consent || status==="loading") return;
    if (!/^\+[1-9]\d{7,14}$/.test(formatPhone())) {
      setMessage("invalid");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    if (PREVIEW_ONLY) {
      setStep("otp");
      setMessage("enterCode");
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formatPhone(), consent, language:lang })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error("sendError");
      }

      setStep("otp");
      setMessage("enterCode");
      setStatus("success");

    } catch (err) {
      setStatus("error");
      setMessage("sendError");
    }
  };

  const verifyOTP = async () => {
    if (PREVIEW_ONLY) {
      if (otp !== "000000") {
        setStatus("error");
        setMessage("invalidCode");
        return;
      }
      setStatus("success");
      setMessage("success");
      window.dispatchEvent(new CustomEvent("mc:preview-experiment", {
        detail: {event: "registration_complete", variant: previewVariant}
      }));
      return;
    }
    setStatus("loading");
    setMessage("");

    try {
      // 1. Verificar OTP
      const res = await fetch(`${API_BASE}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formatPhone(),
          code: otp, session, consent, ads, name:formData.name,email:formData.email,
          country:detectedCountry ? detectedCountry.toLowerCase() : undefined,
          detected_country:detectedCountry, declared_country:country.toUpperCase(),
          language:lang,
          ...readAttribution(entryQuery, ads)
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.id || !data.receipt) {
        throw new Error(data.error==="unverified" ? "invalidCode" : "saveError");
      }
      setStatus("success");
      setMessage("success");
      if (ads) {
        window.dispatchEvent(new Event("mc:ads"));
        try { window.fbq?.("track","Lead",{}, {eventID:data.id}); } catch {}
        try { window.ttq?.track?.("SubmitForm",{}, {event_id:data.id}); } catch {}
      }

    } catch (err) {
      setStatus("error");
      setMessage(["invalidCode","saveError"].includes(err.message) ? err.message : "retry");
    }
  };

  // ── UI-only state: quiz previo al formulario ──────────
  const [quizStep, setQuizStep] = useState(0);
  const [blocked, setBlocked] = useState(null); // mensaje de bloqueo o null

  const QUESTIONS=[
    {q:quiz.q1,opts:[{label:quiz.a11},{label:quiz.a12},{label:quiz.a13}]},
    {q:quiz.q2,opts:[{label:quiz.a21},{label:quiz.a22}]},
    {q:quiz.q3,opts:[{label:quiz.a31},{label:quiz.a32,block:'blocked'}]},
    {q:quiz.q4,opts:[{label:quiz.a41},{label:quiz.a42,block:'blocked'}]}
  ];

  // ── Estilos reutilizables ─────────────────────────────
  const cardStyle = {
    backgroundColor: '#000000',
    color: '#ffffff',
    border: '1px solid #0066FF',
    borderRadius: '20px',
    padding: '32px',
    maxWidth: '448px',
    margin: '0 auto',
    boxShadow: '0 0 30px rgba(0,102,255,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    backgroundColor: '#111111',
    color: '#ffffff',
    border: '1px solid #0066FF',
    borderRadius: '10px',
    outline: 'none',
    fontSize: '0.95rem',
  };

  const btnStyle = {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #0066FF 0%, #3399FF 50%, #D4AF37 100%)',
    color: '#ffffff',
    fontWeight: 700,
    fontSize: '1rem',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    letterSpacing: '0.02em',
    boxShadow: '0 0 20px rgba(0,102,255,0.35)',
    transition: 'opacity 0.2s, transform 0.2s',
  };

  const hoverIn  = e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; };
  const hoverOut = e => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = 'translateY(0)'; };

  // ── 1. PANTALLA FINAL (registro completado) ───────────
  if (status === 'success' && message === "success") {
    return (
      <motion.div
        style={cardStyle}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', margin: '0 auto 24px',
            background: 'linear-gradient(135deg, #0066FF, #D4AF37)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
            boxShadow: '0 0 30px rgba(0,102,255,0.4)',
          }}>
            ✓
          </div>
          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #0066FF, #D4AF37, transparent)', marginBottom: 24 }} />
          <p style={{ color: '#ffffff', fontSize: '1rem', lineHeight: 1.75, fontWeight: 500 }}>
            {ui[message]}
          </p>
        </div>
      </motion.div>
    );
  }

  // ── 2. FLUJO BLOQUEADO ────────────────────────────────
  if (blocked) {
    return (
      <motion.div
        style={cardStyle}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', margin: '0 auto 20px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.6rem',
          }}>
            🔒
          </div>
          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #0066FF, transparent)', marginBottom: 20 }} />
          <p role="status" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: 1.75 }}>
            {quiz[blocked]}
          </p>
          <button type="button" className="growth-back" onClick={()=>setBlocked(null)}>{growthCopy(lang).back}</button>
        </div>
      </motion.div>
    );
  }

  // ── 3. PREGUNTAS DE CALIFICACIÓN ──────────────────────
  if (quizStep < QUESTIONS.length) {
    const { q, opts } = QUESTIONS[quizStep];
    return (
      <motion.div
        key={quizStep}
        style={cardStyle}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Barra de progreso */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          {QUESTIONS.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 99,
              background: i <= quizStep ? 'linear-gradient(90deg, #0066FF, #D4AF37)' : 'rgba(255,255,255,0.1)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {ui.question} {new Intl.NumberFormat(lang).format(quizStep + 1)} / {new Intl.NumberFormat(lang).format(QUESTIONS.length)}
        </p>

        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: 20, lineHeight: 1.5 }}>
          {q}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {opts.map(opt => (
            <button
              key={opt.label}
              onClick={() => {
                if (opt.block) {
                  setBlocked(opt.block);
                } else {
                  setQuizStep(quizStep + 1);
                }
              }}
              style={{
                padding: '12px 16px',
                backgroundColor: '#111111',
                color: '#ffffff',
                border: '1px solid #0066FF',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                textAlign: 'start',
                lineHeight: 1.4,
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,102,255,0.15)'; e.currentTarget.style.borderColor = '#D4AF37'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#111111'; e.currentTarget.style.borderColor = '#0066FF'; }}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {quizStep > 0 && <button type="button" className="growth-back" onClick={()=>setQuizStep(quizStep-1)}>{growthCopy(lang).back}</button>}
      </motion.div>
    );
  }

  // ── 3. FORMULARIO DE REGISTRO ─────────────────────────
  return (
    <motion.div
      style={cardStyle}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 style={{ fontSize: '1.4rem', fontWeight: 800, textAlign: 'center', marginBottom: '24px', color: '#ffffff', letterSpacing: '-0.01em' }}>
        {ui.register} 🚀
      </h2>

      {message && (
        <div role={status==='error'?'alert':'status'} style={{ textAlign: 'center', marginBottom: '16px', fontWeight: 600, fontSize: '0.9rem', color: status==='error'?'#fca5a5':'#c5d0df' }}>
          {ui[message]}
        </div>
      )}

      {step === "form" ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <label className="growth-field-label" htmlFor="mc-name">{ui.name}</label>
          <input
            id="mc-name" autoComplete="name"
            type="text"
            name="name"
            placeholder={ui.name}
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label className="growth-field-label" htmlFor="mc-email">{ui.email}</label>
          <input
            id="mc-email" autoComplete="email"
            type="email"
            name="email"
            placeholder={ui.email}
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label className="growth-field-label" htmlFor="mc-phone">{ui.phone}</label>
          <PhoneInput
            country={country}
            localization={phoneLocalization(lang)}
            searchPlaceholder={ui.search}
            placeholder={ui.phone}
            inputProps={{id:"mc-phone",autoComplete:"tel","aria-label":ui.phone}}
            enableSearch={true}
            value={formData.phone}
            onChange={(value, detail) => {setFormData(prev=>({...prev,phone:value})); if(detail?.countryCode) setCountry(detail.countryCode);}}
            inputStyle={{
              width: '100%', height: '48px',
              backgroundColor: '#111111', color: '#ffffff',
              border: '1px solid #0066FF', borderRadius: '10px',
              paddingLeft: '52px', fontSize: '0.95rem',
            }}
            buttonStyle={{
              backgroundColor: '#111111',
              border: '1px solid #0066FF', borderRight: 'none',
              borderRadius: '10px 0 0 10px',
            }}
            containerStyle={{ width: '100%' }}
            dropdownStyle={{ backgroundColor: '#111111', color: '#ffffff', border: '1px solid #0066FF' }}
          />

          <div style={{display:'flex',flexDirection:'column',gap:'4px',fontSize:'12px',lineHeight:1.5,color:'#b8bdc7',textAlign:'start'}}>
            <label style={{display:'flex',alignItems:'flex-start',gap:'8px',minHeight:'24px',cursor:'pointer'}}>
              <input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}
                style={{width:16,height:16,margin:'2px 0 0',flexShrink:0,accentColor:'#3399ff'}} />
              <span>{ui.consent}</span>
            </label>
            <label style={{display:'flex',alignItems:'flex-start',gap:'8px',minHeight:'24px',cursor:'pointer'}}>
              <input type="checkbox" checked={ads} onChange={e=>setAds(e.target.checked)}
                style={{width:16,height:16,margin:'2px 0 0',flexShrink:0,accentColor:'#3399ff'}} />
              <span>{ui.ads}</span>
            </label>
            <a href="/?view=privacy" target="_blank" rel="noreferrer"
              style={{color:'#a9c7ff',textDecoration:'underline',textUnderlineOffset:'2px',alignSelf:'flex-start',minHeight:'24px',display:'inline-flex',alignItems:'center'}}>
              {ui.privacy}
            </a>
          </div>

          <button type="submit" disabled={status==="loading"} style={btnStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            {status === 'loading' ? <Loader className="animate-spin mx-auto" /> : ui.send}
          </button>

        </form>
      ) : (
        /* ── 4. INGRESO DE CÓDIGO OTP ──────────────────── */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: 4 }}>
            {ui.otpPrompt} 📲
          </p>
          <p className="growth-field-label">{growthCopy(lang).preview} · OTP: 000000</p>

          <input
            type="text" inputMode="numeric" autoComplete="one-time-code" aria-label={ui.otpPrompt} maxLength={6}
            placeholder="• • • • • •"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ ...inputStyle, textAlign: 'center', fontSize: '1.4rem', letterSpacing: '0.3em' }}
          />

          <button disabled={status==="loading" || !/^\d{6}$/.test(otp)} onClick={verifyOTP} style={btnStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            {status === 'loading' ? <Loader className="animate-spin mx-auto" /> : ui.verify}
          </button>

        </div>
      )}

    </motion.div>
  );
};

export default ModernLeadForm;
