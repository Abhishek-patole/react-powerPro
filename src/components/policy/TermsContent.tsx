import React from 'react';
import { FileText, UserCheck, CreditCard, AlertTriangle, Scale, Globe, MessageSquare, Shield } from 'lucide-react';

export default function TermsContent() {
  const sections = [
    {
      icon: FileText,
      title: '1. Acceptance of Terms',
      content: [
        {
          subtitle: 'Agreement to Terms',
          text: 'By accessing and using WildStay\'s website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.'
        },
        {
          subtitle: 'Modifications',
          text: 'We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after any modifications constitutes your acceptance of the updated terms.'
        }
      ]
    },
    {
      icon: UserCheck,
      title: '2. User Accounts',
      content: [
        {
          subtitle: 'Account Creation',
          text: 'To access certain features of our services, you must create an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate and current.'
        },
        {
          subtitle: 'Account Security',
          text: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.'
        },
        {
          subtitle: 'Account Termination',
          text: 'We reserve the right to suspend or terminate your account at any time for violation of these terms, fraudulent activity, or any other reason we deem appropriate. You may also request account deletion at any time.'
        }
      ]
    },
    {
      icon: CreditCard,
      title: '3. Booking and Payment',
      content: [
        {
          subtitle: 'Booking Process',
          text: 'When you make a reservation through our platform, you enter into a direct contractual relationship with the property or service provider. WildStay acts as an intermediary to facilitate bookings.'
        },
        {
          subtitle: 'Payment Terms',
          text: 'Payment is due at the time of booking unless otherwise specified. All prices are in USD and include applicable taxes unless stated otherwise. You authorize us to charge your payment method for the total booking amount.'
        },
        {
          subtitle: 'Price Accuracy',
          text: 'While we strive to ensure accurate pricing information, errors may occur. We reserve the right to correct pricing errors and will notify you if we discover an error in the price of your booking.'
        },
        {
          subtitle: 'Confirmation',
          text: 'You will receive a booking confirmation via email once your reservation is processed. This confirmation serves as proof of your booking and should be retained for your records.'
        }
      ]
    },
    {
      icon: AlertTriangle,
      title: '4. Cancellation and Refunds',
      content: [
        {
          subtitle: 'Cancellation Policy',
          text: 'Each property or service has its own cancellation policy, which will be clearly displayed during the booking process. Cancellation terms vary by property and booking type.'
        },
        {
          subtitle: 'Refund Processing',
          text: 'Refunds, when applicable, will be processed according to the property\'s cancellation policy. Refunds may take 5-10 business days to appear in your account depending on your financial institution.'
        },
        {
          subtitle: 'No-Show Policy',
          text: 'If you fail to arrive for your reservation without prior cancellation, you may be charged the full booking amount and no refund will be provided.'
        }
      ]
    },
    {
      icon: Shield,
      title: '5. User Conduct',
      content: [
        {
          subtitle: 'Prohibited Activities',
          text: 'You agree not to use our services for any unlawful purpose, to impersonate any person or entity, to transmit harmful code or malware, to interfere with the proper functioning of our services, or to engage in any fraudulent activity.'
        },
        {
          subtitle: 'Content Standards',
          text: 'Any content you submit (reviews, comments, photos) must be accurate, respectful, and lawful. You grant us a non-exclusive license to use, modify, and display such content in connection with our services.'
        },
        {
          subtitle: 'Property Rules',
          text: 'You agree to comply with all rules and regulations of the properties you book, including check-in/check-out times, occupancy limits, and property-specific policies.'
        }
      ]
    },
    {
      icon: Scale,
      title: '6. Liability and Disclaimers',
      content: [
        {
          subtitle: 'Service Availability',
          text: 'We strive to maintain continuous service availability but do not guarantee uninterrupted access. We are not liable for any damages resulting from service interruptions, system failures, or maintenance periods.'
        },
        {
          subtitle: 'Third-Party Services',
          text: 'WildStay is not responsible for the quality, safety, or legality of properties listed on our platform. We act as an intermediary and do not own, control, or manage the properties or services offered through our platform.'
        },
        {
          subtitle: 'Limitation of Liability',
          text: 'To the maximum extent permitted by law, WildStay shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.'
        },
        {
          subtitle: 'Indemnification',
          text: 'You agree to indemnify and hold harmless WildStay and its affiliates from any claims, damages, or expenses arising from your violation of these terms or your use of our services.'
        }
      ]
    },
    {
      icon: Globe,
      title: '7. Intellectual Property',
      content: [
        {
          subtitle: 'Ownership',
          text: 'All content on our website, including text, graphics, logos, images, and software, is the property of WildStay or its licensors and is protected by copyright and trademark laws.'
        },
        {
          subtitle: 'License',
          text: 'We grant you a limited, non-exclusive, non-transferable license to access and use our services for personal, non-commercial purposes. You may not reproduce, distribute, or create derivative works without our express written permission.'
        }
      ]
    },
    {
      icon: MessageSquare,
      title: '8. Dispute Resolution',
      content: [
        {
          subtitle: 'Governing Law',
          text: 'These Terms and Conditions shall be governed by and construed in accordance with the laws of the State of Colorado, United States, without regard to its conflict of law provisions.'
        },
        {
          subtitle: 'Arbitration',
          text: 'Any disputes arising from these terms or your use of our services shall be resolved through binding arbitration in Denver, Colorado, rather than in court, except where prohibited by law.'
        },
        {
          subtitle: 'Contact for Disputes',
          text: 'Before initiating any formal dispute resolution, please contact our customer service team at legal@wildstay.com to attempt to resolve the matter informally.'
        }
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-600 dark:bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900 dark:text-white mb-2">Terms of Service</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Welcome to WildStay! These Terms and Conditions govern your use of our website and services. By using our 
                platform, you enter into a legally binding agreement with us. Please read these terms carefully as they contain 
                important information about your rights and obligations.
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-900">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-2xl text-gray-900 dark:text-white pt-2">{section.title}</h3>
                </div>

                <div className="space-y-6 ml-16">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <h4 className="text-lg text-gray-900 dark:text-white mb-2">{item.subtitle}</h4>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Information */}
        <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <h4 className="text-lg text-gray-900 dark:text-white mb-3">Questions About These Terms?</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            If you have any questions or concerns about these Terms and Conditions, please don't hesitate to contact us. 
            We're here to help ensure you have a clear understanding of our policies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Email:</span> legal@wildstay.com
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Phone:</span> +1 (555) 123-4567
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}