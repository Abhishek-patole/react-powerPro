import React, { useState } from 'react';
import { Zap, Gauge, Fuel, Volume2, Shield, Clock, Award, CheckCircle, Star, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const featuredGenerators = [
  {
    id: 1,
    capacity: '5 kVA',
    series: 'Entry Series',
    model: 'PowerGen DG-5000',
    image: 'https://images.unsplash.com/photo-1738918921961-72d2f3f6509e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.5,
    reviews: 156,
    gradient: 'from-blue-500 to-cyan-500',
    badge: 'Best Seller',
    specs: {
      power: '5 kVA / 4 kW',
      engine: '1-Cylinder Diesel',
      fuelType: 'Diesel',
      fuelCapacity: '15 Liters',
      runtime: '8-10 hours @ 50% load',
      noiseLevel: '65 dB @ 7m',
      weight: '135 kg',
      dimensions: '800 × 550 × 650 mm',
      startType: 'Electric/Manual',
      cooling: 'Air Cooled',
      warranty: '1 Year',
      certification: 'CPCB II Compliant'
    },
    features: [
      'Compact & Portable Design',
      'Low Fuel Consumption',
      'Overload Protection',
      'Digital Control Panel',
      'Auto Voltage Regulator',
      'Low Oil Shutdown'
    ],
    idealFor: ['Small Homes', 'Retail Shops', 'Clinics', 'Small Offices'],
    pricing: {
      daily: '₹800',
      monthly: '₹18,000',
      yearly: '₹1,80,000'
    }
  },
  {
    id: 2,
    capacity: '30 kVA',
    series: 'Mid-Range Series',
    model: 'PowerGen DG-30000',
    image: 'https://images.unsplash.com/photo-1658260867231-535a1f7c98b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.8,
    reviews: 243,
    gradient: 'from-emerald-500 to-teal-500',
    badge: 'Most Popular',
    specs: {
      power: '30 kVA / 24 kW',
      engine: '4-Cylinder Diesel',
      fuelType: 'Diesel / Natural Gas',
      fuelCapacity: '80 Liters',
      runtime: '12-15 hours @ 50% load',
      noiseLevel: '70 dB @ 7m',
      weight: '520 kg',
      dimensions: '1600 × 800 × 1200 mm',
      startType: 'Electric with ATS',
      cooling: 'Liquid Cooled',
      warranty: '2 Years',
      certification: 'CPCB IV + CE Certified'
    },
    features: [
      'Automatic Transfer Switch',
      'Remote Monitoring System',
      'Advanced Load Management',
      'Weatherproof Canopy',
      'Multi-Voltage Output',
      'Smart Fuel Optimization',
      'Self-Diagnostic System',
      'Mobile App Control'
    ],
    idealFor: ['Large Homes', 'Restaurants', 'Retail Stores', 'Medical Clinics', 'IT Offices'],
    pricing: {
      daily: '₹2,500',
      monthly: '₹60,000',
      yearly: '₹6,00,000'
    }
  },
  {
    id: 3,
    capacity: '125 kVA',
    series: 'Industrial Series',
    model: 'PowerGen DG-125000',
    image: 'https://images.unsplash.com/photo-1758873263491-f3969d8c6fda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.9,
    reviews: 187,
    gradient: 'from-purple-500 to-pink-500',
    badge: 'Premium Choice',
    specs: {
      power: '125 kVA / 100 kW',
      engine: '6-Cylinder Turbocharged Diesel',
      fuelType: 'Diesel / Bi-Fuel (Diesel+Gas)',
      fuelCapacity: '300 Liters',
      runtime: '24+ hours @ 75% load',
      noiseLevel: '75 dB @ 7m',
      weight: '1850 kg',
      dimensions: '3000 × 1200 × 1800 mm',
      startType: 'Electric with Auto-Start',
      cooling: 'Radiator with Thermostat',
      warranty: '3 Years Extended',
      certification: 'CPCB IV + ISO 9001 + CE'
    },
    features: [
      'Industrial Grade Construction',
      'Real-Time Cloud Monitoring',
      'Predictive Maintenance AI',
      'Soundproof Acoustic Enclosure',
      'Parallel Operation Ready',
      'Advanced Protection Systems',
      'Load Bank Testing Certified',
      'Emergency Power Takeover <10s',
      'Fuel Level Monitoring',
      'Remote Start/Stop Control'
    ],
    idealFor: ['Manufacturing Units', 'Hospitals', 'Hotels', 'Data Centers', 'Large Offices'],
    pricing: {
      daily: '₹8,500',
      monthly: '₹2,10,000',
      yearly: '₹21,00,000'
    }
  }
];

export default function FeaturedGeneratorDetails() {
  const [selectedGenerator, setSelectedGenerator] = useState(featuredGenerators[1]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : i < rating
                ? 'fill-yellow-400 text-yellow-400 opacity-50'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Featured Generator Details</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Comprehensive specifications and features of our top generators
            </p>
          </motion.div>
        </div>

        {/* Generator Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {featuredGenerators.map((gen) => (
            <motion.button
              key={gen.id}
              onClick={() => setSelectedGenerator(gen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl transition-all ${
                selectedGenerator.id === gen.id
                  ? `bg-gradient-to-r ${gen.gradient} text-white shadow-xl`
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <div className="text-sm opacity-80">{gen.series}</div>
              <div>{gen.capacity}</div>
            </motion.button>
          ))}
        </div>

        {/* Generator Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedGenerator.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Left: Image & Quick Info */}
            <div>
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden mb-6 group">
                <img
                  src={selectedGenerator.image}
                  alt={selectedGenerator.model}
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedGenerator.gradient} opacity-30`}></div>
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <div className={`px-4 py-2 bg-gradient-to-r ${selectedGenerator.gradient} text-white rounded-full shadow-lg flex items-center gap-2`}>
                    <Award className="w-4 h-4" />
                    <span className="text-sm">{selectedGenerator.badge}</span>
                  </div>
                </div>

                {/* Capacity Badge */}
                <div className="absolute bottom-4 right-4 bg-white dark:bg-gray-900 rounded-xl px-4 py-2 shadow-lg">
                  <div className="text-2xl text-gray-900 dark:text-white">{selectedGenerator.capacity}</div>
                </div>
              </div>

              {/* Model & Rating */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl text-gray-900 dark:text-white mb-2">{selectedGenerator.model}</h3>
                <p className={`text-lg bg-gradient-to-r ${selectedGenerator.gradient} bg-clip-text text-transparent mb-4`}>
                  {selectedGenerator.series}
                </p>
                
                <div className="flex items-center gap-3 mb-6">
                  {renderStars(selectedGenerator.rating)}
                  <span className="text-gray-600 dark:text-gray-400 text-sm">
                    {selectedGenerator.rating} ({selectedGenerator.reviews} reviews)
                  </span>
                </div>

                {/* Quick Pricing */}
                <div className="grid grid-cols-3 gap-3">
                  {Object.entries(selectedGenerator.pricing).map(([period, price]) => (
                    <div key={period} className="text-center p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-600 dark:text-gray-400 uppercase mb-1">{period}</div>
                      <div className="text-emerald-600 dark:text-emerald-400">{price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Specifications & Features */}
            <div className="space-y-6">
              {/* Technical Specifications */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h4 className="text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Technical Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(selectedGenerator.specs).map(([key, value]) => (
                    <div key={key} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                        <div className="text-sm text-gray-900 dark:text-white truncate">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h4 className="text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Key Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedGenerator.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800">
                <h4 className="text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Ideal For
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedGenerator.idealFor.map((use, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm border border-emerald-200 dark:border-emerald-800"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className={`flex-1 py-3 bg-gradient-to-r ${selectedGenerator.gradient} text-white rounded-lg hover:opacity-90 transition-all shadow-lg`}>
                  Request Quote
                </button>
                <button className="flex-1 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  View Full Specs
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
