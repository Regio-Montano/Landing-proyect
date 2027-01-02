import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {languages,optionsFor,chooseLanguage,direction} from '../src/i18n/locale.mjs';
import {readAttribution} from '../src/i18n/attribution.mjs';

const countries=['BR','PT','AO','MZ','CV','GW','ST','TL','ES','MX','AR','UY','CO','CL','PE','BO','CR','SV','RS','CY','AL','FR','SA','QA','AE','GQ','MO'];
const translations=JSON.parse(readFileSync(new URL('../src/i18n/translations.json',import.meta.url)));
for(const cc of countries) for(const lang of optionsFor(cc)) {
  assert.ok(languages[lang] && translations[lang],cc);
  assert.equal(chooseLanguage(cc,[lang],null),lang);
  for(const [section,entries] of Object.entries(translations.en))
    for(const key of Object.keys(entries)) assert.ok(translations[lang][section]?.[key],lang+'.'+key);
}
assert.equal(direction('ar'),'rtl');
assert.equal(chooseLanguage('MO',['zh-Hant'],null),'zh-Hant');
assert.deepEqual(readAttribution('?utm_campaign=br&gclid=abc&ad_id=7&ad_id_extra=bad',false),
  {utm_campaign:'br',ad_id:'7',campaign:'br'});
assert.equal(readAttribution('?gclid=abc',true).gclid,'abc');
assert.equal(readAttribution('?utm_source=user%40example.com',true).utm_source,undefined);
console.log('27 mercados, localización, RTL y atribución: correctos.');
