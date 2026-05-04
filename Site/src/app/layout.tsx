import React from 'react';
import '../styles/globals.css';
import { Inter } from 'next/font/google';
import Sidebar from '../components/Sidebar';
import StructuredData from '../components/StructuredData';
import ClientProviders from '../components/ClientProviders';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: {
    default: 'Abbeville Solidaire - Association d\'aide aux migrants et personnes en difficulté',
    template: '%s | Abbeville Solidaire'
  },
  description: 'Association d\'accueil et d\'accompagnement des personnes migrantes à Abbeville. Cours de français, permanences, ateliers et soutien aux exilés en Picardie.',
  keywords: [
    'abbeville', 'solidaire', 'exilés', 'association', 'accueil', 'accompagnement', 
    'migrants', 'réfugiés', 'cours français', 'permanences', 'picardie', 'somme',
    'aide humanitaire', 'insertion', 'intégration', 'bénévolat'
  ],
  authors: [{ name: 'Abbeville Solidaire' }],
  creator: 'Abbeville Solidaire',
  publisher: 'Abbeville Solidaire',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://abbeville-solidaire.fr'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://abbeville-solidaire.fr',
    title: 'Abbeville Solidaire - Association d\'aide aux migrants',
    description: 'Association d\'accueil et d\'accompagnement des personnes migrantes à Abbeville. Cours de français, permanences et ateliers.',
    siteName: 'Abbeville Solidaire',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abbeville Solidaire - Association d\'aide aux migrants',
    description: 'Association d\'accueil et d\'accompagnement des personnes migrantes à Abbeville.',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:ital,wght@0,400;0,600;0,700;1,400&family=Open+Sans+Condensed:wght@300;700&display=swap"
          rel="stylesheet"
        />
        {/* Fonts for Tigrinya and Arabic/Pashto scripts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        <ClientProviders>
          <StructuredData />
          <div className="main-container">
            <Sidebar />
            <main className="content-wrapper">
              <div className="content-inner">
                {children}
              </div>
            </main>
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}
