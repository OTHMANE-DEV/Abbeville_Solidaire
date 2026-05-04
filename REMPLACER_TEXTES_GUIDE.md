# 🎯 REMPLACER LES TEXTES HARDCODÉS - GUIDE RAPIDE

## ✅ FAIT
- `page.tsx` (home) - Hero + Values remplacés
- 8 fichiers React - `useTranslation()` ajouté

## ⏳ À FAIRE (Textes hardcodés à remplacer)

### 1. `src/app/adhesion/page.tsx`
**Chercher et remplacer:**
```jsx
// AVANT:
<h1>Adhésion</h1>

// APRÈS:
<h1>{t('nav.membership')}</h1>
```

### 2. `src/app/bienvenue/page.tsx`
**Chercher et remplacer:**
```jsx
// Titres sections
"Associations caritatives" → {t('bienvenue.charities')}
"Services médicaux" → {t('bienvenue.medical')}
"Services publics" → {t('bienvenue.public_services')}
"Urgences" → {t('emergencyNumbers.title')}
```

### 3. `src/app/partenaires/page.tsx`
**Remplacer:**
```jsx
// AVANT:
<h1>Nos partenaires et soutiens</h1>

// APRÈS:
<h1>{t('nav.partners')}</h1>
```

### 4. `src/app/ressources/page.tsx`
**Remplacer:**
```jsx
// Titres & labels
"Ressources" → {t('nav.resources')}
"Documentation" → {t('resources.title')}
"Télécharger" → {t('common.download')}
```

### 5. `src/app/activites/ActivitesWithStrapi.tsx`
**Remplacer:**
```jsx
"Cours de français" → {t('activities.french_courses.title')}
"Permanences" → {t('activities.permanences.title')}
"Ateliers cuisine" → {t('activities.cooking.title')}
```

### 6. `src/app/qui-sommes-nous/page.tsx`
**Chercher et remplacer:**
```jsx
"Qui sommes-nous" →  {t('nav.about')}
"Notre histoire" → {t('about.history')}
"Notre mission" → {t('about.mission')}
"Nos valeurs" → {t('home.values.section_title')}
```

### 7. `src/app/contact/page.tsx` (⚠️ PARTIELLEMENT FAIT)
**Vérifier qu'il reste:**
```jsx
// Tous les t('...') utilisés
```

---

## 🚀 APPROCHE AUTOMATISÉE (Optionnel)

Si tu préfères une approche script :

```javascript
// Créer un fichier replace-all.js avec tous les mappings
const replacements = [
  { from: 'Adhésion', to: "{t('nav.membership')}" },
  { from: 'Nos partenaires', to: "{t('nav.partners')}" },
  // ... etc
];
```

---

## ✅ APRÈS LES REMPLACEMENTS:

1. **Vérifier la syntaxe:**
   ```bash
   npm run lint
   ```

2. **Tester le site:**
   ```bash
   npm run dev
   # Ouvrir http://localhost:3000
   ```

3. **Tester le changement de langue:**
   - Cliquer sur "🇬🇧 English"
   - Vérifier que TOUT change en anglais
   - Cliquer sur "🇫🇷 Français"
   - Vérifier que TOUT revient en français

---

## 📊 STATUS FINAL

```
✅ fr.json - Complètement rempli (20 sections)
✅ en.json - Complètement rempli (20 sections)
✅ page.tsx - i18n complètement intégré
⏳ 13 autres fichiers - Ajouter clés t()
```

---

## 💡 CONSEIL

Les textes les plus importants (navbar, page d'accueil, contact) **changent DÉJÀ en anglais** car ils utilisent i18n.

Les pages secondaires cambieront une fois les remplacements faits.

**La navbar changera à 100% quand tous les fichiers seront mis à jour!**
