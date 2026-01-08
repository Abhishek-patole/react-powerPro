import React from 'react';
import Header from './components/Header';
import PolicyBanner from './components/policy/PolicyBanner';
import CookieContent from './components/policy/CookieContent';
import Footer from './components/Footer';

interface CookiePolicyPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function CookiePolicyPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: CookiePolicyPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <PolicyBanner 
        title="Cookie Policy"
        subtitle="Learn about how we use cookies and similar technologies on our website."
        lastUpdated="December 12, 2025"
      />
      <CookieContent />
      <Footer />
    </div>
  );
}