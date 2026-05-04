'use client';

import { useTranslation } from '@/lib/i18n-context';
import Layout from '@/components/Layout';
import { Building, Users, Heart, Handshake } from 'lucide-react';

export default function PartenairesPage() {
  const { t } = useTranslation();
  const partenaires = [
    { key: 'mairie', logo: '/images/logo-mairie-abbeville.png' },
    { key: 'ldh', logo: '/images/logo-ldh-abbeville.jpeg' },
    { key: 'ludotheque', logo: '/images/logo-ludotheque-prelude.jpg' },
    { key: 'apap', logo: '/images/logo-apap.jpg' },
    { key: 'afnic', logo: '/images/logo-afnic.jpg' },
    { key: 'apprentis', logo: '/images/logo-apprentis-auteuil.jpg' },
    { key: 'secours_populaire', logo: '/images/logo-secours-populaire.png' },
    { key: 'restos', logo: '/images/logo-restos-du-coeur.png' },
    { key: 'secours_catholique', logo: '/images/logo-secours-catholique.jpg' },
    { key: 'seconde_chance', logo: '/images/chance.png' },
    { key: 'beaux_arts', logo: '/images/arts.png' },
    { key: 'triopaline', logo: '/images/triopaline.jpg' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'institutionnel':
        return <Building size={20} className="text-blue-600" />;
      case 'associatif':
        return <Users size={20} className="text-green-600" />;
      case 'culturel':
        return <Heart size={20} className="text-purple-600" />;
      case 'entreprise':
        return <Handshake size={20} className="text-orange-600" />;
      default:
        return <Heart size={20} className="text-red-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'institutionnel':
        return 'rgba(59, 130, 246, 0.1)';
      case 'associatif':
        return 'rgba(34, 197, 94, 0.1)';
      case 'culturel':
        return 'rgba(147, 51, 234, 0.1)';
      case 'entreprise':
        return 'rgba(249, 115, 22, 0.1)';
      default:
        return 'rgba(239, 68, 68, 0.1)';
    }
  };

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '1rem',
          color: '#8B4513'
        }}>
          {t.nav.partners}
        </h1>
        
        <p style={{
          fontSize: 'clamp(1rem, 3vw, 1.25rem)',
          textAlign: 'center',
          color: '#6b7280',
          marginBottom: '3rem',
          maxWidth: '800px',
          margin: '0 auto 3rem auto',
          lineHeight: '1.6'
        }}>
          {(t as any).partners.subtitle}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {partenaires.map((partenaire, index) => (
            <div key={index} style={{
              backgroundColor: 'rgba(255, 247, 237, 0.95)',
              borderRadius: '1rem',
              border: '1px solid rgba(255, 133, 51, 0.2)',
              padding: '2rem',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              height: 'fit-content',
              aspectRatio: '1 / 1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }} className="hover-lift">
              
              {/* Logo agrandi */}
              <div style={{
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flex: '1'
              }}>
                <div style={{
                  width: '8rem',
                  height: '8rem',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  border: '2px solid rgba(255, 133, 51, 0.3)',
                  backgroundColor: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                }}>
                  <img 
                    src={partenaire.logo} 
                    alt={`Logo ${(t as any).partners.names[partenaire.key]}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      padding: '0.75rem'
                    }}
                    onError={(e) => {
                      // Si l'image ne charge pas, afficher une icône par défaut
                      e.currentTarget.style.display = 'none';
                      if (e.currentTarget.parentElement) {
                        e.currentTarget.parentElement.innerHTML = `
                          <div style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #6b7280; font-size: 2rem;">
                            🏢
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
              </div>

              {/* Nom seulement */}
              <h3 style={{
                fontWeight: '700',
                fontSize: '1.125rem',
                color: '#8B4513',
                margin: '0',
                lineHeight: '1.3',
                textAlign: 'center'
              }}>
                {(t as any).partners.names[partenaire.key]}
              </h3>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(255, 133, 51, 0.25) !important;
        }
      `}</style>
    </Layout>
  );
}
