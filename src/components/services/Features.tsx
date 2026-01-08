import React, { useState, useRef, useEffect } from 'react';
import { Zap, Lock, Smartphone, BarChart3, Globe, RefreshCw } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance ensuring quick load times and smooth user experiences"
  },
  {
    id: 2,
    icon: Lock,
    title: "Secure & Reliable",
    description: "Bank-level security with 99.9% uptime guarantee for your peace of mind"
  },
  {
    id: 3,
    icon: Smartphone,
    title: "Mobile First",
    description: "Fully responsive design that works seamlessly across all devices"
  },
  {
    id: 4,
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Comprehensive insights and reporting to track your performance"
  },
  {
    id: 5,
    icon: Globe,
    title: "Multi-Language",
    description: "Support for 20+ languages to reach a global audience"
  },
  {
    id: 6,
    icon: RefreshCw,
    title: "Auto Updates",
    description: "Regular feature updates and improvements at no extra cost"
  }
];

const integrationTools = ['Stripe', 'PayPal', 'Mailchimp', 'Slack', 'Zapier', 'Google Analytics'];

function InfiniteMarquee() {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.pageX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    // Resume auto-scroll after 2 seconds
    resumeTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 2000);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (containerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsDragging(false);
  };

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const shouldAnimate = !isHovered && !isPaused;

  return (
    <div 
      className="overflow-hidden cursor-grab active:cursor-grabbing"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    >
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-200px * 6 - 24px * 6));
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .marquee-animate {
            animation: none !important;
          }
        }
      `}</style>
      <div
        ref={containerRef}
        className={`flex gap-6 overflow-x-hidden ${shouldAnimate ? 'marquee-animate' : ''}`}
        style={{
          animation: shouldAnimate ? 'scroll 30s linear infinite' : 'none',
        }}
      >
        {/* First set of cards */}
        {integrationTools.map((tool, index) => (
          <div
            key={`first-${index}`}
            className="min-w-[200px] h-20 bg-gray-50 dark:bg-gray-600 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors flex-shrink-0"
          >
            {tool}
          </div>
        ))}
        {/* Duplicate set for infinite loop */}
        {integrationTools.map((tool, index) => (
          <div
            key={`second-${index}`}
            className="min-w-[200px] h-20 bg-gray-50 dark:bg-gray-600 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors flex-shrink-0"
          >
            {tool}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Platform Features</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Built with the latest technology to give you a competitive edge
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <style>{`
            @keyframes marquee-features {
              0% {
                transform: translateX(0%);
              }
              100% {
                transform: translateX(-33.333%);
              }
            }
            
            .marquee-features-track {
              display: flex;
              width: max-content;
              animation: marquee-features 35s linear infinite;
              will-change: transform;
            }
            
            .marquee-features-track:hover {
              animation-play-state: paused;
            }
            
            @media (prefers-reduced-motion: reduce) {
              .marquee-features-track {
                animation: none !important;
              }
            }
          `}</style>
          
          <div className="overflow-hidden">
            <div className="marquee-features-track gap-8">
              {/* First set of cards */}
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={`set1-${feature.id}`}
                    className="min-w-[350px] bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all flex-shrink-0"
                  >
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-lg mb-2 font-bold">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
              {/* Second set of cards */}
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={`set2-${feature.id}`}
                    className="min-w-[350px] bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all flex-shrink-0"
                  >
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
              {/* Third set for seamless loop */}
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={`set3-${feature.id}`}
                    className="min-w-[350px] bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all flex-shrink-0"
                  >
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}