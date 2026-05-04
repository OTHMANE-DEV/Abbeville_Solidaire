import Script from 'next/script';

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Abbeville Solidaire",
    "alternateName": "Association Abbeville Solidaire",
    "url": "https://abbeville-solidaire.fr",
    "logo": "https://abbeville-solidaire.fr/images/logo.png",
    "description": "Association d'accueil et d'accompagnement des personnes migrantes à Abbeville. Cours de français, permanences, ateliers et soutien aux exilés.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abbeville",
      "addressRegion": "Picardie",
      "postalCode": "80100",
      "addressCountry": "FR"
    },
    "areaServed": {
      "@type": "City",
      "name": "Abbeville"
    },
    "knowsAbout": [
      "Aide aux migrants",
      "Cours de français",
      "Accompagnement social",
      "Intégration",
      "Aide humanitaire"
    ],
    "sameAs": [
      "https://abbeville-solidaire.fr"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Abbeville Solidaire",
    "url": "https://abbeville-solidaire.fr",
    "description": "Site officiel de l'association Abbeville Solidaire",
    "inLanguage": "fr-FR",
    "publisher": {
      "@type": "Organization",
      "name": "Abbeville Solidaire"
    }
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}