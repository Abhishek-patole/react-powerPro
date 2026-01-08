import React from 'react';
import Header from './components/Header';
import AboutBanner from './components/about/AboutBanner';
import OurMission from './components/about/OurMission';
import OurVision from './components/about/OurVision';
import OurValue from './components/about/OurValue';
import OurHistory from './components/about/OurHistory';
import OurCoreValues from './components/about/OurCoreValues';
import ExperienceDifference from './components/about/ExperienceDifference';
import Footer from './components/Footer';

interface AboutUsPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function AboutUsPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: AboutUsPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <AboutBanner onNavigate={onNavigate} />
      <OurMission />
      <OurVision />
      <OurValue />
      <OurCoreValues />
      <OurHistory />
      <ExperienceDifference />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}