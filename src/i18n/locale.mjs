export const languages = {
  'pt-BR':'Português (Brasil)', 'pt-PT':'Português (Portugal)', es:'Español',
  sr:'Српски', el:'Ελληνικά', tr:'Türkçe', en:'English', sq:'Shqip',
  fr:'Français', ar:'العربية', 'zh-Hant':'繁體中文'
};
const groups = [
  [['BR'],['pt-BR']], [['PT','AO','MZ','CV','GW','ST','TL'],['pt-PT']],
  [['ES','MX','AR','UY','CO','CL','PE','BO','CR','SV'],['es']],
  [['RS'],['sr']], [['CY'],['el','tr','en']], [['AL'],['sq']], [['FR'],['fr']],
  [['SA','QA','AE'],['ar']], [['GQ'],['es','pt-PT','fr']], [['MO'],['pt-PT','zh-Hant']]
];
export function optionsFor(country) {
  return groups.find(([countries])=>countries.includes(String(country||'').toUpperCase()))?.[1] || ['en'];
}
export function chooseLanguage(country, preferences=[], saved) {
  if (saved && Object.prototype.hasOwnProperty.call(languages,saved)) return saved;
  const options=optionsFor(country);
  for (const pref of preferences) {
    const p=String(pref).toLowerCase();
    const exact=options.find(l=>l.toLowerCase()===p);
    if(exact) return exact;
    const base=p.split('-')[0];
    const match=options.find(l=>l.split('-')[0].toLowerCase()===base);
    if(match) return match;
  }
  return options[0];
}
export function direction(lang) { return lang==='ar' ? 'rtl' : 'ltr'; }
export function readLanguage() { try { return localStorage.getItem('mc-language'); } catch { return null; } }
export function saveLanguage(lang) { try { localStorage.setItem('mc-language',lang); } catch {} }
