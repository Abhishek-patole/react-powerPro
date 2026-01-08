import React, { useState, useEffect } from 'react';
import { Clock, Mail, Phone, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjBzdXBwb3J0fGVufDF8fHx8MTc2NTUxMjA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "We're Here to Help",
    title: "Get in Touch",
    description: "Have questions or ready to power your operations? Our team is here to assist you 24/7. We'd love to hear from you!",
    contactInfo: [
      { icon: Phone, text: "+1 (800) 555-POWER" },
      { icon: Mail, text: "sales@powerpro.com" },
      { icon: Clock, text: "24/7 Support" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1765020553734-2c050ddb9494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzY1NDcxNDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Expert Consultation",
    title: "Schedule a Meeting",
    description: "Book a free consultation with our power solutions experts to discuss your specific requirements and find the perfect generator for your needs.",
    contactInfo: [
      { icon: Phone, text: "+1 (800) 555-POWER" },
      { icon: Mail, text: "consult@powerpro.com" },
      { icon: Clock, text: "Mon-Fri 8AM-6PM" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1761818645908-25523b8df309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjByZWNlcHRpb24lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY1NTU3ODE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Visit Our Showroom",
    title: "Experience Our Products",
    description: "Visit our state-of-the-art showroom to see our generators in action and meet our knowledgeable team in person for hands-on demonstrations.",
    contactInfo: [
      { icon: Phone, text: "+1 (800) 555-POWER" },
      { icon: Mail, text: "showroom@powerpro.com" },
      { icon: Clock, text: "Mon-Sat 9AM-5PM" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1666558889375-798fa96b559a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobmljYWwlMjBzdXBwb3J0JTIwdGVhbXxlbnwxfHx8fDE3NjU1NTc4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Technical Support",
    title: "24/7 Service Support",
    description: "Our dedicated technical support team is available around the clock to assist with any service requests, troubleshooting, or emergency situations.",
    contactInfo: [
      { icon: Phone, text: "+1 (800) 555-TECH" },
      { icon: Mail, text: "support@powerpro.com" },
      { icon: Clock, text: "Always Available" }
    ]
  }
];

export default function ContactBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  return (
    <section 
      className="relative h-[60vh] min-h-[450px] flex items-center justify-center overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover opacity-90 dark:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 dark:from-black/80 dark:via-black/70 dark:to-black/80"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-block px-4 py-2 bg-emerald-600/90 dark:bg-emerald-700/90 text-white rounded-full mb-6 text-sm">
                {slide.badge}
              </div>
              <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-white/90 dark:text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
                {slide.description}
              </p>

              {/* Quick Contact Info */}
              <div className="flex flex-wrap gap-6 justify-center text-white">
                {slide.contactInfo.map((info, infoIndex) => (
                  <div key={infoIndex} className="flex items-center gap-2">
                    <info.icon className="w-5 h-5" />
                    <span>{info.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 dark:bg-black/30 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-black/40 rounded-full flex items-center justify-center transition-all group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 dark:bg-black/30 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-black/40 rounded-full flex items-center justify-center transition-all group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all rounded-full ${
              index === currentSlide
                ? 'w-8 h-2 bg-emerald-500'
                : 'w-2 h-2 bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}