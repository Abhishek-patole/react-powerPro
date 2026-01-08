import React from 'react';
import { ArrowLeft, Award, Zap, Gauge, Volume2, Phone, Mail, MessageSquare } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';

interface GeneratorDetail65kVAProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function GeneratorDetail65kVA({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: GeneratorDetail65kVAProps) {
  return (
    <>
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Generator Range</span>
          </button>

          {/* Hero Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Image Column */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1705051278299-7e64ba21437a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWVzZWwlMjBnZW5lcmF0b3J8ZW58MXx8fHwxNzY1NjM0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="65 kVA Generator"
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-500 opacity-20"></div>
                
                {/* Capacity Badge */}
                <div className="absolute top-6 right-6 bg-white dark:bg-gray-800 rounded-full px-6 py-3 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-gray-900 dark:text-white font-semibold text-lg">65 kVA</span>
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="p-8 lg:p-12">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-full text-sm border border-emerald-200 dark:border-emerald-800">
                    Commercial Series
                  </span>
                </div>
                
                <h1 className="text-4xl text-gray-900 dark:text-white mb-4">65 kVA Generator</h1>
                
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                  Suitable for offices, restaurants, and commercial use. Provides robust three-phase power with advanced digital controls and monitoring capabilities.
                </p>

                {/* CTA Button */}
                <button className="w-full lg:w-auto px-8 py-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>

          {/* Specifications Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6">Technical Specifications</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Power Spec */}
              <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Power</p>
                <p className="text-xl text-gray-900 dark:text-white font-semibold">65 kVA</p>
              </div>

              {/* Phase Spec */}
              <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phase</p>
                <p className="text-xl text-gray-900 dark:text-white font-semibold">Three</p>
              </div>

              {/* Fuel Spec */}
              <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-4">
                  <Gauge className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Fuel</p>
                <p className="text-xl text-gray-900 dark:text-white font-semibold">Diesel</p>
              </div>

              {/* Noise Spec */}
              <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-4">
                  <Volume2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Noise</p>
                <p className="text-xl text-gray-900 dark:text-white font-semibold">Medium–High</p>
              </div>
            </div>
          </div>

          {/* Additional Features */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6">Key Features</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Commercial Grade Construction</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Heavy-duty build for demanding applications</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Digital Control Panel</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Advanced monitoring and control capabilities</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Extended Runtime</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Large capacity fuel tank for prolonged operation</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Professional Installation</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Complete setup and commissioning included</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl text-gray-900 dark:text-white mb-3">Need More Information?</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Our experts are ready to help you choose the right generator for your needs
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us</span>
              </a>
              <a
                href="mailto:support@generatorservices.com"
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>Email Us</span>
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Live Chat</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}