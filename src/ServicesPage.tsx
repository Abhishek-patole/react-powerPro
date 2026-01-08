import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ServicesBanner from './components/services/ServicesBanner';
import ServicesWeOffer from './components/services/ServicesWeOffer';
import ServiceWhyChooseUs from './components/services/ServiceWhyChooseUs';
import Features from './components/services/Features';
import IndustriesWeServe from './components/services/IndustriesWeServe';
import SuccessStory from './components/services/SuccessStory';
import ReadyToStart from './components/services/ReadyToStart';
import ServicesFAQ from './components/services/ServicesFAQ';

interface ServicesPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'profile') => void;
  currentPage?: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'profile';
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function ServicesPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      <ServicesBanner onNavigate={onNavigate} />
      <ServicesWeOffer />
      <ServiceWhyChooseUs />
      <Features />
      <IndustriesWeServe />
      <SuccessStory />
      <ReadyToStart />
      <ServicesFAQ />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}