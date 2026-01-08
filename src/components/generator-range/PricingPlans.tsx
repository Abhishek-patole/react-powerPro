import React, { useState, useRef, useEffect } from 'react';
import { Check, Zap, Clock, Shield, Headphones, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const pricingPlans = [
  {
    id: 1,
    name: 'Daily Rental',
    subtitle: 'Pay As You Go',
    icon: Clock,
    description: 'Perfect for short-term events or temporary power needs',
    priceLabel: 'Starting from',
    price: '₹800',
    unit: '/day',
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Flexible rental duration',
      'Same-day delivery available',
      'Basic installation included',
      'Standard maintenance',
      '12/5 customer support',
      'Fuel not included',
    ],
    limitations: [
      'Higher per-day cost',
      'No long-term discounts',
    ]
  },
  {
    id: 2,
    name: 'Monthly Rental',
    subtitle: 'Most Popular',
    icon: Zap,
    description: 'Ideal for ongoing projects and temporary installations',
    priceLabel: 'Starting from',
    price: '₹18,000',
    unit: '/month',
    popular: true,
    gradient: 'from-emerald-500 to-teal-500',
    features: [
      'Up to 30% savings vs daily',
      'Priority delivery & setup',
      'Professional installation',
      'Weekly maintenance checks',
      '24/7 customer support',
      'Free generator replacement',
      'Remote monitoring included',
      'Fuel consultation',
    ],
    limitations: []
  },
  {
    id: 3,
    name: 'Annual Contract',
    subtitle: 'Maximum Value',
    icon: Shield,
    description: 'Complete peace of mind with comprehensive coverage',
    priceLabel: 'Starting from',
    price: '₹1,80,000',
    unit: '/year',
    gradient: 'from-purple-500 to-pink-500',
    features: [
      'Save up to 40% annually',
      'Dedicated account manager',
      'Premium installation',
      'Monthly preventive maintenance',
      '24/7 priority support',
      'Free upgrades available',
      'Advanced remote monitoring',
      'Fuel optimization service',
      'Extended warranty included',
      'Zero downtime guarantee',
    ],
    limitations: []
  },
];

const addOns = [
  { id: 1, name: 'Extended Warranty', price: '₹5,000/year' },
  { id: 2, name: 'Fuel Management Service', price: '₹2,000/month' },
  { id: 3, name: 'Remote Monitoring Pro', price: '₹1,500/month' },
  { id: 4, name: 'Priority Support Package', price: '₹3,000/month' },
];

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState<'daily' | 'monthly' | 'yearly'>('monthly');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  // Carousel scroll functions
  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollByCards = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.scrollWidth / pricingPlans.length;
      const scrollAmount = cardWidth * 1; // Scroll by 1 card
      const targetScroll = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount;
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Flexible Pricing Plans</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
              Choose the rental plan that fits your timeline and budget
            </p>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="relative">
          {/* Carousel Navigation Buttons (Mobile Only) */}
          {canScrollLeft && (
            <button
              onClick={() => scrollByCards('left')}
              className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scrollByCards('right')}
              className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Mobile: Horizontal Carousel | Desktop: Grid */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-8 mb-16"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:contents gap-8 md:gap-0">
              {pricingPlans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="flex-shrink-0 w-full md:w-auto snap-start relative"
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 rounded-full shadow-lg flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-current" />
                          <span>Most Popular</span>
                        </div>
                      </div>
                    )}

                    <div className={`h-full bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                      plan.popular 
                        ? 'border-emerald-500 dark:border-emerald-400' 
                        : 'border-gray-200 dark:border-gray-700'
                    }`}>
                      {/* Header */}
                      <div className={`bg-gradient-to-br ${plan.gradient} p-6 text-white`}>
                        <div className="flex items-center justify-between mb-4">
                          <Icon className="w-8 h-8" />
                          {plan.popular && (
                            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                              Save 30%
                            </div>
                          )}
                        </div>
                        <h3 className="text-2xl mb-1">{plan.name}</h3>
                        <p className="text-white/90 text-sm mb-4">{plan.subtitle}</p>
                        <p className="text-white/80 text-sm leading-relaxed">{plan.description}</p>
                      </div>

                      {/* Pricing */}
                      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{plan.priceLabel}</div>
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-4xl text-gray-900 dark:text-white">{plan.price}</span>
                          <span className="text-gray-500 dark:text-gray-400">{plan.unit}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Based on 5 kVA generator</p>
                      </div>

                      {/* Features */}
                      <div className="p-6">
                        <div className="space-y-3 mb-6">
                          {plan.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <button className={`w-full py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group ${
                          plan.popular
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500'
                        }`}>
                          <span>Get Started</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <Headphones className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl text-gray-900 dark:text-white">Optional Add-ons</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Enhance your rental with these premium services</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {addon.name}
                  </h4>
                  <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded group-hover:border-emerald-500 transition-colors"></div>
                </div>
                <p className="text-emerald-600 dark:text-emerald-400">{addon.price}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            All prices are indicative. Final pricing depends on generator capacity, location, and rental duration.
          </p>
          <button className="px-6 py-3 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 dark:hover:bg-emerald-400 hover:text-white dark:hover:text-gray-900 transition-colors">
            Request Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}