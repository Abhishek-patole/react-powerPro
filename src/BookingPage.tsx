import React from 'react';
import Header from './components/Header';
import BookingBanner from './components/booking/BookingBanner';
import BookingDetails from './components/booking/BookingDetails';
import Footer from './components/Footer';

interface BookingPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function BookingPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: BookingPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <BookingBanner />
      <BookingDetails onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}