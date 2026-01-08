import React, { useState, useEffect } from 'react';
import { CalendarCheck, Shield, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    badge: "Reserve Your Power Solution",
    title: "Book Generator Service",
    description: "Schedule your generator rental or service in just a few clicks. Guaranteed availability and instant confirmation.",
    features: [
      { icon: CalendarCheck, text: "Instant Confirmation" },
      { icon: Shield, text: "100% Secure" },
      { icon: CreditCard, text: "Easy Payments" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1636867759143-c28c1e909bd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZ2VuZXJhdG9yJTIwcG93ZXJ8ZW58MXx8fHwxNzY1NTU2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Flexible Rental Options",
    title: "Short or Long-Term Rentals",
    description: "Whether you need power for a day, week, month, or longer - we have flexible rental plans tailored to your project timeline.",
    features: [
      { icon: CalendarCheck, text: "Flexible Duration" },
      { icon: Shield, text: "24/7 Monitoring" },
      { icon: CreditCard, text: "No Hidden Fees" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1738918922725-d70c666ddccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHBsYW50JTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NTU1NzU1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Complete Installation",
    title: "Full-Service Setup",
    description: "Our expert technicians will deliver, install, and configure your generator system ensuring optimal performance from day one.",
    features: [
      { icon: CalendarCheck, text: "Fast Deployment" },
      { icon: Shield, text: "Professional Install" },
      { icon: CreditCard, text: "All-Inclusive Pricing" }
    ]
  },
  {
    image: "https://images.unsplash.com/photo-1467733238130-bb6846885316?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwc3lzdGVtcyUyMG1vZGVybnxlbnwxfHx8fDE3NjU1NTc5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Maintenance & Support",
    title: "Ongoing Service Plans",
    description: "Schedule preventive maintenance and service checks to keep your power systems running at peak efficiency year-round.",
    features: [
      { icon: CalendarCheck, text: "Scheduled Service" },
      { icon: Shield, text: "Priority Support" },
      { icon: CreditCard, text: "Save Up to 20%" }
    ]
  }
];

export default function BookingBanner() {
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

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-8 justify-center text-white">
                {slide.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <feature.icon className="w-5 h-5" />
                    <span>{feature.text}</span>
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