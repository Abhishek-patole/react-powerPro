import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

interface FooterProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation') => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 transition-colors relative z-10">
      <div className="border-t border-gray-800 dark:border-gray-700"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg"></div>
              <span className="text-xl text-white">PowerPro</span>
            </div>
            <p className="text-gray-400 dark:text-gray-500 leading-relaxed mb-4">
              Your trusted partner for reliable power generation solutions. Serving industries worldwide with quality and excellence.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#booking" 
                  onClick={(e) => handleNavClick(e, 'booking')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  {t('servicesPage.getQuote')}
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  {t('common.contactUs')}
                </a>
              </li>
              <li><a href="#" className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors">Support Center</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white text-lg mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#privacy" 
                  onClick={(e) => handleNavClick(e, 'privacy')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a 
                  href="#terms" 
                  onClick={(e) => handleNavClick(e, 'terms')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  {t('footer.terms')}
                </a>
              </li>
              <li>
                <a 
                  href="#cookies" 
                  onClick={(e) => handleNavClick(e, 'cookies')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  {t('footer.cookies')}
                </a>
              </li>
              <li>
                <a 
                  href="#cancellation" 
                  onClick={(e) => handleNavClick(e, 'cancellation')}
                  className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                >
                  Warranty Policy
                </a>
              </li>
              <li><a href="#" className="hover:text-emerald-400 dark:hover:text-emerald-300 transition-colors">Help Center</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg mb-4">{t('common.contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>456 Industrial Blvd<br />Houston, TX 77002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                <span>+1 (800) 555-POWER</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                <span>sales@powerpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 dark:border-gray-900 text-center text-gray-400 dark:text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} PowerPro Generators. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
