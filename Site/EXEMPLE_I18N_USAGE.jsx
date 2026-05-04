import { useTranslation } from 'next-i18next';

/**
 * EXEMPLE: Comment utiliser i18n pour les changements de langue
 * 
 * Quand l'utilisateur change la langue:
 * - FR: Tous les textes viennent de fr.json
 * - EN: Tous les textes viennent de en.json
 * 
 * C'est AUTOMATIQUE - pas besoin de recharger la page!
 */

export default function HomePageWithI18n() {
  const { t, i18n } = useTranslation();

  return (
    <>
      {/* === NAVIGATION === */}
      <nav>
        <a href="/">{t('nav.home')}</a>
        {/* 
          FR: "Accueil" 
          EN: "Home"
        */}
        
        <a href="/about">{t('nav.about')}</a>
        {/* 
          FR: "Qui sommes-nous" 
          EN: "About Us"
        */}
        
        <a href="/activities">{t('nav.activities')}</a>
        {/* 
          FR: "Nos activités" 
          EN: "Our Activities"
        */}
      </nav>

      {/* === CHANGER LA LANGUE === */}
      <select onChange={(e) => i18n.changeLanguage(e.target.value)}>
        <option value="fr">🇫🇷 Français</option>
        <option value="en">🇬🇧 English</option>
      </select>

      {/* === HERO SECTION === */}
      <h1>{t('home.hero.title')}</h1>
      {/* 
        FR: "Abbeville Solidaire"
        EN: "Abbeville Solidaire"
      */}

      <blockquote>{t('home.hero.quote')}</blockquote>
      {/* 
        FR: "« Personne ne quitte son pays au péril de sa vie sans raisons extrêmement graves »"
        EN: "\"No one leaves their country in peril of their life without extremely serious reasons\""
      */}

      {/* === VALUES SECTION === */}
      <section>
        <h2>{t('home.values.section_title')}</h2>
        {/* 
          FR: "Nos valeurs"
          EN: "Our Values"
        */}

        <div className="values-grid">
          <div className="value-card">
            <h3>{t('home.values.solidarity.title')}</h3>
            {/* 
              FR: "Solidarité"
              EN: "Solidarity"
            */}
            
            <p>{t('home.values.solidarity.description')}</p>
            {/* 
              FR: "Nous ne voulons laisser personne..."
              EN: "We do not want to leave anyone..."
            */}
          </div>

          <div className="value-card">
            <h3>{t('home.values.humanity.title')}</h3>
            {/* 
              FR: "Sensibilité humaine"
              EN: "Human Sensitivity"
            */}
            
            <p>{t('home.values.humanity.description')}</p>
          </div>

          <div className="value-card">
            <h3>{t('home.values.dignity.title')}</h3>
            {/* 
              FR: "Respect de la dignité"
              EN: "Respect for Dignity"
            */}
            
            <p>{t('home.values.dignity.description')}</p>
          </div>
        </div>
      </section>

      {/* === CONTACT INFO === */}
      <footer>
        <p>{t('common.email')}: {t('common.email')}</p>
        {/* 
          FR: "Email: abbevillesolidaire@hotmail.com"
          EN: (same)
        */}
        
        <p>{t('common.phone')}: +33 (0)3 22 31 50 04</p>
        {/* 
          FR: "Téléphone: ..."
          EN: "Phone: ..."
        */}
        
        <p>{t('common.address')}</p>
        {/* 
          FR: "5, rue aux Pareurs, 80100 Abbeville"
          EN: (same)
        */}
      </footer>
    </>
  );
}
