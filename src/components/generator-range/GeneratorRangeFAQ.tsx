import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

const faqCategories = [
  {
    id: 'general',
    label: 'General Questions',
    questions: [
      {
        id: 1,
        question: "How do I choose the right generator capacity for my needs?",
        answer: "To determine the right generator capacity, calculate your total power requirements by adding up the wattage of all devices you need to run simultaneously. Add a 20-30% buffer for safety and future expansion. Our experts can conduct a free load analysis to recommend the perfect capacity. Generally: 5-30 kVA for homes, 30-65 kVA for small businesses, 65-125 kVA for commercial spaces, and 125-300 kVA for industrial operations."
      },
      {
        id: 2,
        question: "What's the difference between kVA and kW?",
        answer: "kVA (kilovolt-ampere) is the apparent power rating, while kW (kilowatt) is the actual power output. Most generators are rated in kVA. To convert: kW = kVA × Power Factor (typically 0.8). For example, a 100 kVA generator provides approximately 80 kW of actual power. Always check both ratings when sizing your generator."
      },
      {
        id: 3,
        question: "Can I rent a generator for just one day?",
        answer: "Yes! We offer flexible daily rentals starting from just one day. Same-day delivery is available in select areas for urgent requirements. However, weekly and monthly rentals offer better value if you need extended coverage. Our team can help you choose the most cost-effective rental period based on your timeline."
      }
    ]
  },
  {
    id: 'rental',
    label: 'Rental & Pricing',
    questions: [
      {
        id: 4,
        question: "What's included in the rental price?",
        answer: "Our rental price includes: generator equipment, professional delivery and installation, initial safety inspection, basic maintenance during rental period, 24/7 customer support, and pickup/dismantling at the end. Fuel, extended warranties, and premium add-ons are separate. All pricing is transparent with no hidden charges."
      },
      {
        id: 5,
        question: "Are there any security deposits required?",
        answer: "Yes, we require a refundable security deposit based on the generator capacity and rental duration. The deposit is: ₹5,000-10,000 for 5-30 kVA units, ₹15,000-25,000 for 30-65 kVA units, and ₹30,000-50,000 for larger units. The deposit is fully refunded within 7 business days after equipment return and inspection."
      },
      {
        id: 6,
        question: "Do you offer discounts for long-term rentals?",
        answer: "Absolutely! We offer significant discounts for longer rental periods. Monthly rentals save up to 30% compared to daily rates, and annual contracts can save up to 40%. Corporate and bulk rental discounts are also available. Contact our sales team for custom quotes on long-term or multiple unit rentals."
      }
    ]
  },
  {
    id: 'technical',
    label: 'Technical & Maintenance',
    questions: [
      {
        id: 7,
        question: "What fuel types are available and which is most economical?",
        answer: "We offer diesel, natural gas, propane, and bi-fuel generators. Diesel is most common and reliable for continuous operation. Natural gas is cleaner and cheaper if you have a gas connection. Bi-fuel systems offer flexibility but cost more upfront. The most economical choice depends on your usage pattern, availability, and local fuel prices. Our consultants can analyze your specific situation."
      },
      {
        id: 8,
        question: "How often will the generator require maintenance?",
        answer: "Preventive maintenance frequency depends on your rental plan: Daily rentals include basic checks before delivery. Monthly rentals include weekly inspections. Annual contracts include monthly comprehensive maintenance. We also recommend servicing after every 200 hours of operation or 6 months, whichever comes first. All maintenance is performed by certified technicians."
      },
      {
        id: 9,
        question: "What happens if the generator breaks down during my rental period?",
        answer: "We offer 24/7 emergency support with rapid response times (2-8 hours depending on location). Minor issues are resolved on-site within hours. For major failures, we provide a free replacement generator of equal or higher capacity within 24 hours. Your rental charges are paused during any downtime caused by equipment failure."
      }
    ]
  },
  {
    id: 'installation',
    label: 'Installation & Setup',
    questions: [
      {
        id: 10,
        question: "Do you handle installation and setup?",
        answer: "Yes! Professional installation is included with all rentals. Our certified technicians handle complete setup including: site assessment, generator placement, electrical connections, safety grounding, load testing, and operator training. Installation typically takes 2-6 hours depending on generator size and site complexity. We ensure full compliance with electrical codes."
      },
      {
        id: 11,
        question: "What site requirements are needed for generator installation?",
        answer: "Basic requirements include: Level concrete or reinforced platform, adequate ventilation (minimum 3 feet clearance), protection from weather (canopy/enclosure), access for fuel delivery, and proper electrical grounding. Space requirements vary by generator size (typically 8x6 feet for small units to 15x10 feet for large units). Our team conducts a free site survey before delivery."
      },
      {
        id: 12,
        question: "Can generators be installed indoors?",
        answer: "Generators should not be installed in fully enclosed indoor spaces due to exhaust fumes and ventilation requirements. However, we can install them in semi-open areas like covered parking, loading docks, or purpose-built generator rooms with proper ventilation systems. Soundproof canopies are available to reduce noise in residential areas."
      }
    ]
  }
];

export default function GeneratorRangeFAQ() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('general');

  const toggleFAQ = (id: number) => {
    setOpenId(currentOpenId => currentOpenId === id ? null : id);
  };

  const activeCategoryData = faqCategories.find(cat => cat.id === activeCategory);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-full mb-4">
              <HelpCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Frequently Asked Questions</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Everything you need to know about renting generators
            </p>
          </motion.div>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {faqCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg transition-all ${
                activeCategory === category.id
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* FAQ List */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-4"
        >
          {activeCategoryData?.questions.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all hover:border-emerald-300 dark:hover:border-emerald-700"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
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
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl text-gray-900 dark:text-white mb-3 font-normal">Still have questions?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Our expert team is here to help you find the perfect generator solution
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              Chat with an Expert
            </button>
            <button className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Call: 1800-123-4567
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
