import dictionaries from './translations.json';
export function copy(lang) { return dictionaries[lang] || dictionaries.en; }
