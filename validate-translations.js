// Validation script pour vérifier que les traductions se chargent correctement
const fs = require('fs');
const path = require('path');

const frPath = path.join(__dirname, 'Site/src/i18n/locales/fr.json');
const enPath = path.join(__dirname, 'Site/src/i18n/locales/en.json');

console.log('🔍 VALIDATION DES TRADUCTIONS\n');

try {
  const fr = JSON.parse(fs.readFileSync(frPath, 'utf-8'));
  const en = JSON.parse(fs.readFileSync(enPath, 'utf-8'));
  
  console.log('✅ JSON Syntax valide\n');
  
  // Test accès profond
  function testAccess(obj, path) {
    const keys = path.split('.');
    let result = obj;
    for (const k of keys) {
      result = result[k];
      if (result === undefined) return undefined;
    }
    return result;
  }
  
  const testKeys = [
    'nav.home',
    'home.hero.title',
    'home.hero.quote',
    'home.values.solidarity.title',
    'home.values.solidarity.description',
    'common.contact_us',
    'resources.select_theme',
    'resources.help.title'
  ];
  
  console.log('📋 TEST D\'ACCÈS AUX CLÉS:\n');
  
  let allGood = true;
  testKeys.forEach(key => {
    const frVal = testAccess(fr, key);
    const enVal = testAccess(en, key);
    
    if (frVal && enVal) {
      console.log(`✅ ${key}`);
      console.log(`   FR: "${frVal}"`);
      console.log(`   EN: "${enVal}"\n`);
    } else {
      console.log(`❌ ${key} - MANQUANT!`);
      if (!frVal) console.log(`   FR: UNDEFINED`);
      if (!enVal) console.log(`   EN: UNDEFINED`);
      console.log();
      allGood = false;
    }
  });
  
  if (allGood) {
    console.log('✅ TOUS LES TESTS RÉUSSIS!');
    console.log('\n🎉 Les traductions devraient s\'afficher correctement sur le site!');
  } else {
    console.log('❌ Certaines clés manquent - le site affichera des clés au lieu de texte.');
  }
  
} catch (error) {
  console.error('❌ ERREUR:', error.message);
}
