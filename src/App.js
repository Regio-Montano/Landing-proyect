import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import ModernLeadForm from "./components/ModernLeadForm";
import BenefitsSection from "./components/BenefitsSection";
import Footer from "./components/Footer";
import ParticleField from "./components/ParticleField";
import {copy} from "./i18n/copy";
import {languages,chooseLanguage,direction,readLanguage,saveLanguage} from "./i18n/locale.mjs";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const App = () => {
  const [country,setCountry]=useState('');
  const [lang,setLang]=useState(()=>chooseLanguage('',navigator.languages,readLanguage()));
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/api/geo',{signal:controller.signal}).then(r=>r.ok?r.json():{}).then(data=>{
      const cc=/^[A-Z]{2}$/.test(data.country)?data.country:'';
      setCountry(cc); setLang(chooseLanguage(cc,navigator.languages,readLanguage()));
    }).catch(()=>{});
    return ()=>controller.abort();
  },[]);
  useEffect(()=>{
    document.documentElement.lang=lang;
    document.documentElement.dir=direction(lang);
    document.title="TradingPro — "+copy(lang).hero.title;
    const meta=document.querySelector('meta[name="description"]');
    if(meta) meta.content=copy(lang).hero.subtitle;
  },[lang]);
  const changeLanguage=(value)=>{saveLanguage(value);setLang(value);};
  const t=copy(lang).hero;
  const privacy=new URLSearchParams(window.location.search).get('view')==='privacy';
  if(privacy) return <main style={{padding:'3rem',color:'white',background:'#000',minHeight:'100vh'}}>
    <LanguagePicker lang={lang} onChange={changeLanguage}/>
    <h1>{copy(lang).ui.privacy}</h1><p>{copy(lang).ui.privacyText}</p>
    <p>{copy(lang).ui.consent}</p><p>{copy(lang).ui.ads}</p>
    <p>{copy(lang).ui.contact}: <a href="mailto:info@marketcorp.org">info@marketcorp.org</a></p>
    <a href="/">{copy(lang).ui.register}</a>
  </main>;

  return (
    <motion.div
      className="min-h-screen"
      style={{ backgroundColor: "#000000" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >

      <LanguagePicker lang={lang} onChange={changeLanguage}/>
      {/* ── HERO: VIDEO BACKGROUND ───────────────────── */}
      <div className="hero-video-wrap" style={{ minHeight: "100vh" }}>

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", zIndex: 0,
          }}
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Dark gradient overlay */}
        <div className="hero-overlay" />

        {/* Floating particles */}
        <ParticleField />

        {/* Blue radial glow */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none",
            background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(0,102,255,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div
          className="hero-content flex flex-col items-center justify-center text-center px-4"
          style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "80px" }}
        >

          {/* Urgency badge */}
          <motion.div
            className="badge-urgent mb-8"
            variants={fadeUp} initial="hidden" animate="show" custom={0}
          >
            {t.badge}
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-extrabold text-white leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", letterSpacing: "-0.02em" }}
            variants={fadeUp} initial="hidden" animate="show" custom={1}
          >
            <span className="text-gold-gradient">{t.title}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-white/70 mb-10 max-w-2xl"
            style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", lineHeight: 1.7 }}
            variants={fadeUp} initial="hidden" animate="show" custom={2}
          >
            {t.subtitle}
          </motion.p>

          {/* Lead form */}
          <motion.div
            className="w-full max-w-md"
            variants={fadeUp} initial="hidden" animate="show" custom={4}
          >
            <div className="glass-card p-1 animate-pulse-glow">
              <ModernLeadForm lang={lang} detectedCountry={country} />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Divider */}
      <div className="section-line" />

      {/* ── BENEFITS ─────────────────────────────────── */}
      <BenefitsSection lang={lang} />

      <div className="section-line" />

      {/* ── RESERVE CTA ──────────────────────────────── */}
      <section
        style={{
          padding: "100px 16px",
          background: "linear-gradient(180deg, #000000 0%, #050510 50%, #000000 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative glow blob */}
        <div
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px", height: "600px",
            background: "radial-gradient(circle, rgba(0,102,255,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container mx-auto max-w-3xl text-center" style={{ position: "relative", zIndex: 1 }}>

          <motion.h2
            className="font-extrabold text-white mb-10"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {t.reserve}
          </motion.h2>

          <motion.div
            className="w-full max-w-md mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="glass-card-gold p-1">
              <ModernLeadForm lang={lang} detectedCountry={country} />
            </div>
          </motion.div>

        </div>
      </section>

      <div className="section-line" />

      {/* ── TESTIMONIALS ─────────────────────────────── */}

      <div className="section-line" />

      {/* ── FINAL CTA ────────────────────────────────── */}
      <section
        style={{
          padding: "100px 16px",
          background: "linear-gradient(180deg, #000000 0%, #030310 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute", bottom: 0, left: "50%",
            transform: "translateX(-50%)",
            width: "800px", height: "400px",
            background: "radial-gradient(ellipse at bottom, rgba(212,175,55,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container mx-auto max-w-3xl text-center" style={{ position: "relative", zIndex: 1 }}>

          <motion.h2
            className="font-extrabold mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-gradient">{t.ctaSection}</span>
          </motion.h2>

          <motion.p
            className="text-white/50 mb-12"
            style={{ fontSize: "1.1rem" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t.online}
          </motion.p>

          <motion.div
            className="w-full max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-1">
              <ModernLeadForm lang={lang} detectedCountry={country} />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <Footer lang={lang} />

    </motion.div>
  );
};

function LanguagePicker({lang,onChange}) {
  return <label style={{position:'absolute',top:12,insetInlineEnd:16,zIndex:10,color:'white',background:'#111',padding:'8px',borderRadius:8}}>
    {copy(lang).ui.language} <select value={lang} onChange={e=>onChange(e.target.value)} style={{background:'#111',color:'white'}}>
      {Object.entries(languages).map(([code,name])=><option key={code} value={code} lang={code}>{name}</option>)}
    </select>
  </label>;
}
export default App;
