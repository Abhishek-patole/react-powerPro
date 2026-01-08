import React from 'react';
import Header from './components/Header';
import PaymentConfirmation from './components/payment/PaymentConfirmation';
import Footer from './components/Footer';

interface PaymentCompletedPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function PaymentCompletedPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: PaymentCompletedPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <PaymentConfirmation onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}