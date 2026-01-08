import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1636867759143-c28c1e909bd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZ2VuZXJhdG9yJTIwcG93ZXJ8ZW58MXx8fHwxNzY1NTU2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Power Solutions",
    title: "Generator Products",
    subtitle: "Built for Reliability",
    description: "From consultation to installation, we provide end-to-end power solutions that keep your operations running smoothly and ensure uninterrupted performance.",
    button1: "Browse Products",
    button2: "Request Quote"
  },
  {
    image: "https://images.unsplash.com/photo-1666191283855-e923f55d27a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0b3IlMjBpbnN0YWxsYXRpb24lMjBmYWNpbGl0eXxlbnwxfHx8fDE3NjU1NTc1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Expert Installation",
    title: "Professional Setup",
    subtitle: "& Maintenance Services",
    description: "Our certified technicians ensure seamless installation and provide comprehensive maintenance services to maximize your generator's performance and longevity.",
    button1: "View Services",
    button2: "Schedule Installation"
  },
  {
    image: "https://images.unsplash.com/photo-1738918922725-d70c666ddccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHBsYW50JTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NTU1NzU1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Industrial Grade",
    title: "Heavy-Duty Power",
    subtitle: "For Large Operations",
    description: "High-capacity generators engineered for industrial applications, delivering consistent power output to support your mission-critical operations around the clock.",
    button1: "Explore Models",
    button2: "Get Consultation"
  },
  {
    image: "https://images.unsplash.com/photo-1759830337357-29c472b6746c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwZXF1aXBtZW50JTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NjU1NDg5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Smart Technology",
    title: "Advanced Monitoring",
    subtitle: "& Control Systems",
    description: "State-of-the-art monitoring systems with real-time diagnostics and remote management capabilities to ensure optimal performance and prevent downtime.",
    button1: "Learn More",
    button2: "Request Demo"
  }
];

interface ServicesBannerProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation' | 'generator-range' | 'generator-5kva' | 'generator-30kva' | 'generator-65kva') => void;
}

export default function ServicesBanner({ onNavigate }: ServicesBannerProps) {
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
      className="relative h-[60vh] min-h-[500px] flex items-center justify-center bg-gray-900 dark:bg-black overflow-hidden"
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
                <br />
                {slide.subtitle}
              </h1>
              <p className="text-white/90 dark:text-white/80 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => onNavigate && onNavigate('generator-range')}
                  className="px-8 py-3.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all hover:shadow-lg"
                >
                  Explore Generators
                </button>
                <button className="px-8 py-3.5 bg-white dark:bg-gray-200 text-gray-900 dark:text-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-300 transition-all">
                  {slide.button2}
                </button>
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