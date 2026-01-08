import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ReadyToStart() {
  const benefits = [
    "Free 30-day trial with full access",
    "No credit card required to start",
    "Dedicated onboarding specialist",
    "Cancel anytime, no questions asked"
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800 rounded-3xl p-8 md:p-12 lg:p-16 text-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl mb-4 leading-tight font-bold">
                Ready to Get Started?
              </h2>
              <p className="text-white/90 dark:text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
                Join hundreds of successful properties already using our platform to grow their business and delight their guests.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 max-w-3xl mx-auto">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span className="text-white/90 dark:text-white/80">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-8 py-4 bg-white dark:bg-gray-100 text-emerald-600 dark:text-emerald-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-200 transition-all flex items-center gap-2 shadow-lg group">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white/10 transition-all">
                Schedule a Demo
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-10 border-t border-white/20 text-center">
              <p className="text-white/70 dark:text-white/60 text-sm mb-4">Trusted by leading brands worldwide</p>
              <div className="flex flex-wrap justify-center gap-8 items-center">
                {['TripAdvisor', 'Booking.com', 'Expedia', 'Airbnb'].map((brand, index) => (
                  <div key={index} className="text-white/60 dark:text-white/50 text-sm">
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}