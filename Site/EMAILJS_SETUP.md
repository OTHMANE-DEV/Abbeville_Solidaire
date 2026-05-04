# 📧 Configuration EmailJS pour le formulaire de contact

## 🚀 Étapes de configuration

### 1. Créer un compte EmailJS
1. Allez sur https://www.emailjs.com/
2. Cliquez sur "Sign Up" et créez un compte gratuit
3. Vérifiez votre email

### 2. Configurer un service email
1. Dans le dashboard EmailJS, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez votre fournisseur email (Gmail, Outlook, etc.)
4. Suivez les instructions pour connecter votre compte
5. Notez votre **SERVICE_ID**  service_dbi7vum

### 3. Créer un template d'email
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

```
Subject: Message de {{from_name}} depuis le site Abbeville Solidaire

Bonjour,

Vous avez reçu un nouveau message depuis le site web Abbeville Solidaire :

---
Nom complet: {{from_name}}
Email de contact: {{from_email}}

Message:
{{message}}
---

Ce message a été envoyé automatiquement depuis le formulaire de contact du site web.
Vous pouvez répondre directement à l'adresse: {{from_email}}

Cordialement,
Système de contact automatique
```

4. Configurez :
   - **To Email**: `abbevillesolidaire@hotmail.com`
   - **From Name**: `{{from_name}}`
   - **Reply To**: `{{from_email}}`
5. Sauvegardez et notez votre **TEMPLATE_ID**
{{from_email}}
### 4. Récupérer la clé publique
1. Allez dans "Account" > "General"
2. Trouvez votre **Public Key** (commence par "user_...")

### 5. Configurer les variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=votre_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=votre_template_id  
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=votre_public_key
```

### 6. Alternative : Configuration directe

Si vous préférez, modifiez directement le fichier `src/lib/emailjs-config.ts` :

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'votre_service_id',
  TEMPLATE_ID: 'votre_template_id',
  PUBLIC_KEY: 'votre_public_key',
  TO_EMAIL: 'abbevillesolidaire@hotmail.com'
};
```

## ✅ Test

Une fois configuré :
1. Redémarrez le serveur de développement
2. Allez sur la page contact
3. Remplissez le formulaire et envoyez
4. Vérifiez que l'email arrive sur `abbevillesolidaire@hotmail.com`

## 💰 Limite gratuite

EmailJS offre **200 emails/mois** gratuitement, ce qui devrait être largement suffisant pour un site associatif.

## 🔧 Dépannage

Si ça ne fonctionne pas :
1. Vérifiez la console du navigateur pour les erreurs
2. Vérifiez que tous les IDs sont corrects
3. Assurez-vous que le service email est bien activé
4. Testez le template directement dans EmailJS

## 📞 Mode simulation

Tant que EmailJS n'est pas configuré, le formulaire fonctionne en mode simulation :
- Les données sont loggées dans la console
- Un message de succès s'affiche
- Aucun email n'est réellement envoyé
