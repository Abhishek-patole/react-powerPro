import React from 'react';
import { Calendar, DollarSign, Clock, AlertCircle, CheckCircle, XCircle, RefreshCw, Phone } from 'lucide-react';

export default function CancellationContent() {
  const cancellationTiers = [
    {
      name: 'Flexible',
      color: 'green',
      icon: CheckCircle,
      timeline: 'Cancel up to 24 hours before check-in',
      refund: '100% refund',
      features: [
        'Full refund if cancelled 24+ hours before check-in',
        'No cancellation fee',
        'Instant refund processing',
        'Best for uncertain travel plans'
      ]
    },
    {
      name: 'Moderate',
      color: 'blue',
      icon: Clock,
      timeline: 'Cancel up to 5 days before check-in',
      refund: '50% refund within 48 hours',
      features: [
        'Full refund if cancelled 5+ days before check-in',
        '50% refund if cancelled 2-5 days before',
        'No refund within 48 hours of check-in',
        'Balanced flexibility and savings'
      ]
    },
    {
      name: 'Strict',
      color: 'red',
      icon: XCircle,
      timeline: 'Cancel up to 14 days before check-in',
      refund: 'Limited refund options',
      features: [
        'Full refund if cancelled 14+ days before check-in',
        '50% refund if cancelled 7-14 days before',
        'No refund within 7 days of check-in',
        'Best rates, lowest flexibility'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-2xl p-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-purple-600 dark:bg-purple-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900 dark:text-white mb-2">Understanding Our Cancellation Policy</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We understand that plans can change. Our cancellation and refund policy is designed to be fair and transparent, 
                offering flexibility while protecting both guests and property owners. Each property may have different 
                cancellation terms, which will be clearly displayed during the booking process.
              </p>
            </div>
          </div>
        </div>

        {/* Cancellation Tiers */}
        <div className="mb-12">
          <h3 className="text-2xl text-gray-900 dark:text-white mb-8">Cancellation Policy Types</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {cancellationTiers.map((tier, index) => {
              const Icon = tier.icon;
              const colorClasses = {
                green: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400', border: 'border-green-200 dark:border-green-800' },
                blue: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800' },
                red: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400', border: 'border-red-200 dark:border-red-800' }
              }[tier.color];

              return (
                <div key={index} className={`border ${colorClasses.border} rounded-xl p-6 bg-white dark:bg-gray-800`}>
                  <div className={`w-12 h-12 ${colorClasses.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${colorClasses.text}`} />
                  </div>
                  <h4 className="text-xl text-gray-900 dark:text-white mb-2">{tier.name}</h4>
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{tier.timeline}</div>
                    <div className={`${colorClasses.text}`}>{tier.refund}</div>
                  </div>
                  <ul className="space-y-2">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-1.5 flex-shrink-0"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Note:</strong> The specific cancellation policy for each property will be clearly displayed on the 
              property listing page and during the booking process. Please review carefully before confirming your reservation.
            </p>
          </div>
        </div>

        {/* How to Cancel */}
        <div className="bg-white dark:bg-gray-800 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-2xl text-gray-900 dark:text-white pt-2">How to Cancel Your Booking</h3>
          </div>

          <div className="space-y-6 ml-16">
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-3">Online Cancellation</h4>
              <ol className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">1</span>
                  <span>Log in to your WildStay account</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">2</span>
                  <span>Navigate to "My Bookings" in your profile</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">3</span>
                  <span>Select the booking you wish to cancel</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">4</span>
                  <span>Click "Cancel Booking" and follow the prompts</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">5</span>
                  <span>Review the cancellation terms and confirm your cancellation</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">6</span>
                  <span>You will receive a confirmation email within minutes</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Contact Customer Service</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                If you're unable to cancel online or need assistance, our customer service team is available 24/7 to help you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-emerald-600 dark:text-emerald-400">✉</span>
                  <span>bookings@wildstay.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Refund Processing */}
        <div className="bg-white dark:bg-gray-800 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-2xl text-gray-900 dark:text-white pt-2">Refund Processing</h3>
          </div>

          <div className="space-y-6 ml-16">
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Refund Timeline</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                Once your cancellation is confirmed, refunds are processed according to the following timeline:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>Immediate:</strong> Cancellation confirmation email sent</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>1-3 business days:</strong> Refund processed to your original payment method</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>5-10 business days:</strong> Refund appears in your account (timing may vary by bank)</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Refund Method</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Refunds are issued to the original payment method used for the booking. If you paid by credit card, the refund 
                will be credited to that card. For other payment methods, refunds will be processed accordingly.
              </p>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Service Fees</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Service fees are non-refundable except in cases where you're entitled to a full refund under the property's 
                cancellation policy or if the property cancels your reservation.
              </p>
            </div>
          </div>
        </div>

        {/* Special Circumstances */}
        <div className="bg-white dark:bg-gray-800 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-2xl text-gray-900 dark:text-white pt-2">Special Circumstances</h3>
          </div>

          <div className="space-y-6 ml-16">
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Property-Initiated Cancellations</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If a property cancels your confirmed reservation, you will receive a full refund including all service fees. 
                We will also assist you in finding alternative accommodations and may offer compensation for the inconvenience.
              </p>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Extenuating Circumstances</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                We understand that unexpected events can disrupt travel plans. We may offer exceptions to standard cancellation 
                policies in cases of:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Natural disasters or severe weather events</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Medical emergencies (documentation required)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Government-mandated travel restrictions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Death of a traveler or immediate family member</span>
                </li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
                Please contact our customer service team with documentation if you believe your situation qualifies for an exception.
              </p>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">No-Show Policy</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you don't arrive for your reservation and haven't cancelled in advance, you'll be charged the full cost 
                of the reservation with no refund. We strongly encourage you to cancel as soon as possible if your plans change.
              </p>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Modifications vs. Cancellations</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                In some cases, modifying your booking dates may be a better option than cancelling. Contact the property 
                directly or reach out to our customer service team to explore modification options, which may help you 
                avoid cancellation fees.
              </p>
            </div>
          </div>
        </div>

        {/* Need Help */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-8">
          <div className="flex items-start gap-4">
            <Phone className="w-8 h-8 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-3">Need Help with a Cancellation?</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Our dedicated customer service team is here to assist you with cancellations, refunds, or any questions 
                about our policies. We're available 24/7 via phone, email, or live chat.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  Contact Support
                </button>
                <button className="px-6 py-3 bg-white text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors">
                  View My Bookings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}