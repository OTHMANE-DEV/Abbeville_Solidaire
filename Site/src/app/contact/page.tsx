'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import Layout from '@/components/Layout';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '@/lib/emailjs-config';
import './contact.css';

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Vérifier si EmailJS est configuré
      if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
        // Mode simulation - Pour le développement
        console.log('Mode simulation - EmailJS non configuré');
        console.log('Données du formulaire:', formData);
        console.log('Email serait envoyé à:', EMAILJS_CONFIG.TO_EMAIL);
        
        // Simulation d'un délai d'envoi
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSubmitStatus('success');
      } else {
        // Mode réel - EmailJS configuré
        const result = await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          {
            from_name: `${formData.firstName} ${formData.lastName}`,
            from_email: formData.email,
            to_email: EMAILJS_CONFIG.TO_EMAIL,
            message: formData.message,
            subject: `Message de ${formData.firstName} ${formData.lastName} depuis le site web`
          },
          EMAILJS_CONFIG.PUBLIC_KEY
        );
        
        console.log('Email envoyé avec succès:', result);
        setSubmitStatus('success');
      }
      
      // Réinitialiser le formulaire en cas de succès
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="contact-container">
        <h1 className="contact-title">{t.contact.title}</h1>
        
        <div className="contact-content">
          <div className="contact-info-section">
            <div className="contact-card">
              <div className="contact-card-header">
                <Clock size={24} className="contact-icon" />
                <h2>{t.activities.permanences.title}</h2>
              </div>
              <p className="contact-description">
                {t.activities.permanences.long_description}
              </p>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <MapPin size={20} className="detail-icon" />
                <div>
                  <h4>{t.common.location}</h4>
                  <p>{t.common.address}</p>
                </div>
              </div>

              <div className="contact-detail">
                <Mail size={20} className="detail-icon" />
                <div>
                  <h4>{t.common.email}</h4>
                  <a href="mailto:abbevillesolidaire@hotmail.com" className="contact-link">
                    abbevillesolidaire@hotmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <Phone size={20} className="detail-icon" />
                <div>
                  <h4>{t.common.phone}</h4>
                  {/* Rotation hebdomadaire des numéros de contact */}
                  {(() => {
                    const contacts = [
                      { name: 'Xavier', number: '06 78 38 87 85' },
                      { name: 'Stéphanie', number: '06 52 17 38 52' },
                      { name: 'Valérie', number: '06 87 49 39 97' },
                      { name: 'Sylvaine', number: '06 09 93 88 49' },
                      { name: 'Brigitte', number: '06 70 56 00 09' },
                    ];

                    // Nombre de millisecondes dans une semaine
                    const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
                    // Déterminer l'index de la semaine courante (rotation depuis l'epoch)
                    const weekIndex = Math.floor(Date.now() / WEEK_MS) % contacts.length;
                    const current = contacts[weekIndex];

                    // Génère un href tel: au format international (+33...) si possible
                    const makeTelHref = (raw: string) => {
                      const digits = raw.replace(/\D/g, '');
                      if (digits.length === 10 && digits.startsWith('0')) {
                        return `+33${digits.slice(1)}`;
                      }
                      if (digits.startsWith('33')) return `+${digits}`;
                      return `+${digits}`;
                    };

                    const telHref = `tel:${makeTelHref(current.number)}`;

                    return (
                      <p>
                        {current.name} : <a href={telHref} className="contact-link">{current.number}</a><br />
                        <span className="phone-note">{(t.contact as any).phone_note}</span>
                      </p>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="contact-form-card">
              <h2>{(t.contact as any).send_message}</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">{(t.contact as any).first_name} *</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="firstName" 
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">{(t.contact as any).last_name} *</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="lastName" 
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">{t.common.email} *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">{(t.contact as any).message} *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={(t.contact as any).message_placeholder}
                    required
                  ></textarea>
                </div>
                
                {/* Messages de statut */}
                {submitStatus === 'success' && (
                  <div className="status-message success">
                    <CheckCircle size={20} />
                    <span>{(t.contact as any).success}</span>
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="status-message error">
                    <AlertCircle size={20} />
                    <span>{(t.contact as any).error}</span>
                  </div>
                )}
                
                <button className="submit-button" type="submit" disabled={isSubmitting}>
                  <Send size={18} />
                  {isSubmitting ? (t.contact as any).sending : (t.contact as any).send}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
