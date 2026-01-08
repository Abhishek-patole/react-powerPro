import React from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import GeneratorRangeCarousel from './components/generator-range/GeneratorRangeCarousel';
import FeaturedGeneratorDetails from './components/generator-range/FeaturedGeneratorDetails';
import CompareGenerators from './components/generator-range/CompareGenerators';
import ServiceCoverage from './components/generator-range/ServiceCoverage';
import PricingPlans from './components/generator-range/PricingPlans';
import UseCaseRecommendations from './components/generator-range/UseCaseRecommendations';
import HowItWorks from './components/generator-range/HowItWorks';
import GeneratorRangeFAQ from './components/generator-range/GeneratorRangeFAQ';
import GeneratorRangeCTA from './components/generator-range/GeneratorRangeCTA';

interface GeneratorRangePageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'generator-range' | 'generator-5kva' | 'generator-30kva' | 'generator-65kva') => void;
  currentPage?: string;
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function GeneratorRangePage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: GeneratorRangePageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      
      {/* Hero Banner for Generator Range */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 dark:from-black dark:via-emerald-950 dark:to-black overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400 rounded-full"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200), 
                y: Math.random() * 400,
                opacity: 0 
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeOut"
              }}
            />
          ))}
        </div>

        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20"
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-white text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(16, 185, 129, 0.5)',
                  '0 0 40px rgba(16, 185, 129, 0.8)',
                  '0 0 20px rgba(16, 185, 129, 0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Generator Range
            </motion.span>
          </motion.h1>
          <motion.p 
            className="text-white/90 dark:text-white/80 text-lg sm:text-xl max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore our complete range of premium generators. From compact portable units to heavy-duty industrial powerhouses, find the perfect solution for your power needs.
          </motion.p>
        </div>
      </section>

      {/* 1. Generator Range */}
      <GeneratorRangeCarousel onNavigate={onNavigate} />
      
      {/* 2. Compare Generators */}
      <CompareGenerators />
      
      {/* 3. Find Your Perfect Match */}
      <UseCaseRecommendations />
      
      {/* 4. Featured Generator Details */}
      <FeaturedGeneratorDetails />
      
      {/* 5. Flexible Pricing Plans */}
      <PricingPlans />
      
      {/* 6. How It Works */}
      <HowItWorks />
      
      {/* 7. Frequently Asked Questions */}
      <GeneratorRangeFAQ />
      
      {/* 8. Ready to Get Started? */}
      <GeneratorRangeCTA />
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
}