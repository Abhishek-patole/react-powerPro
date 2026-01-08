import React from 'react';
import { CheckCircle2, ArrowRight, Rocket, TrendingUp, Shield, Headphones, Play, X } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Rocket,
    title: "Rapid Deployment",
    description: "Get up and running in days, not months"
  },
  {
    id: 2,
    icon: TrendingUp,
    title: "Proven Results",
    description: "Average 60% increase in bookings"
  },
  {
    id: 3,
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and data protection"
  },
  {
    id: 4,
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here when you need us"
  }
];

const benefits = [
  "Streamlined booking management",
  "Advanced analytics and reporting",
  "Automated guest communications",
  "Multi-channel distribution",
  "Dynamic pricing optimization",
  "Mobile-first platform"
];

export default function ExperienceDifference() {
  const [isVideoOpen, setIsVideoOpen] = React.useState(false);

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800 rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Content Side */}
            <div className="p-8 md:p-12 lg:p-16 text-white">
              <h2 className="text-4xl md:text-5xl mb-6 leading-tight font-bold">
                Experience the WildStay Difference
              </h2>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Join the world's leading adventure resorts who trust WildStay to power their operations 
                and drive growth. Our platform combines cutting-edge technology with personalized service 
                to deliver exceptional results.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.id} className="flex gap-3">
                      <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="mb-1">{feature.title}</h4>
                        <p className="text-white/80 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2 group">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={openVideo}
                  className="px-8 py-4 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                >
                  <Play className="w-5 h-5" />
                  <span>Watch Demo Video</span>
                </button>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative h-[400px] lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Modern workspace"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/50 to-transparent lg:hidden"></div>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md text-center border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">10K+</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Daily Bookings</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md text-center border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">99.9%</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Uptime SLA</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md text-center border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">&lt;2s</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Response Time</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md text-center border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">50+</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Integrations</p>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setIsVideoOpen(false)}
        >
          <div 
            className="relative w-full max-w-5xl bg-gray-900 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/jNQXAC9IVRw?autoplay=1"
                title="Generator Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}