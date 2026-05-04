const fs = require('fs');
const path = require('path');

// Mapping des anciens titres aux clés i18n
const titleReplacements = {
  'Achats, dons et associations caritatives': "t('sections.charity')",
  'Aides et soins médicaux gratuits': "t('sections.medical')",
  'Transports': "t('sections.transports')",
  'Établissements scolaires': "t('sections.schools')",
  'Services publics': "t('sections.public_services')",
  'Loisirs - centres sociaux': "t('sections.leisure')",
  'Sports': "t('sections.sports')",
};

const filePath = path.join(__dirname, 'Site/src/app/bienvenue/page.tsx');

// Read the file
let content = fs.readFileSync(filePath, 'utf-8');

// Replace each title
Object.entries(titleReplacements).forEach(([oldTitle, newValue]) => {
  const oldPattern = `titre: '${oldTitle}'`;
  const newPattern = `titre: ${newValue}`;
  content = content.replace(new RegExp(oldPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newPattern);
  console.log(`✅ Replaced: ${oldTitle}`);
});

// Write the file back
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✨ File updated successfully!');
