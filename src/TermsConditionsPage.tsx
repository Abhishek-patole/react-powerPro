import React from 'react';
import Header from './components/Header';
import PolicyBanner from './components/policy/PolicyBanner';
import TermsContent from './components/policy/TermsContent';
import Footer from './components/Footer';

interface TermsConditionsPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function TermsConditionsPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: TermsConditionsPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <PolicyBanner 
        title="Terms & Conditions"
        subtitle="Please read these terms and conditions carefully before using our services."
        lastUpdated="December 12, 2025"
      />
      <TermsContent />
      <Footer />
    </div>
  );
}