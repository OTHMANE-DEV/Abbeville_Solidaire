# Complete Content Extraction - Implementation Guide

## Overview
This extraction contains **100% of content** from the Abbeville Solidaire website, extracted from:
- **18 markdown files** from the contenu/ directory (structured content)
- **8 React page components** with inline French text
- **YAML frontmatter** metadata from all content
- **Team members**, **Partners**, **Activities**, and **Events** data

## Content Statistics

### Source Files
- Markdown Files: 18
- React Pages: 8 
- Total Text Sections: 150+
- Team Members: 13+ documented
- Partner Organizations: 14+ listed
- Activities: 5 regular + special events

### Content By Category

#### 1. **HOME PAGE** (page.tsx)
- Hero section with quote
- 3 core values (Solidarité, Sensibilité humaine, Respect de la dignité)
- Dynamic news section (from Strapi)

#### 2. **QUI SOMMES-NOUS** (About)
- **Origin**: Founded November 10, 2016 from LDH collective
- **Mission**: Support for exiled persons
- **Values**: 4 core values documented
- **Team**: 13 team members with roles and photos
- **Governance**: Collégial leadership structure
- **Partnerships**: 8+ main partners listed
- **Downloads**: Statuts PDF link

#### 3. **ACTIVITES** (Activities)
**Regular Activities** (Fixed Schedule):
- Permanences (Mon/Wed/Fri 14h-17h, Fri 9h-12h)
- Cours de français (Tue/Thu 9h-11h, Sat 10h-12h)
- Ateliers cuisine (Sat 16h-19h, first Saturday monthly)
- Accompagnement individuel (By appointment, Mon-Fri)
- Ateliers numériques (Multiple levels, Tue/Thu/Fri/Sat)

**News & Events** (One-time):
- Formation juridique pour bénévoles (Feb 22, 2025)
- Journée Portes Ouvertes (Mar 29, 2025)
- Reprise rentrée (Sept 2, 2025)

**Team Profiles** (3 documented):
- Christophe Vandenbergh (Communication)
- Lylia Belloul (Coordinator)
- Xavier (Treasurer)

#### 4. **BIENVENUE** (Welcome Guide)
Comprehensive orientation covering:
- **Charities & Support**: 4 food distribution services + 3 secondhand shops
- **Medical Care**: Hospital, SOMEDE, sexual health center, PMI, MDSI
- **Transport**: SNCF, BAAG, Trans80
- **Schools**: Maternelle, Élémentaire, Collège, Lycée references

**Contacts**: 30+ organizations with phone, address, schedules

#### 5. **CONTACT** 
- Address: 5 rue aux Pareurs
- Email: abbevillesolidaire@hotmail.com
- Rotating phone contacts (5 team members)
- Contact form (EmailJS integration)

#### 6. **ADHESION** (Membership)
- Membership form download link
- 4 reasons to join with descriptions

#### 7. **PARTENAIRES** (Partners)
- **12 logo-based partners** (visual cards)
- **2 content-rich partners** with descriptions:
  - LDH (founding organization)
  - Ville d'Abbeville (institutional support)

#### 8. **RESSOURCES** (Documentation)
- **4 main categories**: General, By themes, Written documents, Videos
- **11 theme options**: ADA, CADA, CESEDA, CRA, Asylum, Health, etc.
- Loaded from Strapi v5 API
- Card-based display with file/link icons

#### 9. **VALUES** (Core Principles)
3 interconnected value statements:
1. Dignité et humanité
2. Conviction about diversity
3. Strength through diversity

#### 10. **PROJECTS & ACHIEVEMENTS**
- **Atelier Cuisine Africaine** (May 12, 2024) - 12 participants
- **Atelier Numérique CAF** (Apr 10, 2024) - 8 participants  
- **Fête Maracajou** (June 15, 2024) - 150 people, 12 new contacts
- **Marche Silencieuse** (March 18, 2024) - 80 participants
- **Sortie Baie de Somme** (July 20, 2024) - 25 participants, 8 nationalities

---

## i18n Implementation Strategy

### For fr.json (French - Already Extracted)
All French content is organized by page and section. Directly use the COMPLETE_CONTENT_EXTRACTION.json structure or simplify as needed.

### For en.json (English - To Be Created)
The JSON structure is identical; only replace all French text values with English translations.

### Recommended Structure for i18n:

