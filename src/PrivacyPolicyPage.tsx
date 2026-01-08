import React from 'react';
import Header from './components/Header';
import PolicyBanner from './components/policy/PolicyBanner';
import PrivacyContent from './components/policy/PrivacyContent';
import Footer from './components/Footer';

interface PrivacyPolicyPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function PrivacyPolicyPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <PolicyBanner 
        title="Privacy Policy"
        subtitle="Your privacy is important to us. Learn how we collect, use, and protect your personal information."
        lastUpdated="December 12, 2025"
      />
      <PrivacyContent />
      <Footer />
    </div>
  );
}