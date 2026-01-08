import React from 'react';
import { Cookie, Settings, BarChart, Shield, SlidersHorizontal, Trash2 } from 'lucide-react';

export default function CookieContent() {
  const cookieTypes = [
    {
      icon: Shield,
      name: 'Essential Cookies',
      description: 'These cookies are necessary for the website to function and cannot be switched off in our systems.',
      examples: ['Session management', 'Security features', 'Load balancing'],
      required: true
    },
    {
      icon: BarChart,
      name: 'Analytics Cookies',
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
      examples: ['Google Analytics', 'Page view tracking', 'User behavior analysis'],
      required: false
    },
    {
      icon: Settings,
      name: 'Functional Cookies',
      description: 'These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.',
      examples: ['Language preferences', 'Region selection', 'User customization'],
      required: false
    },
    {
      icon: Cookie,
      name: 'Marketing Cookies',
      description: 'These cookies track your online activity to help deliver more relevant advertising or to limit how many times you see an ad.',
      examples: ['Ad targeting', 'Social media integration', 'Conversion tracking'],
      required: false
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-600 dark:bg-amber-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <Cookie className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900 dark:text-white mb-2">What Are Cookies?</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Cookies are small text files that are placed on your device when you visit our website. They help us provide you 
                with a better experience by remembering your preferences, understanding how you use our site, and improving our 
                services. This Cookie Policy explains what cookies are, how we use them, and how you can control them.
              </p>
            </div>
          </div>
        </div>

        {/* Cookie Types */}
        <div className="mb-12">
          <h3 className="text-2xl text-gray-900 dark:text-white mb-8">Types of Cookies We Use</h3>
          <div className="space-y-6">
            {cookieTypes.map((cookie, index) => {
              const Icon = cookie.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="text-lg text-gray-900 dark:text-white mb-2">{cookie.name}</h4>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">{cookie.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {cookie.examples.map((example, exampleIndex) => (
                            <span
                              key={exampleIndex}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                            >
                              {example}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm flex-shrink-0 ${
                        cookie.required
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      }`}
                    >
                      {cookie.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* How We Use Cookies */}
        <div className="bg-white dark:bg-gray-900 mb-12">
          <h3 className="text-2xl text-gray-900 dark:text-white mb-6">How We Use Cookies</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Authentication & Security</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use cookies to verify your identity when you log in and to protect your account from unauthorized access. 
                These cookies help us maintain the security of your personal information and ensure that only you can access your account.
              </p>
            </div>
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Preferences & Settings</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Cookies help us remember your preferences, such as your language choice, currency, and display settings. 
                This allows us to provide you with a personalized experience every time you visit our website.
              </p>
            </div>
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Analytics & Performance</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use analytics cookies to understand how visitors interact with our website. This information helps us improve 
                our services, identify and fix technical issues, and enhance the overall user experience.
              </p>
            </div>
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Marketing & Advertising</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                With your consent, we use marketing cookies to deliver relevant advertisements and measure the effectiveness of 
                our advertising campaigns. These cookies help us show you offers and promotions that match your interests.
              </p>
            </div>
          </div>
        </div>

        {/* Third-Party Cookies */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 mb-12">
          <h3 className="text-xl text-gray-900 dark:text-white mb-4">Third-Party Cookies</h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            We may allow trusted third-party services to place cookies on your device. These services include:
          </p>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>Google Analytics:</strong> To analyze website traffic and user behavior</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>Payment Processors:</strong> To securely process your transactions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>Social Media Platforms:</strong> To enable social sharing and integration</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>Advertising Networks:</strong> To deliver targeted advertisements</span>
            </li>
          </ul>
        </div>

        {/* Managing Cookies */}
        <div className="bg-white dark:bg-gray-900 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
              <SlidersHorizontal className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h3 className="text-2xl text-gray-900 dark:text-white mb-2">Managing Your Cookie Preferences</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You have control over which cookies you accept. Here are several ways you can manage your cookie preferences:
              </p>
            </div>
          </div>

          <div className="space-y-6 ml-16">
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Browser Settings</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                Most web browsers allow you to control cookies through their settings. You can typically find these settings 
                in the "Options" or "Preferences" menu of your browser. Here are links to cookie settings for popular browsers:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"></span>
                  <span>Google Chrome</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"></span>
                  <span>Mozilla Firefox</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"></span>
                  <span>Safari</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"></span>
                  <span>Microsoft Edge</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Cookie Preference Center</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You can manage your cookie preferences through our Cookie Preference Center, which appears when you first visit 
                our website. You can access it again at any time through your account settings.
              </p>
              <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2">
                <Settings className="w-5 h-5" />
                <span>Manage Cookie Preferences</span>
              </button>
            </div>

            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Clearing Cookies</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You can delete cookies that have already been set on your device at any time through your browser settings. 
                However, please note that deleting cookies may affect your experience on our website and you may need to 
                re-enter your preferences.
              </p>
            </div>
          </div>
        </div>

        {/* Impact of Disabling Cookies */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg text-gray-900 dark:text-white mb-2">Impact of Disabling Cookies</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                While you can disable cookies, please note that doing so may affect the functionality of our website. Some 
                features may not work properly or at all without cookies. Essential cookies are necessary for basic website 
                functionality and cannot be disabled while using our services.
              </p>
            </div>
          </div>
        </div>

        {/* Updates */}
        <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <h4 className="text-lg text-gray-900 dark:text-white mb-3">Updates to This Policy</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, 
            legal, or regulatory reasons. We encourage you to review this policy periodically. If you have any questions about 
            our use of cookies, please contact us at privacy@wildstay.com.
          </p>
        </div>
      </div>
    </section>
  );
}