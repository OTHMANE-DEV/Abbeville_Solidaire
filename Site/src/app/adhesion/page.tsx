'use client';

import Layout from '@/components/Layout';
import { Download, Heart, Users } from 'lucide-react';
import { useTranslation } from '@/lib/i18n-context';

export default function AdhesionPage() {
  const { t } = useTranslation();
  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '2rem',
          color: '#8B4513'
        }}>
          {t.nav.membership}
        </h1>
        
        <div style={{
          backgroundColor: 'rgba(255, 247, 237, 0.95)',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 133, 51, 0.2)',
          padding: '3rem 2rem',
          textAlign: 'center',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <Heart size={32} style={{ color: '#FF8533' }} />
            <Users size={32} style={{ color: '#FF8533' }} />
          </div>

          <h2 style={{
            fontSize: 'clamp(1.25rem, 4vw, 1.75rem)',
            fontWeight: '700',
            color: '#8B4513',
            marginBottom: '1.5rem',
            lineHeight: '1.3'
          }}>
          {(t as any).membership.headline}
          </h2>
          
          <a 
            href="/7- Adhérer/Bulletin d'adhésion 2024.pdf"
            download="Bulletin_Adhesion_2024_Abbeville_Solidaire.pdf"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              backgroundColor: '#FF8533',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.125rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(255, 133, 51, 0.3)',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#E6751A';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 133, 51, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#FF8533';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 133, 51, 0.3)';
            }}
          >
            <Download size={20} />
            {(t as any).membership.download_form}
          </a>
        </div>

        {/* Informations supplémentaires */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '1rem',
          border: '1px solid rgba(0, 0, 0, 0.1)',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#8B4513',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {(t as any).membership.why_join}
          </h3>
          
          <div style={{
            display: 'grid',
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(255, 247, 237, 0.5)',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #FF8533'
            }}>
              <h4 style={{
                fontWeight: '600',
                color: '#8B4513',
                marginBottom: '0.5rem'
              }}>
                {(t as any).membership.benefit1_title}
              </h4>
              <p style={{
                color: '#6b7280',
                margin: '0',
                lineHeight: '1.5'
              }}>
                {(t as any).membership.benefit1_desc}
              </p>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(255, 247, 237, 0.5)',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #FF8533'
            }}>
              <h4 style={{
                fontWeight: '600',
                color: '#8B4513',
                marginBottom: '0.5rem'
              }}>
                {(t as any).membership.benefit2_title}
              </h4>
              <p style={{
                color: '#6b7280',
                margin: '0',
                lineHeight: '1.5'
              }}>
                {(t as any).membership.benefit2_desc}
              </p>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(255, 247, 237, 0.5)',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #FF8533'
            }}>
              <h4 style={{
                fontWeight: '600',
                color: '#8B4513',
                marginBottom: '0.5rem'
              }}>
                {(t as any).membership.benefit3_title}
              </h4>
              <p style={{
                color: '#6b7280',
                margin: '0',
                lineHeight: '1.5'
              }}>
                {(t as any).membership.benefit3_desc}
              </p>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(255, 247, 237, 0.5)',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #FF8533'
            }}>
              <h4 style={{
                fontWeight: '600',
                color: '#8B4513',
                marginBottom: '0.5rem'
              }}>
                {(t as any).membership.benefit4_title}
              </h4>
              <p style={{
                color: '#6b7280',
                margin: '0',
                lineHeight: '1.5'
              }}>
                {(t as any).membership.benefit4_desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
