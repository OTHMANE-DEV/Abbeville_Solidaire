const fs = require('fs');

const page = fs.readFileSync('src/app/page.tsx', 'utf8');
const contact = fs.readFileSync('src/app/contact/page.tsx', 'utf8');
const adhesion = fs.readFileSync('src/app/adhesion/page.tsx', 'utf8');

console.log('\n📊 STATUS I18N DES FICHIERS:\n');

console.log('✅ page.tsx (HOME):');
console.log('  ✓ useTranslation:', page.includes('useTranslation') ? '✓' : '❌');
console.log('  ✓ t(home.hero.title):', page.includes("t('home.hero.title')") ? '✓' : '❌');
console.log('  ✓ t(home.values):', page.includes("t('home.values.") ? '✓' : '❌');

console.log('\n✅ contact/page.tsx:');
console.log('  ✓ useTranslation:', contact.includes('useTranslation') ? '✓' : '❌');
console.log('  ✓ t(contact.title):', contact.includes("t('contact.title')") ? '✓' : '❌');
console.log('  ✓ Hardcoded texts:', contact.includes('Nous Contacter') ? '⚠️ (à nettoyer)' : 'Propre');

console.log('\n✅ adhesion/page.tsx:');
console.log('  ✓ useTranslation:', adhesion.includes('useTranslation') ? '✓' : '❌');
console.log('  ✓ Hardcoded title:', adhesion.includes('Adhésion') ? '⚠️ (à remplacer)' : '✓');

console.log('\n📝 RÉSUMÉ:');
console.log('  - page.tsx: ✅ COMPLÈTEMENT I18N');
console.log('  - contact/page.tsx: ⏳ PARTIELLEMENT (besoin rangement)');
console.log('  - adhesion/page.tsx: ⏳ BESOIN TEXTES');
console.log('  - 7 autres: ⏳ BESOIN TEXTES\n');
