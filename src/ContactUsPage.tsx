import React from 'react';
import Header from './components/Header';
import ContactBanner from './components/contact/ContactBanner';
import ContactDetails from './components/contact/ContactDetails';
import Footer from './components/Footer';

interface ContactUsPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function ContactUsPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: ContactUsPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <ContactBanner />
      <ContactDetails />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}