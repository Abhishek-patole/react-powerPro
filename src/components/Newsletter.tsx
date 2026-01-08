import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-700 dark:to-teal-800">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-4xl text-gray-900 dark:text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Stay Powered Up with Our Newsletter
        </motion.h2>
        <motion.p 
          className="text-gray-700 dark:text-white/80 text-lg mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Subscribe to receive expert tips, maintenance guides, special offers, and the latest in power generation technology.
        </motion.p>

        <motion.form 
          onSubmit={handleSubmit} 
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-6 py-4 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-white/50"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-emerald-600 dark:bg-white text-white dark:text-emerald-700 rounded-lg hover:bg-emerald-700 dark:hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Subscribe</span>
            <Send className="w-5 h-5" />
          </button>
        </motion.form>

        <motion.p 
          className="text-gray-600 dark:text-white/60 text-sm mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          We respect your privacy. Unsubscribe at any time.
        </motion.p>
      </div>
    </section>
  );
}