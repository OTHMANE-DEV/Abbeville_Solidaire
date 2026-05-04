# 🌍 Guide complet : Traduction du site Abbeville Solidaire

Ce document explique **pas à pas** comment fonctionne la traduction du site, et comment la mettre en place. Il est écrit pour des personnes **non-techniques**.

---

## 📋 Résumé rapide

Le site d'Abbeville Solidaire sera disponible en **7 langues** :

| Drapeau | Langue | Code |
|---------|--------|------|
| 🇫🇷 | Français (langue par défaut) | `fr` |
| 🇬🇧 | English (Anglais) | `en` |
| 🇸🇦 | العربية (Arabe) | `ar` |
| 🇪🇸 | Español (Espagnol) | `es` |
| 🇵🇹 | Português (Portugais) | `pt` |
| 🇪🇷 | ትግርኛ (Tigrinya) | `ti` |
| 🇦🇫 | پښتو (Pashto) | `ps` |

Il y a **deux types de contenus** à traduire, et chacun a sa propre méthode :

| Type | Exemples | Comment c'est traduit |
|------|----------|----------------------|
| **Statique** | Boutons, menus, titres de pages | Par des traducteurs humains, une seule fois |
| **Dynamique** | Événements, alertes, actualités | Automatiquement par Google Translate |

---

# 📘 PARTIE 1 — Traduction STATIQUE (contenu fixe du site)

## Qu'est-ce que le contenu statique ?

C'est tout le texte qui **ne change jamais** (ou très rarement) sur le site :
- Les boutons du menu : "Qui sommes-nous ?", "Nos activités", "Nous contacter"...
- Les titres de pages : "Bienvenue à Abbeville", "Nos partenaires"...
- Les labels de formulaire : "Votre nom", "Votre email", "Envoyer"...
- Les messages système : "Chargement...", "Une erreur est survenue"...

## Où se trouvent ces traductions ?

Dans le dossier du projet, à cet emplacement :

```
Site/
  src/
    i18n/
      locales/
        fr.json   ← 🇫🇷 Français
        en.json   ← 🇬🇧 Anglais
        ar.json   ← 🇸🇦 Arabe
        es.json   ← 🇪🇸 Espagnol
        pt.json   ← 🇵🇹 Portugais
        ti.json   ← 🇪🇷 Tigrinya
        ps.json   ← 🇦🇫 Pashto
```

Chaque fichier est un **fichier texte** qu'on peut ouvrir avec le Bloc-Notes, Visual Studio Code, ou n'importe quel éditeur de texte.

## À quoi ressemble un fichier de traduction ?

Prenons un exemple simple. Voici le fichier **français** (`fr.json`) :

```
"nav": {
    "about": "Qui sommes-nous ?",
    "activities": "Nos activités",
    "contact": "Nous contacter"
}
```

Et voici le **même morceau** dans le fichier anglais (`en.json`) :

```
"nav": {
    "about": "About us",
    "activities": "Our activities",
    "contact": "Contact us"
}
```

Et en **arabe** (`ar.json`) :

```
"nav": {
    "about": "من نحن؟",
    "activities": "أنشطتنا",
    "contact": "اتصل بنا"
}
```

### La règle à retenir :

- La partie **gauche** (avant les `:`) ne change JAMAIS → c'est le "code" (`"about"`, `"activities"`)
- La partie **droite** (après les `:`) c'est le **texte traduit** → c'est ça qu'on modifie

## Comment modifier une traduction statique ?

### Étape 1 : Ouvrir le fichier