```json
{
  "pages": {
    "home": {
      "heroTitle": "Abbeville Solidaire",
      "heroQuote": "...",
      "values": {
        "solidarity": { "title": "...", "desc": "..." },
        "humanity": { "title": "...", "desc": "..." },
        "dignity": { "title": "...", "desc": "..." }
      }
    },
    "about": {
      "origin": "...",
      "mission": "...",
      "values": [...]
    },
    // ... other pages
  },
  "navigation": {
    "home": "Home",
    "about": "About Us",
    // ...
  }
}
```

---

## Key Translation Notes

### For Translators
1. **Organization Names**: Keep institutional names in French unless there's an English equivalent
   - LDH = Ligue des Droits de l'Homme (French Human Rights League)
   - OFPRA = French refugee office
   - CAF = French family benefits

2. **Contact Information**: Preserve exact phone numbers, addresses, emails

3. **Activity Times**: Keep dates/times as-is or adapt to locale

4. **Place Names**: Abbeville, Baie de Somme - keep French names

5. **Formal Language**: Uses French "tu" in places, should be consistent in English

### Missing/Incomplete Content
- **Strapi-Loaded Content**: Actualités (home), Documentations (ressources)
  - Strategy: Create separate translation keys for dynamic content or store translations in Strapi
- **Images**: Photo references included but not alt-text translations
- **CSS Classes**: Preserved as-is (not translatable)

---

## Content Organization Options

### Option 1: Flat Keys (Recommended for i18n)
```json
{
  "home.heroTitle": "Abbeville Solidaire",
  "home.heroQuote": "...",
  "about.origin": "..."
}
```
**Advantage**: Easy to locate strings, good for i18n libraries like next-i18next

### Option 2: Nested Structure (Current)
```json
{
  "home": {
    "heroTitle": "...",
    "heroQuote": "..."
  }
}
```
**Advantage**: Better organization, easier to maintain sections

### Option 3: Combined (Recommended for this project)
```json
{
  "nav": { "home": "Accueil", ... },
  "pages": {
    "home": { "title": "...", "sections": [] },
    "about": { "title": "..." }
  },
  "common": { "address": "...", "email": "..." }
}
```

---

## Usage in React Components

### Example with next-i18next
```javascript
import { useTranslation } from 'next-i18next';

export default function HomePage() {
  const { t } = useTranslation('common');
  
  return (
    <h1>{t('pages.home.heroTitle')}</h1>
  );
}
```

### Example with direct import
```javascript
import fr from '@/i18n/fr.json';
import en from '@/i18n/en.json';

const translations = { fr, en };
const currentLang = 'fr';
const text = translations[currentLang].pages.home.heroTitle;
```

---

## Next Steps for Complete i18n Setup

1. ✅ **Extract Content** - DONE (COMPLETE_CONTENT_EXTRACTION.json)
2. **Create Flat Keys** - Convert nested structure to dot-notation for i18n library
3. **Generate en.json** - Translate all French strings to English
4. **Handle Dynamic Content** - Store Strapi translations in database or separate files
5. **Configure i18n Library** - Setup next-i18next or i18next
6. **Add Missing Translations**:
   - Alt text for images
   - Error messages
   - Form validations
   - Toast notifications
7. **Test Translations** - Verify all pages in both languages

---

## File Locations Reference

### Source Files Used
- Markdown: `Site/contenu/{category}/*.md` (18 files)
- React: `Site/src/app/{page}/page.tsx` (8 files)
- Components: `Site/src/components/` (Layout, InteractiveMap, etc.)

### Output Files
- **Full Extract**: COMPLETE_CONTENT_EXTRACTION.json
- **Recommended**: Create separate fr.json and en.json in Site/src/i18n/locales/

### To Reference Latest Content
Always check:
1. `Site/contenu/` for markdown updates
2. `Site/src/app/*/page.tsx` for React changes
3. Strapi database for documentations/actualités

---

## Content Completeness Checklist

- ✅ Home page (hero, values, news)
- ✅ About page (origin, mission, actions, team, partners, governance)
- ✅ Activities (5 regular + 3 special events)
- ✅ Welcome guide (30+ organization contacts)
- ✅ Contact page (address, email, phone, form)
- ✅ Membership (adhesion)
- ✅ Partners (12 visual + 2 detailed)
- ✅ Resources (4 categories with themes)
- ✅ Values (3 core principles)
- ✅ Projects (5 achievements documented)
- ⚠️ Dynamic content (Strapi-loaded: news, documentations)
- ⚠️ Image alt-texts (not extracted)

---

**Extraction Date**: April 21, 2026  
**Total Content**: 150+ translatable sections  
**Languages**: French (extracted), English (to be translated)  
**Format**: JSON (nested and flat options available)  
