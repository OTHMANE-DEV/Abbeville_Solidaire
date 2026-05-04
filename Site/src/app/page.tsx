'use client';

import React, { useEffect, useState } from 'react';
import { strapiService, ActualiteItem, getLocalizedActualite } from '@/lib/strapi-service';
import { useTranslation } from '@/lib/i18n-context';
import './activites/activites.css'; // Import CSS for photo-grid styles

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <>
      {/* Section héro avec logo et accroche */}
      <section className="fade-in mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-color mb-8 tracking-tight">
            {t.home.hero.title}
          </h1>
          <div className="max-w-5xl mx-auto">
            <blockquote className="text-xl md:text-2xl italic text-text-light leading-relaxed mb-8 px-6">
              {t.home.hero.quote}
            </blockquote>
          </div>
          <div className="mt-8 p-6 card hover-lift">
            <div className="w-full max-w-4xl mx-auto image-container">
              <img 
                src="/1- Accueil/Page d'accueil.jpg" 
                alt={t.home.hero.image_alt}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="slide-in-left mb-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-color mb-4">{t.home.values.section_title}</h2>
          <div className="w-24 h-1 bg-orange-color mx-auto rounded"></div>
        </div>
        <div className="grid grid-3 gap-8">
          <div className="card hover-lift animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h3 className="text-xl font-semibold mb-4 text-primary-color text-center">
              {t.home.values.solidarity.title}
            </h3>
            <p className="text-text-light text-center leading-relaxed">
              {t.home.values.solidarity.description}
            </p>
          </div>
          <div className="card hover-lift animate-fade-in" style={{animationDelay: '0.6s'}}>
            <h3 className="text-xl font-semibold mb-4 text-primary-color text-center">
              {t.home.values.humanity.title}
            </h3>
            <p className="text-text-light text-center leading-relaxed">
              {t.home.values.humanity.description}
            </p>
          </div>
          <div className="card hover-lift animate-fade-in" style={{animationDelay: '1s'}}>
            <h3 className="text-xl font-semibold mb-4 text-primary-color text-center">
              {t.home.values.dignity.title}
            </h3>
            <p className="text-text-light text-center leading-relaxed">
              {t.home.values.dignity.description}
            </p>
          </div>
        </div>
      </section>

      {/* Notre actualité (issue de Strapi, accueil=true) */}
      <ActualiteAccueilSection />
    </>
  );
}

function ActualiteAccueilSection() {
  const { t, locale } = useTranslation();
  const [actualite, setActualite] = useState<ActualiteItem | null>(null);

  useEffect(() => {
    async function fetchActualite() {
      const res = await strapiService.getActualitesAccueil();
      if (res && res.data && res.data.length > 0) {
        setActualite(res.data[0]);
      }
    }
    fetchActualite();
  }, [locale]);

  if (!actualite) return null;

  // Composant pour gérer automatiquement la grille de photos (copié de ActivitesWithStrapi)
  const PhotoGrid = ({ images, altBase }: { 
    images: string[]; 
    altBase: string;
  }) => {
    if (!images || images.length === 0) return null;

    let gridClass = 'photo-grid ';
    if (images.length === 1) gridClass += 'single';
    else if (images.length === 2) gridClass += 'double';
    else if (images.length === 3) gridClass += 'triple';
    else gridClass += 'multiple';

    return (
      <div className={gridClass}>
        {images.map((src, index) => (
          <img 
            key={index}
            src={src} 
            alt={`${altBase} ${index + 1}`}
          />
        ))}
      </div>
    );
  };

  const BCP47: Record<string, string> = {
    fr: 'fr-FR', en: 'en-GB', es: 'es-ES', ar: 'ar-SA',
    pt: 'pt-PT', ti: 'ti-ET', ps: 'ps-AF',
  };
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString(BCP47[locale] ?? 'fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  };

  const { titre, description } = getLocalizedActualite(actualite, locale);

  return (
    <section className="slide-in-right mb-12">
      <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-color mb-4">{t.home.news.section_title}</h2>
        <div className="w-24 h-1 bg-orange-color mx-auto rounded"></div>
      </div>
      
      <div className="event-item">
        <div className="event-date">
          {formatDate(actualite.Date)}
        </div>
        <h4 className="event-title">{titre}</h4>
        <div className="event-content">
          <p>{description}</p>
        </div>
        <PhotoGrid 
          images={strapiService.getImageUrls(actualite.Photos)}
          altBase={titre}
        />
      </div>
    </section>
  );
}