1. Ouvrez le dossier du projet `abbeville-solidaire`
2. Allez dans `Site` → `src` → `i18n` → `locales`
3. Ouvrez le fichier de la langue voulue (ex: `en.json` pour l'anglais)
   - Clic droit → "Ouvrir avec" → **Visual Studio Code** (ou Bloc-Notes)

### Étape 2 : Trouver le texte à modifier

Le fichier est organisé en **sections** :

| Section | Contenu |
|---------|---------|
| `"nav"` | Menu de navigation (sidebar) |
| `"home"` | Page d'accueil |
| `"about"` | Page "Qui sommes-nous" |
| `"activities"` | Page "Nos activités" |
| `"welcome"` | Page "Bienvenue à Abbeville" |
| `"resources"` | Page "Documentation" |
| `"partners"` | Page "Nos partenaires" |
| `"contact"` | Page "Nous contacter" |
| `"membership"` | Page "Adhérer" |
| `"common"` | Textes communs (boutons, messages) |

### Étape 3 : Modifier le texte traduit

Exemple : vous voulez corriger la traduction anglaise du bouton "Envoyer".

1. Ouvrez `en.json`
2. Cherchez la section `"contact"`
3. Trouvez la ligne : `"sendButton": "Send"`
4. Remplacez `"Send"` par la bonne traduction

### Étape 4 : Sauvegarder

- Appuyez sur **Ctrl + S** pour sauvegarder
- Le site se met à jour automatiquement si le serveur de développement tourne

## ⚠️ Règles importantes à respecter

1. **Ne jamais modifier les mots à gauche des `:`**
   - ✅ `"about": "À propos de nous"` → OK, on change le texte
   - ❌ `"apropos": "À propos de nous"` → NON, on a changé le code

2. **Toujours garder les guillemets `"` autour du texte**
   - ✅ `"about": "About us"`
   - ❌ `"about": About us` → il manque les guillemets

3. **Ne pas supprimer les virgules `,` à la fin des lignes**
   - Chaque ligne (sauf la dernière d'un bloc) doit finir par une virgule

4. **Tous les fichiers doivent avoir les MÊMES codes**
   - Si `fr.json` a `"about"`, alors `en.json`, `ar.json`, etc. doivent aussi avoir `"about"`

5. **Si un texte contient une apostrophe `'`, c'est OK**
   - `"title": "It's a test"` → ça marche

6. **Si un texte contient des guillemets `"`, il faut mettre `\"` à la place**
   - `"title": "Cliquez sur \"Envoyer\""` → pour écrire : Cliquez sur "Envoyer"

## Comment ajouter une nouvelle traduction ?

Si on ajoute un nouveau texte dans le site (ex: un nouveau bouton), il faut l'ajouter dans **les 7 fichiers**.

Exemple : on veut ajouter un bouton "Faire un don" dans la section `common`.

1. Ouvrir `fr.json` → ajouter dans la section `"common"` :
   ```
   "donate": "Faire un don"
   ```

2. Ouvrir `en.json` → ajouter :
   ```
   "donate": "Make a donation"
   ```

3. Ouvrir `ar.json` → ajouter :
   ```
   "donate": "تبرع"
   ```

4. Et ainsi de suite pour les 4 autres fichiers (`es.json`, `pt.json`, `ti.json`, `ps.json`)

## Qui doit faire les traductions statiques ?

Les traductions doivent être faites par des **personnes qui parlent ces langues**. L'idéal :

- Demander aux **bénévoles** ou **bénéficiaires** de l'association qui parlent ces langues
- Ou utiliser un **service de traduction professionnel** pour les langues moins courantes
- Les fichiers actuels contiennent des traductions de base (générées automatiquement) qui **doivent être vérifiées et corrigées** par des locuteurs natifs

---

# 📗 PARTIE 2 — Traduction DYNAMIQUE (contenu Strapi)

## Qu'est-ce que le contenu dynamique ?

C'est tout le contenu qui est **ajouté par les administrateurs** via le panneau Strapi (le "back-office") :

- **Les événements/actualités** : titre, description, date, photos
- **Les alertes** : "Pas de cours cette semaine", "Changement d'horaire"...
- **Les documents/ressources** : titre, description, liens

Ce contenu **change régulièrement** — à chaque fois qu'un admin ajoute un événement.

## Le problème

L'admin écrit le contenu **en français**. Mais le visiteur du site peut avoir choisi l'anglais, l'arabe, etc. Il faut donc **traduire automatiquement** ce contenu.

## La solution : Google Cloud Translation

On utilise l'API (service) de traduction automatique de Google. C'est le même moteur que Google Translate, mais accessible de façon programmée.

### Pourquoi Google ?

- C'est le **seul service** qui supporte les 7 langues, y compris le **Tigrinya** et le **Pashto**
- **500 000 caractères/mois gratuits** (largement suffisant pour l'association)
- Qualité de traduction correcte pour des textes courts (titres, descriptions)

### Comment ça marche pour le visiteur ?

1. Le visiteur arrive sur le site → il voit tout en **français** (langue par défaut)
2. Il clique sur le sélecteur de langue → choisit **🇬🇧 English**
3. Les menus, boutons, titres de pages changent → c'est la traduction **statique** (fichiers JSON)
4. Les événements et actualités sont **traduits automatiquement** par Google → c'est la traduction **dynamique**
5. Les traductions sont **mises en cache** (gardées en mémoire) pour ne pas re-traduire à chaque visite

### Comment ça marche pour l'admin ?

**Rien ne change !** L'admin continue d'écrire en français dans Strapi, comme d'habitude. La traduction est automatique et invisible pour lui.

## Mise en place de Google Cloud Translation

### Étape 1 : Créer un compte Google Cloud

1. Allez sur **https://console.cloud.google.com**
2. Connectez-vous avec un compte Google (gmail)
   - Si vous n'en avez pas, créez-en un gratuitement
3. Acceptez les conditions d'utilisation

### Étape 2 : Créer un projet

1. En haut de la page, cliquez sur le **sélecteur de projet** (à côté du logo Google Cloud)
2. Cliquez sur **"Nouveau projet"**
3. Nom du projet : **`abbeville-solidaire`**
4. Cliquez sur **"Créer"**
5. Attendez quelques secondes que le projet soit créé

### Étape 3 : Activer l'API de traduction

1. Dans le menu à gauche, allez dans **"API et services"** → **"Bibliothèque"**
2. Dans la barre de recherche, tapez : **`Cloud Translation API`**
3. Cliquez sur **"Cloud Translation API"** dans les résultats
4. Cliquez sur le gros bouton bleu **"Activer"**
5. Attendez quelques secondes

### Étape 4 : Créer une clé API

1. Dans le menu à gauche, allez dans **"API et services"** → **"Identifiants"**
2. En haut, cliquez sur **"+ Créer des identifiants"**
3. Choisissez **"Clé API"**
4. Une fenêtre apparaît avec votre clé (une longue chaîne de lettres/chiffres)
5. **Copiez cette clé** et gardez-la en lieu sûr

**⚠️ IMPORTANT : Ne partagez JAMAIS cette clé publiquement** (pas sur Facebook, pas dans un email non sécurisé, pas sur GitHub). C'est comme un mot de passe.

### Étape 5 (optionnelle mais recommandée) : Sécuriser la clé

Pour éviter qu'un inconnu utilise votre clé :

1. Cliquez sur le nom de votre clé dans la liste des identifiants
2. Dans **"Restrictions relatives aux applications"**, choisissez **"Sites Web HTTP"**
3. Ajoutez l'URL de votre site : `https://abbeville-solidaire.fr/*`
4. Dans **"Restrictions relatives aux API"**, choisissez **"Cloud Translation API"** uniquement
5. Cliquez sur **"Enregistrer"**

### Étape 6 : Ajouter la clé dans le site

1. Dans le dossier du projet, allez dans `Site/`
2. Cherchez un fichier nommé `.env.local`
   - S'il n'existe pas, créez-le (fichier texte, nommé exactement `.env.local`)
3. Ajoutez cette ligne dans le fichier :

```
NEXT_PUBLIC_GOOGLE_TRANSLATE_API_KEY=VOTRE_CLE_ICI
```

Remplacez `VOTRE_CLE_ICI` par la clé copiée à l'étape 4.

4. Sauvegardez le fichier

**Exemple :**
```
NEXT_PUBLIC_GOOGLE_TRANSLATE_API_KEY=AIzaSyB1234567890abcdefghijklmnopqrstuv
```

### Étape 7 : Redémarrer le site

Après avoir ajouté la clé, il faut redémarrer le site pour qu'il la prenne en compte :

- Si vous êtes en **développement local** : arrêtez le serveur (Ctrl+C dans le terminal) puis relancez `npm run dev`
- Si le site est en **production** : relancez le déploiement Docker

---

# 📊 Résumé : Qui fait quoi ?

| Tâche | Qui | Quand | Comment |
|-------|-----|-------|---------|
| Traduire les menus/boutons | Traducteurs humains (bénévoles) | Une seule fois + corrections | Modifier les fichiers JSON |
| Écrire les événements | Admins de l'association | À chaque événement | Écrire en français dans Strapi |
| Traduction des événements | Google (automatique) | À chaque visite | Rien à faire, c'est automatique |
| Obtenir la clé Google | Le stagiaire/développeur | Une seule fois | Suivre les étapes ci-dessus |

---

# ❓ Questions fréquentes

### "La traduction automatique est-elle bonne ?"

Pour des textes courts (titres d'événements, descriptions courtes), Google Translate est **correct**. Pour des langues comme l'anglais, l'espagnol, le portugais et l'arabe, c'est **très bon**. Pour le Tigrinya et le Pashto, la qualité peut être **moyenne** — mais c'est mieux que pas de traduction du tout.

### "Ça coûte combien ?"

- Traduction statique (fichiers JSON) → **gratuit** (c'est du travail humain bénévole)
- Google Cloud Translation → **gratuit** jusqu'à 500 000 caractères par mois
  - Un événement typique = ~200 caractères
  - 50 événements × 6 langues = 60 000 caractères = **très loin de la limite**
  - Au-delà : 20$ pour 1 million de caractères (très peu probable pour l'association)

### "Le visiteur peut-il changer de langue ?"

Oui ! En haut de la barre latérale (sidebar), il y a un **sélecteur de langue** avec un globe 🌐. Le visiteur clique dessus et choisit sa langue. Le choix est **sauvegardé** : s'il revient le lendemain, le site sera toujours dans sa langue.

### "Le site parle aussi à voix haute ?"

Oui ! À côté du sélecteur de langue, il y a un bouton **"🔊 Audio ON / 🔇 Audio OFF"**. Quand il est activé, le site **lit le texte à voix haute** quand le visiteur passe sa souris dessus. La voix est **dans la langue choisie** (voix française, anglaise, arabe, etc.).

### "Que se passe-t-il si Google est en panne ?"

Le site continue de fonctionner. Le contenu dynamique (événements) sera simplement affiché **en français** (la langue originale), sans traduction automatique.

### "Comment savoir si la clé Google fonctionne ?"

Changez la langue du site (ex: Anglais) et regardez si les événements/actualités sont affichés en anglais. Si oui, ça marche. Si le contenu reste en français, vérifiez la clé dans `.env.local`.
