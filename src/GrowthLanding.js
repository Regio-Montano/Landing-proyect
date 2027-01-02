import React, {useEffect, useRef, useState} from 'react';
import ModernLeadForm from './components/GrowthLeadForm';
import Footer from './components/Footer';
import {copy} from './i18n/copy';
import {growthCopy} from './i18n/growthCopy';
import {languages, chooseLanguage, direction, readLanguage, saveLanguage} from './i18n/locale.mjs';
import './growth.css';

function previewVariant() {
  const requested = new URLSearchParams(window.location.search).get('mc_variant');
  if (requested === 'a' || requested === 'b') return requested;
  return Math.random() < 0.5 ? 'a' : 'b';
}

export default function GrowthLanding() {
  const [country, setCountry] = useState('');
  const [lang, setLang] = useState(() => chooseLanguage('', navigator.languages, readLanguage()));
  const [variant] = useState(previewVariant);
  const registration = useRef(null);
  const manual = useRef(readLanguage());
  const creative = new URLSearchParams(window.location.search).get('creative') === 'b' ? 'b' : 'a';
  const t = growthCopy(lang);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/geo', {signal: controller.signal}).then(r => r.ok ? r.json() : {})
      .then(data => {
        const cc = /^[A-Z]{2}$/.test(data.country) ? data.country : '';
        setCountry(cc);
        if (!manual.current) setLang(chooseLanguage(cc, navigator.languages, null));
      }).catch(() => {});
    return () => controller.abort();
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = direction(lang);
    document.title = 'MarketCorp | ' + growthCopy(lang).eyebrow;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = growthCopy(lang).description;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex,nofollow';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [lang]);
  function changeLanguage(value) {
    manual.current = value;
    saveLanguage(value);
    setLang(value);
  }
  function goToForm() {
    registration.current?.scrollIntoView({block: 'start'});
    registration.current?.focus({preventScroll: true});
  }
  return <div className="growth-shell">
    <header className="growth-header">
      <a className="growth-brand" href="/" aria-label="MarketCorp">Market<span>Corp</span></a>
      <label className="growth-language">{copy(lang).ui.language}
        <select value={lang} onChange={e => changeLanguage(e.target.value)}>
          {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
        </select>
      </label>
    </header>
    <main className="growth-main">
      <section className="growth-intro" aria-labelledby="growth-title">
        <p className="growth-eyebrow">{t.eyebrow}</p>
        <h1 id="growth-title">{variant === 'b' ? t.alternate : t.title}</h1>
        <p className="growth-description">{t.description}</p>
        <button className="growth-action" type="button" onClick={goToForm}>{t.action} <span aria-hidden="true">→</span></button>
        <div className="growth-art" aria-hidden="true">
          <img src={creative === 'b' ? '/glass-teal.jpg' : '/glass-blue.jpg'} width="1536" height="1024" alt="" />
        </div>
      </section>
      <section className="growth-registration" id="registro" ref={registration} tabIndex={-1} aria-label={copy(lang).ui.register}>
        <ModernLeadForm lang={lang} detectedCountry={country} previewVariant={variant} />
      </section>
    </main>
    <Footer lang={lang} />
    <div className="growth-preview-label">{t.preview} · MarketCorp</div>
  </div>;
}
