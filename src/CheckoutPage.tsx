import React from 'react';
import Header from './components/Header';
import CheckoutDetails from './components/checkout/CheckoutDetails';
import Footer from './components/Footer';

interface CheckoutPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function CheckoutPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: CheckoutPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <CheckoutDetails onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}