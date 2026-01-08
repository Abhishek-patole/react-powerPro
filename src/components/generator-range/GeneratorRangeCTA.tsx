import React from 'react';
import { Phone, Mail, MessageCircle, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function GeneratorRangeCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Main CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 rounded-3xl overflow-hidden"
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                initial={{ 
                  x: Math.random() * 1200, 
                  y: Math.random() * 400,
                  opacity: 0 
                }}
                animate={{
                  y: [null, -100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>

          {/* Decorative Circles */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <div className="text-white">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm">Limited Time Offer</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight font-bold">
                    Ready to Power Up Your Operations?
                  </h2>
                  
                  <p className="text-xl text-white/90 mb-8 leading-relaxed">
                    Get started with our premium generator rentals today. Expert consultation, transparent pricing, and same-day delivery available.
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    <div>
                      <div className="text-3xl mb-1">24/7</div>
                      <div className="text-white/80 text-sm">Support</div>
                    </div>
                    <div>
                      <div className="text-3xl mb-1">5000+</div>
                      <div className="text-white/80 text-sm">Happy Clients</div>
                    </div>
                    <div>
                      <div className="text-3xl mb-1">98%</div>
                      <div className="text-white/80 text-sm">Satisfaction</div>
                    </div>
                  </div>

                  {/* Primary CTA */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="px-8 py-4 bg-white text-emerald-600 rounded-xl hover:bg-gray-100 transition-all shadow-2xl flex items-center justify-center gap-2 group">
                      <span className="text-lg">Get Free Quote</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5" />
                      <span className="text-lg">Call Now</span>
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Right: Contact Options */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="space-y-4"
              >
                {/* Quick Contact Cards */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-1">Call Us Directly</h3>
                      <p className="text-white/70 text-sm">24/7 Support Available</p>
                    </div>
                  </div>
                  <p className="text-2xl text-white">1800-123-4567</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-1">Email Inquiry</h3>
                      <p className="text-white/70 text-sm">Response within 2 hours</p>
                    </div>
                  </div>
                  <p className="text-white">sales@powergen.com</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-1">Live Chat</h3>
                      <p className="text-white/70 text-sm">Instant support</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Online Now</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Additional Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
        >
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2 font-bold">Same-Day Delivery</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Order before 12 PM for same-day delivery in major cities
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2 font-bold">Free Consultation</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get expert advice to choose the perfect generator for your needs
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2 font-bold">Flexible Terms</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Daily, monthly, or annual plans with no hidden charges
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
