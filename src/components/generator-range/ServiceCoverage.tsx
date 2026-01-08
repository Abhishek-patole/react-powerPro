import React from 'react';
import { MapPin, Clock, Truck, Phone, CheckCircle, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

const coverageAreas = [
  { city: 'Mumbai', zones: 'All Zones', responseTime: '2-4 hours', status: 'active' },
  { city: 'Pune', zones: 'All Zones', responseTime: '2-4 hours', status: 'active' },
  { city: 'Nashik', zones: 'City Limits', responseTime: '4-6 hours', status: 'active' },
  { city: 'Nagpur', zones: 'City Limits', responseTime: '4-6 hours', status: 'active' },
  { city: 'Aurangabad', zones: 'City Limits', responseTime: '6-8 hours', status: 'active' },
  { city: 'Solapur', zones: 'City Limits', responseTime: '6-8 hours', status: 'active' },
  { city: 'Kolhapur', zones: 'City Limits', responseTime: '6-8 hours', status: 'active' },
  { city: 'Thane', zones: 'All Zones', responseTime: '2-4 hours', status: 'active' },
];

const serviceFeatures = [
  {
    id: 1,
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day or next-day delivery available for most locations',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20'
  },
  {
    id: 2,
    icon: Clock,
    title: '24/7 Availability',
    description: 'Round-the-clock emergency support and rapid response teams',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20'
  },
  {
    id: 3,
    icon: Phone,
    title: 'Local Support',
    description: 'Dedicated local teams in every service area for immediate assistance',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20'
  },
  {
    id: 4,
    icon: Navigation,
    title: 'GPS Tracking',
    description: 'Real-time delivery tracking so you know exactly when to expect us',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20'
  },
];

export default function ServiceCoverage() {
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
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3">Service Coverage</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Expanding our reach across Maharashtra with reliable power solutions
            </p>
          </motion.div>
        </div>

        {/* Service Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {serviceFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
              >
                <div className={`${feature.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Coverage Map Placeholder & Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl mb-1">Maharashtra Coverage</h3>
                  <p className="text-white/90">8+ Cities & Growing</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Same-day delivery in major cities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>24/7 emergency response</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Local service centers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Expanding to new regions</span>
                </div>
              </div>

              <button className="px-6 py-3 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-colors">
                Check Your Location
              </button>
            </div>
          </motion.div>

          {/* Cities List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-xl text-gray-900 dark:text-white mb-2">Active Service Areas</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Current coverage with response times
                </p>
              </div>

              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {coverageAreas.map((area, index) => (
                  <motion.div
                    key={area.city}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        <h4 className="text-gray-900 dark:text-white">{area.city}</h4>
                      </div>
                      <span className="text-xs px-2 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-full">
                        Active
                      </span>
                    </div>
                    <div className="ml-5 flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{area.zones}</span>
                      <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{area.responseTime}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-6 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Don't see your location? We may still be able to serve you.
                </p>
                <button className="w-full py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  Request Service in Your Area
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Cities Covered', value: '8+', icon: MapPin },
            { label: 'Avg Response Time', value: '4 hrs', icon: Clock },
            { label: 'Delivery Vehicles', value: '25+', icon: Truck },
            { label: 'Service Centers', value: '12', icon: CheckCircle },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
              >
                <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
                <div className="text-3xl text-gray-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
