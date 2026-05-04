const fs = require('fs');
const path = require('path');

// Charger les fichiers
const frFlat = JSON.parse(fs.readFileSync('fr-flat-keys.json', 'utf8'));

// Créer structure complète pour fr.json
const frJson = {
  lang: "fr",
  langName: "Français",
  langNativeName: "Français",
  dir: "ltr",
  dateFormat: "DD/MM/YYYY",
  timeFormat: "HH:mm",
  source: "Livret Professionnel + Contenu Site Complet 2026",
  ...frFlat
};

// Écrire en UTF-8 sans BOM
const utf8NoBom = new TextEncoder();
const frJsonStr = JSON.stringify(frJson, null, 2);
fs.writeFileSync('Site/src/i18n/locales/fr.json', frJsonStr, 'utf8');

// Créer structure anglaise (template)
const enJson = {
  lang: "en",
  langName: "English",
  langNativeName: "English",
  dir: "ltr",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "HH:mm",
  source: "Professional Booklet + Complete Site Content 2026"
};

// Ajouter traductions anglaises (structure + placeholder)
const translateKey = (obj) => {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === null || value === undefined) {
      result[key] = value;
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      result[key] = translateKey(value);
    } else if (Array.isArray(value)) {
      result[key] = value.map(item => 
        typeof item === 'object' ? translateKey(item) : item
      );
    } else {
      // Placeholder - keep French for now, will be translated
      result[key] = value;
    }
  }
  return result;
};

Object.assign(enJson, translateKey(frFlat));

// Écrire en.json
const enJsonStr = JSON.stringify(enJson, null, 2);
fs.writeFileSync('Site/src/i18n/locales/en.json', enJsonStr, 'utf8');

console.log('✅ FUSION COMPLÈTE:');
console.log('✓ fr.json: ' + Object.keys(frJson).length + ' sections');
console.log('✓ en.json: ' + Object.keys(enJson).length + ' sections');
console.log('✓ Taille fr.json: ' + fs.statSync('Site/src/i18n/locales/fr.json').size + ' bytes');
console.log('✓ Taille en.json: ' + fs.statSync('Site/src/i18n/locales/en.json').size + ' bytes');
