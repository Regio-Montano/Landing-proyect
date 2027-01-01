import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';

import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const API_BASE = "https://lead-verification.sy447014.workers.dev";

const ModernLeadForm = ({lang="es"}) => {

  const [entryQuery] = useState(() => window.location.search);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [country, setCountry] = useState('mx');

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

  useEffect(() => {
    const detectCountry = async () => {
      try {
        const res = await fetch("/api/geo");
        const data = await res.json();
        const detected = (data?.country || 'MX').toLowerCase();
        setCountry(detected);
      } catch {
        setCountry('mx');
      }
    };
    detectCountry();
  }, []);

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
      setMessage("Número inválido");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(`${API_BASE}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formatPhone(), consent })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Error enviando OTP");
      }

      setStep("otp");
      setMessage(lang==="pt"?"Digite o código 📲":"Ingresa el código 📲");
      setStatus("success");

    } catch (err) {
      setStatus("error");
      setMessage(lang==="pt"?"Falha ao enviar o código":"Error al enviar el código");
    }
  };

  const verifyOTP = async () => {
    setStatus("loading");
    setMessage("");

    try {
      // 1. Verificar OTP
      const res = await fetch(`${API_BASE}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formatPhone(),
          code: otp, session, consent, ads, name:formData.name,email:formData.email,country,
          language:lang,
          ...Object.fromEntries([...new URLSearchParams(entryQuery)].filter(([k])=>(ads||!/(clid|braid)$/.test(k))&&/^(utm_(medium|campaign|content|source|term)|campaign_id|adset_id|ad_id|form_id|funnel|adset|ad|campaign|sub|gclid|gbraid|wbraid|ttclid|fbclid|twclid)$/.test(k))),
          campaign: ["campaign", "utm_campaign"]
            .map(key => new URLSearchParams(entryQuery).get(key)?.trim())
            .find(value => value && value.length <= 150 && !/[@\x00-\x1f]/.test(value))
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.id || !data.receipt) {
        throw new Error(data.error==="unverified" ? (lang==="pt"?"Código inválido":"Código incorrecto") :
          (lang==="pt"?"Não foi possível confirmar o registro.":"No se pudo confirmar el registro."));
      }
      setStatus("success");
      setMessage(lang==="pt"?"Cadastro confirmado.":"Registro confirmado.");
      if (ads) {
        window.dispatchEvent(new Event("mc:ads"));
        try { window.fbq?.("track","Lead",{}, {eventID:data.id}); } catch {}
        try { window.ttq?.track?.("SubmitForm",{}, {event_id:data.id}); } catch {}
      }

    } catch (err) {
      setStatus("error");
      setMessage(err instanceof TypeError ? (lang==="pt"?"Tente novamente.":"Vuelve a intentarlo.") : err.message);
    }
  };

  // ── UI-only state: quiz previo al formulario ──────────
  const [quizStep, setQuizStep] = useState(0);
  const [blocked, setBlocked] = useState(null); // mensaje de bloqueo o null

  const QUESTIONS = [
    {
      q: "¿Tienes experiencia previa en trading o inversiones?",
      opts: [
        { label: "No, soy principiante",  block: null },
        { label: "Algo básico",            block: null },
        { label: "Tengo experiencia",      block: null },
      ],
    },
    {
      q: "¿Necesitas consultar con alguien antes de tomar decisiones de inversión?",
      opts: [
        { label: "Soy independiente en mis decisiones financieras", block: null },
        { label: "Necesito consultarlo con alguien",                block: null },
      ],
    },
    {
      q: "Para acceder a TradingPro necesitas una inversión de 199 USD. ¿Cuál describe tu situación real?",
      opts: [
        { label: "Puedo invertir 199 USD en mi desarrollo profesional ahora mismo", block: null },
        { label: "No tengo capacidad de inversión en este momento", block: "Entendemos tu situación. Cuando estés listo estaremos aquí para ayudarte." },
      ],
    },
    {
      q: "Trabajamos únicamente con personas serias. Reservamos un espacio 1 a 1 exclusivo para ti. ¿Te comprometes?",
      opts: [
        { label: "✅ Me comprometo a asistir puntual y contestar la llamada de mi asesor", block: null },
        { label: "❌ No puedo garantizar mi asistencia", block: "Solo trabajamos con personas comprometidas. Cuando estés listo, vuelve." },
      ],
    },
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
  if (status === 'success' && /^(Registro|Cadastro) confirmado/.test(message)) {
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
            {message}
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
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: 1.75 }}>
            {blocked}
          </p>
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
          {lang==="pt"?"Pergunta":"Pregunta"} {quizStep + 1} de {QUESTIONS.length}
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
                textAlign: 'left',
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
        {lang==="pt"?"Cadastre-se":"Regístrate"} 🚀
      </h2>

      {message && (
        <div style={{ textAlign: 'center', marginBottom: '16px', fontWeight: 600, fontSize: '0.9rem', color: '#f87171' }}>
          {message}
        </div>
      )}

      {step === "form" ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
<label><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/>{lang==="pt"?"Autorizo o armazenamento dos meus dados e o contato sobre esta solicitação.":"Autorizo guardar mis datos y contactarme sobre esta solicitud."}</label>
          <a href="/privacy.html" target="_blank" rel="noreferrer">{lang==="pt"?"Privacidade":"Privacidad"}</a>
          <label><input type="checkbox" checked={ads} onChange={e=>setAds(e.target.checked)}/>{lang==="pt"?"Opcional. Aceito cookies e medição de conversões com Meta e TikTok.":"Opcional. Acepto cookies y medición de conversiones con Meta y TikTok."}</label>

          <input
            type="text"
            name="name"
            placeholder={lang==="pt"?"Nome completo":"Nombre completo"}
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="email"
            name="email"
            placeholder={lang==="pt"?"E-mail":"Correo electrónico"}
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <PhoneInput
            country={country}
            enableSearch={true}
            value={formData.phone}
            onChange={(value) => setFormData({ ...formData, phone: value })}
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

          <button type="submit" disabled={status==="loading"} style={btnStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            {status === 'loading' ? <Loader className="animate-spin mx-auto" /> : "Enviar"}
          </button>

        </form>
      ) : (
        /* ── 4. INGRESO DE CÓDIGO OTP ──────────────────── */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: 4 }}>
            {lang==="pt"?"Digite o código recebido por SMS":"Ingresa el código que recibiste por SMS"} 📲
          </p>

          <input
            type="text"
            placeholder="• • • • • •"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ ...inputStyle, textAlign: 'center', fontSize: '1.4rem', letterSpacing: '0.3em' }}
          />

          <button disabled={status==="loading" || !/^\d{6}$/.test(otp)} onClick={verifyOTP} style={btnStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            {status === 'loading' ? <Loader className="animate-spin mx-auto" /> : "Verificar código"}
          </button>

        </div>
      )}

    </motion.div>
  );
};

export default ModernLeadForm;