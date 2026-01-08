import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1636218685495-8f6545aadb71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    badge: "Established 1995",
    title: "Powering Industries,",
    subtitle: "Building Trust",
    description: "For nearly three decades, we've been dedicated to transforming the power generation industry through innovation, excellence, and unwavering commitment to our clients.",
    stats: [
      { value: "500+", label: "Installations" },
      { value: "28+", label: "Years Experience" },
      { value: "99.9%", label: "Uptime Achieved" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1606337321936-02d1b1a4d5ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlYW0lMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc2NTU1NzY4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Expert Team",
    title: "Industry-Leading",
    subtitle: "Professionals",
    description: "Our dedicated team of certified engineers and technicians brings decades of combined experience to deliver exceptional power solutions tailored to your needs.",
    stats: [
      { value: "150+", label: "Certified Engineers" },
      { value: "24/7", label: "Support Available" },
      { value: "100%", label: "Client Satisfaction" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1764114909312-c27b89ec7223?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWN0b3J5JTIwd29ya2VycyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY1NTU3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Innovation Driven",
    title: "Cutting-Edge",
    subtitle: "Technology",
    description: "We leverage the latest advancements in power generation technology to provide efficient, reliable, and sustainable energy solutions for modern industries.",
    stats: [
      { value: "50+", label: "Patents Held" },
      { value: "15+", label: "R&D Engineers" },
      { value: "95%", label: "Energy Efficiency" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1739599211500-74e04a9ca175?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjaWxpdHklMjBtb2Rlcm58ZW58MXx8fHwxNzY1NTU3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Global Presence",
    title: "Worldwide",
    subtitle: "Operations",
    description: "From local communities to international markets, our global reach enables us to serve diverse industries across multiple continents with excellence.",
    stats: [
      { value: "45+", label: "Countries Served" },
      { value: "200+", label: "Service Locations" },
      { value: "1M+", label: "Operating Hours" }
    ]
  }
];

interface AboutBannerProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'privacy' | 'terms' | 'cookies' | 'cancellation' | 'generator-range' | 'generator-5kva' | 'generator-30kva' | 'generator-65kva') => void;
}

export default function AboutBanner({ onNavigate }: AboutBannerProps) {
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
      className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden"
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button 
                  onClick={() => onNavigate && onNavigate('generator-range')}
                  className="px-8 py-3.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all hover:shadow-lg"
                >
                  Explore Generators
                </button>
                <button 
                  onClick={() => onNavigate && onNavigate('contact')}
                  className="px-8 py-3.5 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white hover:text-gray-900 transition-all"
                >
                  Get Quote
                </button>
              </div>
              <div className="flex flex-wrap gap-8 justify-center text-white">
                {slide.stats.map((stat, statIndex) => (
                  <div key={statIndex} className="text-center">
                    <div className="text-4xl mb-1">{stat.value}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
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