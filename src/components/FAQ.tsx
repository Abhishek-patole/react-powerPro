import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqData = [
  {
    id: 1,
    question: "What size generator do I need for my facility?",
    answer: "Generator sizing depends on your total power requirements. Our experts will conduct a comprehensive load analysis to determine the optimal capacity. Generally, you'll need to calculate your peak demand plus a 20-30% buffer for future growth."
  },
  {
    id: 2,
    question: "How often should generators be serviced?",
    answer: "We recommend professional maintenance every 6 months or after 200 hours of operation, whichever comes first. This includes oil changes, filter replacements, battery checks, and comprehensive system testing."
  },
  {
    id: 3,
    question: "What fuel types are available for generators?",
    answer: "We offer generators running on diesel, natural gas, propane, and bi-fuel systems. The choice depends on factors like availability, cost, runtime requirements, and local regulations. Our team can help you select the most cost-effective option."
  },
  {
    id: 4,
    question: "How long does installation typically take?",
    answer: "Installation timeframes vary based on generator size and site conditions. Residential units typically take 1-2 days, while commercial and industrial installations can take 3-10 days. This includes site preparation, placement, electrical connections, and testing."
  },
  {
    id: 5,
    question: "What warranty coverage do you provide?",
    answer: "All our generators come with comprehensive manufacturer warranties ranging from 2-5 years. We also offer extended warranty programs that cover parts, labor, and preventive maintenance for up to 10 years."
  },
  {
    id: 6,
    question: "Can I monitor my generator remotely?",
    answer: "Yes! Most of our commercial and industrial generators include remote monitoring capabilities. You can track performance, receive alerts, and view diagnostics through our mobile app or web portal 24/7."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    // If clicking the same FAQ that's already open, close it
    // Otherwise, close any open FAQ and open the clicked one
    setOpenId(currentOpenId => currentOpenId === id ? null : id);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Frequently Asked Questions</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Everything you need to know about our generator solutions</p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 gap-4">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <span className="text-gray-900 dark:text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 transition-transform duration-200 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                id={`faq-answer-${faq.id}`}
                className={`transition-all duration-200 ease-in-out ${
                  openId === faq.id 
                    ? 'max-h-96 opacity-100' 
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <div className="px-6 pb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}