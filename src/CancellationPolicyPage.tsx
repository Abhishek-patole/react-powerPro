import React from 'react';
import Header from './components/Header';
import PolicyBanner from './components/policy/PolicyBanner';
import CancellationContent from './components/policy/CancellationContent';
import Footer from './components/Footer';

interface CancellationPolicyPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function CancellationPolicyPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: CancellationPolicyPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <PolicyBanner 
        title="Cancellation & Refund Policy"
        subtitle="Understand our booking cancellation and refund procedures."
        lastUpdated="December 12, 2025"
      />
      <CancellationContent />
      <Footer />
    </div>
  );
}