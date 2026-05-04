const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🔄 CONVERSION DES APPELS t(\'key\') EN t.key.nested...\n');

const files = glob.sync('Site/src/app/**/*.tsx').filter(f => !f.includes('backup') && !f.includes('_new'));

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;
  
  // Pattern: t('key.nested.path') → t.key.nested.path
  // Handle different quote styles
  content = content.replace(/t\(['"]([a-z.]+)['"]\)/g, (match, key) => {
    return `t.${key.replace(/\./g, '.')}`;
  });
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✅ ${filePath}`);
  }
});

console.log('\n✨ Conversion terminée!');
