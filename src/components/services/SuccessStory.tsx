import React from 'react';
import { Quote, TrendingUp, Users, Star } from 'lucide-react';

export default function SuccessStory() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Success Stories</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Real results from real clients</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Featured Case Study */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800 rounded-2xl p-8 text-white">
            <Quote className="w-12 h-12 mb-6 opacity-50" />
            <p className="text-xl mb-6 leading-relaxed">
              "Working with WildStay transformed our business. Within 6 months, we saw a 60% increase in bookings 
              and our guest satisfaction scores reached an all-time high. Their team's expertise in adventure tourism 
              is unmatched."
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                alt="James Mitchell"
                className="w-16 h-16 rounded-full object-cover border-2 border-white"
              />
              <div>
                <h4 className="text-lg">James Mitchell</h4>
                <p className="text-emerald-100 dark:text-emerald-200">Owner, Alpine Peak Resort</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-xl h-full min-h-[400px] border dark:border-gray-700">
            <img
              src="https://images.unsplash.com/photo-1576267423048-15c0040fec78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="Team success"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-3xl text-emerald-600 dark:text-emerald-400">60%</span>
            </div>
            <h4 className="text-gray-900 dark:text-white mb-1">Booking Increase</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Average growth in first 6 months</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-3xl text-emerald-600 dark:text-emerald-400">2.5M+</span>
            </div>
            <h4 className="text-gray-900 dark:text-white mb-1">Guests Served</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Through our partner properties</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-3xl text-emerald-600 dark:text-emerald-400">4.9/5</span>
            </div>
            <h4 className="text-gray-900 dark:text-white mb-1">Client Rating</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Based on 500+ reviews</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <button className="px-8 py-3 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 dark:hover:bg-emerald-400 hover:text-white dark:hover:text-gray-900 transition-colors">
            Read More Case Studies
          </button>
        </div>
      </div>
    </section>
  );
}