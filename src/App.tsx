import React, { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { LanguageProvider } from './components/LanguageProvider';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedStays from './components/FeaturedStays';
import GeneratorRange from './components/GeneratorRange';
import Services from './components/Services';
import ServicesWeOfferHome from './components/ServicesWeOfferHome';
import Activities from './components/Activities';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ServicesPage from './ServicesPage';
import AboutUsPage from './AboutUsPage';
import ContactUsPage from './ContactUsPage';
import BookingPage from './BookingPage';
import CheckoutPage from './CheckoutPage';
import PaymentCompletedPage from './PaymentCompletedPage';
import ProfilePage from './ProfilePage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import TermsConditionsPage from './TermsConditionsPage';
import CookiePolicyPage from './CookiePolicyPage';
import CancellationPolicyPage from './CancellationPolicyPage';
import GeneratorDetail5kVA from './components/generator/GeneratorDetail5kVA';
import GeneratorDetail30kVA from './components/generator/GeneratorDetail30kVA';
import GeneratorDetail65kVA from './components/generator/GeneratorDetail65kVA';
import GeneratorRangePage from './GeneratorRangePage';
import EnhancedLiveChatWidget from './components/EnhancedLiveChatWidget';
import DashboardPage from './DashboardPage';
import BulkBookingPage from './BulkBookingPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'about' | 'contact' | 'booking' | 'checkout' | 'payment-completed' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation' | 'generator-range' | 'generator-5kva' | 'generator-30kva' | 'generator-65kva' | 'dashboard' | 'bulk-booking'>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Mock authentication state

  const handleAuthToggle = () => {
    setIsAuthenticated(!isAuthenticated);
  };

  // Determine user role and chat context based on page and auth state
  const getChatContext = () => {
    // Mock user data - in real app this would come from auth/user context
    const userName = isAuthenticated ? 'Anuj Kumar' : 'Guest';
    const userRole: 'technician' | 'manager' | null = isAuthenticated ? 'manager' : null;
    
    // Mock booking data - check if user has active booking that needs extension
    const currentBooking = isAuthenticated && currentPage === 'dashboard' ? {
      endTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
      requiresExtension: true
    } : undefined;

    return { userName, userRole, currentBooking };
  };

  const chatContext = getChatContext();

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
          {/* Demo Auth Toggle Indicator (hidden in production) */}
          {isAuthenticated && (
            <div className="fixed top-4 right-4 z-50 bg-emerald-600 text-white px-3 py-1.5 rounded-full text-xs shadow-lg">
              ✓ Authenticated
            </div>
          )}
          
          {/* Render Current Page */}
          {currentPage === 'home' ? (
            <>
              <Header onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
              <Hero onNavigate={setCurrentPage} />
              <GeneratorRange onNavigate={setCurrentPage} />
              <Services />
              <ServicesWeOfferHome />
              <Activities />
              <FeaturedStays onNavigate={setCurrentPage} />
              <WhyChooseUs />
              <Testimonials />
              <Blog />
              <FAQ />
              <Newsletter />
              <Footer onNavigate={setCurrentPage} />
            </>
          ) : currentPage === 'services' ? (
            <ServicesPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'about' ? (
            <AboutUsPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'contact' ? (
            <ContactUsPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'booking' ? (
            <BookingPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'checkout' ? (
            <CheckoutPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'payment-completed' ? (
            <PaymentCompletedPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'profile' ? (
            <ProfilePage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'privacy' ? (
            <PrivacyPolicyPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'terms' ? (
            <TermsConditionsPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'cookies' ? (
            <CookiePolicyPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'cancellation' ? (
            <CancellationPolicyPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'generator-range' ? (
            <GeneratorRangePage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'generator-5kva' ? (
            <GeneratorDetail5kVA onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'generator-30kva' ? (
            <GeneratorDetail30kVA onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'generator-65kva' ? (
            <GeneratorDetail65kVA onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : currentPage === 'bulk-booking' ? (
            <BulkBookingPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          ) : (
            <DashboardPage onNavigate={setCurrentPage} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={handleAuthToggle} />
          )}
          <EnhancedLiveChatWidget 
            userName={chatContext.userName}
            userRole={chatContext.userRole}
            currentBooking={chatContext.currentBooking}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}