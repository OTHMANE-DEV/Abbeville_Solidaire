#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Mapping complet des textes hardcodés → clés i18n
const replacements = [
  // === TITLES & HEADINGS ===
  { from: '"Nous Contacter"', to: "{t('contact.title')}" },
  { from: "'Nous Contacter'", to: "{t('contact.title')}" },
  { from: '"Qui sommes-nous"', to: "{t('nav.about')}" },
  { from: "'Qui sommes-nous'", to: "{t('nav.about')}" },
  { from: '"Nos activités"', to: "{t('nav.activities')}" },
  { from: "'Nos activités'", to: "{t('nav.activities')}" },
  { from: '"Permanences"', to: "{t('activities.permanences.title')}" },
  { from: '"Nos valeurs"', to: "{t('home.values.section_title')}" },
  
  // === COMMON FIELDS ===
  { from: '"Adresse"', to: "{t('common.location')}" },
  { from: '"Email"', to: "{t('common.email')}" },
  { from: '"Téléphone"', to: "{t('common.phone')}" },
  { from: "'Adresse'", to: "{t('common.location')}" },
  { from: "'Email'", to: "{t('common.email')}" },
  { from: "'Téléphone'", to: "{t('common.phone')}" },
  
  // === FORM LABELS ===
  { from: '"Votre prénom"', to: "{t('contact.firstname')}" },
  { from: '"Votre nom"', to: "{t('contact.lastname')}" },
  { from: '"Votre email"', to: "{t('contact.email')}" },
  { from: '"Votre message"', to: "{t('contact.message')}" },
  { from: '"Envoyer"', to: "{t('common.submit')}" },
  
  // === COMMON BUTTONS ===
  { from: '"Des erreur"', to: "{t('common.error')}" },
  { from: '"Chargement..."', to: "{t('common.loading')}" },
  { from: '"Envoyer le message"', to: "{t('contact.send_btn')}" },
];

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  // Ajouter l'importation si manquante
  if (!content.includes("import { useTranslation } from 'next-i18next'")) {
    if (content.includes("import React") && !content.includes(".tsx;")) {
      content = content.replace(
        /import React,? \{/,
        "import React, { useTranslation } from 'next-i18next';\nimport React, {"
      );
      // Si ça a échoué, chercher une autre ligne d'import
      if (!content.includes("useTranslation")) {
        content = content.replace(
          /import React from 'react';\n/,
          "import React from 'react';\nimport { useTranslation } from 'next-i18next';\n"
        );
      }
    }
  }
  
  // Appliquer les remplacements
  replacements.forEach(({ from, to }) => {
    const regex = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    content = content.replace(regex, to);
  });
  
  // Ajouter const { t } = useTranslation(); si manquant
  if (content.includes("{t(") && !content.includes("const { t } = useTranslation()")) {
    // Chercher la ligne avec export default function
    content = content.replace(
      /export default function ([a-zA-Z]+)\(\) \{/,
      `export default function $1() {\n  const { t } = useTranslation();`
    );
  }
  
  // Écrire le fichier si changements
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    return { file: filePath, changed: true };
  }
  return { file: filePath, changed: false };
}

// Trouver tous les fichiers .tsx dans src/app
const appDir = 'src/app';
const files = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      walk(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
}

walk(appDir);

console.log(`\n🔄 MISE À JOUR DE ${files.length} FICHIERS REACT...\n`);

let updated = 0;
files.forEach(file => {
  const result = updateFile(file);
  if (result.changed) {
    console.log(`✅ ${file.replace(process.cwd() + '\\', '')}`);
    updated++;
  }
});

console.log(`\n✅ ${updated}/${files.length} fichiers mis à jour!`);
console.log('\n📌 PROCHAINES ÉTAPES:');
console.log('1. Vérifier les fichiers modifiés');
console.log('2. Ajouter les clés i18n manquantes à fr.json');
console.log('3. Tester le site avec npm run dev');
