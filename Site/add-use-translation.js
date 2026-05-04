#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Amélioration: Ajouter useTranslation à TOUS les fichiers 'use client'
function addUseTranslation(content, filePath) {
  // Si c'est déjà présent, ne rien faire
  if (content.includes("useTranslation") || content.includes("from 'next-i18next'")) {
    return content;
  }
  
  // Chercher les pattern d'export default function
  if (content.includes("export default function") && content.includes("'use client'")) {
    // Ajouter l'import
    if (content.includes("import React")) {
      content = content.replace(
        /import React.*?\n/,
        match => match + "import { useTranslation } from 'next-i18next';\n"
      );
    } else {
      content = content.replace(
        /'use client';\n/,
        "'use client';\n\nimport { useTranslation } from 'next-i18next';\n"
      );
    }
    
    // Ajouter const { t } = useTranslation();
    content = content.replace(
      /export default function ([a-zA-Z]+)\(\) \{/,
      `export default function $1() {\n  const { t } = useTranslation();`
    );
  }
  
  return content;
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  
  // Ajouter useTranslation
  content = addUseTranslation(content, filePath);
  
  // Écrire si changé
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  return false;
}

// Trouver tous les fichiers .tsx React dans src/app
const appDir = 'src/app';
const files = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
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

console.log(`\n✨ AJOUT DE useTranslation() À ${files.length} FICHIERS REACT...\n`);

let updated = 0;
files.forEach(file => {
  try {
    if (processFile(file)) {
      console.log(`✅ ${file}`);
      updated++;
    }
  } catch (e) {
    console.log(`❌ ${file}: ${e.message}`);
  }
});

console.log(`\n✅ ${updated}/${files.length} fichiers avec useTranslation() ajouté!`);
console.log('\n📝 ÉTAPES SUIVANTES:');
console.log('1. Remplacer manuellement les textes hardcodés par clés i18n');
console.log('2. npm run dev');
console.log('3. Testera changement FR → EN');
