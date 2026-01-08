import React from 'react';
import { Shield, Eye, Lock, Database, Users, Globe, Mail, AlertCircle } from 'lucide-react';

export default function PrivacyContent() {
  const sections = [
    {
      icon: Database,
      title: '1. Information We Collect',
      content: [
        {
          subtitle: 'Personal Information',
          text: 'We collect information that you provide directly to us, including your name, email address, phone number, postal address, payment information, and any other information you choose to provide when you create an account, make a booking, or contact us.'
        },
        {
          subtitle: 'Automatically Collected Information',
          text: 'When you access our services, we automatically collect certain information about your device, including your IP address, browser type, operating system, access times, and the pages you view directly before and after accessing our website.'
        },
        {
          subtitle: 'Booking Information',
          text: 'We collect details about your reservations, including travel dates, property preferences, guest information, and any special requests or requirements you communicate to us.'
        }
      ]
    },
    {
      icon: Eye,
      title: '2. How We Use Your Information',
      content: [
        {
          subtitle: 'Service Delivery',
          text: 'We use your information to process bookings, manage reservations, communicate with you about your trips, and provide customer support services.'
        },
        {
          subtitle: 'Personalization',
          text: 'Your information helps us personalize your experience, recommend properties and activities that match your preferences, and improve our services based on your feedback and usage patterns.'
        },
        {
          subtitle: 'Communication',
          text: 'We may send you booking confirmations, important updates about your reservations, promotional offers (with your consent), newsletters, and information about new features or services.'
        },
        {
          subtitle: 'Legal Compliance',
          text: 'We process your information to comply with legal obligations, enforce our terms and conditions, prevent fraud, and protect the rights and safety of our users and partners.'
        }
      ]
    },
    {
      icon: Users,
      title: '3. Information Sharing',
      content: [
        {
          subtitle: 'Service Providers',
          text: 'We share information with third-party service providers who perform services on our behalf, such as payment processing, data analysis, email delivery, hosting services, and customer service.'
        },
        {
          subtitle: 'Property Partners',
          text: 'When you make a booking, we share relevant information with the property or resort to facilitate your reservation and ensure they can provide you with the best service.'
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose your information if required to do so by law or in response to valid requests by public authorities, court orders, or legal processes.'
        },
        {
          subtitle: 'Business Transfers',
          text: 'In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you of any such change in ownership or control of your personal information.'
        }
      ]
    },
    {
      icon: Lock,
      title: '4. Data Security',
      content: [
        {
          subtitle: 'Security Measures',
          text: 'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments.'
        },
        {
          subtitle: 'Payment Security',
          text: 'All payment transactions are processed through secure payment gateways using industry-standard encryption. We do not store complete credit card information on our servers.'
        },
        {
          subtitle: 'Data Retention',
          text: 'We retain your personal information for as long as necessary to fulfill the purposes outlined in this privacy policy, comply with legal obligations, resolve disputes, and enforce our agreements.'
        }
      ]
    },
    {
      icon: Shield,
      title: '5. Your Rights',
      content: [
        {
          subtitle: 'Access and Correction',
          text: 'You have the right to access, update, or correct your personal information at any time through your account settings or by contacting us directly.'
        },
        {
          subtitle: 'Data Deletion',
          text: 'You may request deletion of your personal information, subject to certain legal exceptions. We will respond to your request within a reasonable timeframe.'
        },
        {
          subtitle: 'Marketing Opt-Out',
          text: 'You can opt out of receiving promotional communications from us at any time by clicking the unsubscribe link in our emails or adjusting your account preferences.'
        },
        {
          subtitle: 'Data Portability',
          text: 'You have the right to request a copy of your personal information in a structured, commonly used, and machine-readable format.'
        }
      ]
    },
    {
      icon: Globe,
      title: '6. International Data Transfers',
      content: [
        {
          subtitle: 'Cross-Border Transfers',
          text: 'Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ from those in your jurisdiction.'
        },
        {
          subtitle: 'Safeguards',
          text: 'When we transfer your information internationally, we ensure appropriate safeguards are in place to protect your information in accordance with this privacy policy and applicable laws.'
        }
      ]
    },
    {
      icon: Users,
      title: '7. Children\'s Privacy',
      content: [
        {
          subtitle: 'Age Restrictions',
          text: 'Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.'
        }
      ]
    },
    {
      icon: Mail,
      title: '8. Contact Us',
      content: [
        {
          subtitle: 'Questions and Concerns',
          text: 'If you have any questions about this Privacy Policy or our data practices, please contact us at privacy@wildstay.com or write to us at WildStay Privacy Team, 123 Mountain View Drive, Denver, CO 80202.'
        }
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-600 dark:bg-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900 dark:text-white mb-2">Introduction</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                At WildStay, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our 
                website and services. Please read this policy carefully to understand our practices regarding your personal data.
              </p>
            </div>
          </div>
        </div>

        {/* Policy Sections */}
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

        {/* Footer Note */}
        <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            We reserve the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page 
            with an updated revision date. We encourage you to review this Privacy Policy periodically to stay informed about 
            how we are protecting your information. Your continued use of our services after any changes constitutes your 
            acceptance of the updated Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}