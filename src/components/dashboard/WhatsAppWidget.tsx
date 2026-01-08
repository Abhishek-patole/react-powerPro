import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../LanguageProvider';
import { Button } from '../ui/button';

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    // Open WhatsApp with a pre-filled message
    const phoneNumber = '1234567890'; // Replace with actual number
    const message = encodeURIComponent('Hello, I need assistance with my generator rental.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      {/* WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <div className="mb-4 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 w-72 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="text-sm mb-1">{t('dashboard.whatsapp.title')}</h4>
                <p className="text-xs text-muted-foreground">
                  {t('dashboard.whatsapp.message')}
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <Button
              onClick={handleWhatsAppClick}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              {t('dashboard.whatsapp.chatNow')}
            </Button>
          </div>
        )}
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg transition-all hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </>
  );
}
