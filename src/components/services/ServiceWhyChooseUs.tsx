import React from 'react';
import { Award, Clock, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const reasons = [
  {
    id: 1,
    icon: Award,
    title: "Industry Expertise",
    description: "Over 15 years of experience in adventure tourism and resort management with proven results."
  },
  {
    id: 2,
    icon: Clock,
    title: "Fast Implementation",
    description: "Quick onboarding process that gets you up and running in days, not months."
  },
  {
    id: 3,
    icon: Target,
    title: "Results-Driven",
    description: "Data-backed strategies that increase bookings by an average of 40% in the first year."
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Personalized Approach",
    description: "Tailored solutions that fit your unique needs, not one-size-fits-all packages."
  }
];

export default function ServiceWhyChooseUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl text-gray-900 dark:text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Why Choose WildStay Services
            </motion.h2>
            <motion.p 
              className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              We're more than a service provider—we're your growth partner. Our team combines deep industry knowledge 
              with cutting-edge technology to deliver solutions that transform how you operate and engage with guests.
            </motion.p>

            <div className="space-y-6">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div 
                    key={reason.id} 
                    className="flex gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white text-lg mb-1">{reason.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{reason.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div 
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <button className="px-8 py-3 bg-emerald-600 dark:bg-emerald-500 text-white rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors shadow-md">
                Schedule a Demo
              </button>
              <button className="px-8 py-3 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 dark:hover:bg-emerald-400 hover:text-white dark:hover:text-gray-900 transition-colors">
                Download Brochure
              </button>
            </motion.div>
          </motion.div>

          {/* Stats Side */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: "500+", label: "Properties Served", delay: 0 },
              { value: "98%", label: "Client Satisfaction", delay: 0.1 },
              { value: "15+", label: "Years Experience", delay: 0.2 },
              { value: "24/7", label: "Support Available", delay: 0.3 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-md text-center border-2 border-gray-200 dark:border-gray-600 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: stat.delay }}
              >
                <div className="text-4xl text-emerald-600 dark:text-emerald-400 mb-2">{stat.value}</div>
                <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}