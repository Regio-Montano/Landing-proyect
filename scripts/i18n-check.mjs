import assert from 'node:assert/strict';
import {chooseLanguage,optionsFor,direction} from '../src/i18n/locale.mjs';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../src/i18n/translations.json',import.meta.url)));
const cases={BR:'pt-BR',PT:'pt-PT',AO:'pt-PT',MZ:'pt-PT',CV:'pt-PT',GW:'pt-PT',ST:'pt-PT',TL:'pt-PT',ES:'es',MX:'es',AR:'es',UY:'es',CO:'es',CL:'es',PE:'es',BO:'es',CR:'es',SV:'es',RS:'sr',AL:'sq',FR:'fr',SA:'ar',QA:'ar',AE:'ar',US:'en'};
for(const [cc,l] of Object.entries(cases)) assert.equal(chooseLanguage(cc,[]),l,cc);
for(const [cc,p,l] of [['CY',['tr-TR'],'tr'],['CY',['en-US'],'en'],['CY',['el-CY'],'el'],['GQ',['fr-FR'],'fr'],['GQ',['pt-AO'],'pt-PT'],['MO',['zh-Hant-MO'],'zh-Hant'],['MO',['pt-PT'],'pt-PT']]) assert.equal(chooseLanguage(cc,p),l);
assert.equal(chooseLanguage('BR',['pt-BR'],'ar'),'ar');
assert.equal(direction('ar'),'rtl');
for(const l of Object.keys(d)) for(const section of Object.keys(d.en)) {
  assert.deepEqual(Object.keys(d[l][section]),Object.keys(d.en[section]),l);
  for(const v of Object.values(d[l][section])) assert.ok(typeof v==='string' && v.trim(),l);
}
const geoSource=readFileSync(new URL('../functions/api/geo.js',import.meta.url),'utf8');
const {onRequest}=await import('data:text/javascript;base64,'+Buffer.from(geoSource).toString('base64'));
for(const cc of [...Object.keys(cases),'CY','GQ','MO']) {
  const res=await onRequest({request:{cf:{country:cc}}});
  assert.equal((await res.json()).country,cc);
  assert.equal(res.headers.get('cache-control'),'no-store');
}
assert.equal((await (await onRequest({request:{}})).json()).country,null);
console.log('Geografías, preferencias, RTL, claves, scripts y función IP: OK');
