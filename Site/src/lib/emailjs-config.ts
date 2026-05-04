// Configuration EmailJS
// Pour configurer EmailJS, suivez ces étapes :
// 1. Allez sur https://www.emailjs.com/
// 2. Créez un compte gratuit
// 3. Créez un service email (Gmail, Outlook, etc.)
// 4. Créez un template d'email
// 5. Copiez vos clés ici

export const EMAILJS_CONFIG = {
  SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
  TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
  TO_EMAIL: 'abbevillesolidaire@hotmail.com'
};

// Template recommandé pour EmailJS :
/*
Bonjour,

Vous avez reçu un nouveau message depuis le site web Abbeville Solidaire :

Nom: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

--
Envoyé depuis le site web Abbeville Solidaire
*/
