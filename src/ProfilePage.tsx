import React from 'react';
import Header from './components/Header';
import ProfileDetails from './components/profile/ProfileDetails';
import Footer from './components/Footer';

interface ProfilePageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function ProfilePage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <ProfileDetails />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}