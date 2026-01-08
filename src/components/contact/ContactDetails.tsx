import React, { useState, useRef, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageCircle, 
  Headphones,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  X,
  Search,
  ChevronRight,
  FileText,
  ArrowLeft
} from 'lucide-react';

// Chat message type
type ChatMessage = {
  id: number;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
};

export default function ContactDetails() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // Live Chat Modal State
  const [isLiveChatOpen, setIsLiveChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hi! Welcome to our support chat. How can we help you today?",
      sender: 'support',
      timestamp: new Date()
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [chatStarted, setChatStarted] = useState(false);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Help Center Modal State
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [helpCenterView, setHelpCenterView] = useState<'categories' | 'articles' | 'article'>('categories');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArticle, setSelectedArticle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Help Center Data
  const helpCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: '🚀',
      articleCount: 12,
      articles: [
        { id: 1, title: 'How to create an account', content: 'Step 1: Click on Sign Up button\nStep 2: Enter your email and password\nStep 3: Verify your email\nStep 4: Complete your profile' },
        { id: 2, title: 'Quick start guide', content: 'Welcome to our platform! Here\'s how to get started:\n\n1. Set up your profile\n2. Browse available generators\n3. Make your first booking\n4. Access support resources' },
        { id: 3, title: 'Platform overview', content: 'Our platform offers:\n- Generator browsing and comparison\n- Real-time availability checking\n- Secure payment processing\n- 24/7 customer support' }
      ]
    },
    {
      id: 'account-login',
      title: 'Account & Login',
      icon: '🔐',
      articleCount: 8,
      articles: [
        { id: 1, title: 'Reset your password', content: 'To reset your password:\n\n1. Click "Forgot Password" on login page\n2. Enter your registered email\n3. Check your inbox for reset link\n4. Create a new strong password\n5. Login with new credentials' },
        { id: 2, title: 'Update account information', content: 'Steps to update your account:\n1. Go to Profile Settings\n2. Click Edit Profile\n3. Update your information\n4. Save changes' },
        { id: 3, title: 'Two-factor authentication', content: 'Enable 2FA for enhanced security:\n1. Navigate to Security Settings\n2. Enable Two-Factor Authentication\n3. Scan QR code with authenticator app\n4. Enter verification code' }
      ]
    },
    {
      id: 'orders-billing',
      title: 'Orders & Billing',
      icon: '💳',
      articleCount: 15,
      articles: [
        { id: 1, title: 'How to make a booking', content: 'Booking process:\n1. Browse available generators\n2. Select your preferred model\n3. Choose dates and duration\n4. Review booking details\n5. Complete payment\n6. Receive confirmation email' },
        { id: 2, title: 'Payment methods accepted', content: 'We accept:\n- Credit/Debit Cards (Visa, Mastercard, Amex)\n- PayPal\n- Bank Transfer\n- Digital Wallets\n\nAll payments are secure and encrypted.' },
        { id: 3, title: 'Invoice and receipts', content: 'Access your invoices:\n1. Go to Profile > Orders\n2. Select specific order\n3. Click Download Invoice\n4. Receipts are emailed automatically' }
      ]
    },
    {
      id: 'technical-support',
      title: 'Technical Support',
      icon: '🔧',
      articleCount: 10,
      articles: [
        { id: 1, title: 'Troubleshooting common issues', content: 'Common solutions:\n\nIssue: Can\'t login\nSolution: Clear cache and cookies, reset password\n\nIssue: Payment failed\nSolution: Check card details, try different payment method\n\nIssue: Booking not confirmed\nSolution: Check spam folder for email, contact support' },
        { id: 2, title: 'Browser compatibility', content: 'Supported browsers:\n- Chrome (latest version)\n- Firefox (latest version)\n- Safari (latest version)\n- Edge (latest version)\n\nFor best experience, keep your browser updated.' },
        { id: 3, title: 'Mobile app support', content: 'Mobile app features:\n- Full booking functionality\n- Push notifications\n- Offline mode for viewing bookings\n- Quick access to support\n\nDownload from App Store or Google Play' }
      ]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Live Chat Handlers
  const handleLiveChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;
    
    setChatStarted(true);
    
    // Add user message
    const userMessage: ChatMessage = {
      id: chatMessages.length + 1,
      text: currentMessage,
      sender: 'user',
      timestamp: new Date()
    };
    
    setChatMessages(prevMessages => [...prevMessages, userMessage]);
    setCurrentMessage('');
    
    // Simulate support response after a delay
    setTimeout(() => {
      const supportResponses = [
        "Thanks for reaching out! Let me help you with that.",
        "I understand your concern. I'll be happy to assist you.",
        "That's a great question! Here's what I can tell you...",
        "I see. Let me look into that for you right away.",
        "Absolutely! I can help you with that. Could you provide more details?",
        "Thank you for the information. I'm checking on that now.",
      ];
      
      const randomResponse = supportResponses[Math.floor(Math.random() * supportResponses.length)];
      
      const supportMessage: ChatMessage = {
        id: chatMessages.length + 2,
        text: randomResponse,
        sender: 'support',
        timestamp: new Date()
      };
      
      setChatMessages(prevMessages => [...prevMessages, supportMessage]);
    }, 1000 + Math.random() * 1500); // Random delay between 1-2.5 seconds
  };

  const handleLiveChatChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCurrentMessage(e.target.value);
  };

  // Help Center Handlers
  const openHelpCenter = () => {
    setIsHelpCenterOpen(true);
    setHelpCenterView('categories');
    setSearchQuery('');
  };

  const selectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setHelpCenterView('articles');
  };

  const selectArticle = (categoryId: string, articleId: number) => {
    setSelectedCategory(categoryId);
    setSelectedArticle(articleId.toString());
    setHelpCenterView('article');
  };

  const getCurrentCategory = () => {
    return helpCategories.find(cat => cat.id === selectedCategory);
  };

  const getCurrentArticle = () => {
    const category = getCurrentCategory();
    return category?.articles.find(art => art.id.toString() === selectedArticle);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl text-gray-900 dark:text-white mb-6 font-bold">Contact Information</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-gray-900 dark:text-white mb-1">Office Address</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    123 Adventure Boulevard<br />
                    Suite 456, Denver, CO 80202<br />
                    United States
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-gray-900 dark:text-white mb-1">Phone Numbers</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Sales: +1 (555) 123-4567<br />
                    Support: +1 (555) 987-6543<br />
                    Toll-Free: 1-800-WILDSTAY
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-gray-900 dark:text-white mb-1">Email Addresses</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    General: hello@wildstay.com<br />
                    Support: support@wildstay.com<br />
                    Sales: sales@wildstay.com
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-gray-900 dark:text-white mb-1">Business Hours</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed (24/7 Support Online)
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <h4 className="text-gray-900 dark:text-white mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg flex items-center justify-center transition-colors group"
                >
                  <Facebook className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg flex items-center justify-center transition-colors group"
                >
                  <Twitter className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg flex items-center justify-center transition-colors group"
                >
                  <Instagram className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg flex items-center justify-center transition-colors group"
                >
                  <Linkedin className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Phone and Subject Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Support</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="technical">Technical Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Other Ways to Reach Us */}
        <div className="mt-16">
          <h3 className="text-2xl text-gray-900 dark:text-white text-center mb-8 font-bold">Other Ways to Reach Us</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Live Chat */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-6 text-center border border-emerald-100 dark:border-emerald-800 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-emerald-600 dark:bg-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-gray-900 dark:text-white text-lg mb-2">Live Chat</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Chat with our support team in real-time
              </p>
              <button 
                onClick={() => setIsLiveChatOpen(true)}
                className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 text-sm font-medium transition-colors"
              >
                Start Chat →
              </button>
            </div>

            {/* Phone Support */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 text-center border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-600 dark:bg-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-gray-900 dark:text-white text-lg mb-2">Phone Support</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Speak directly with our team
              </p>
              <a 
                href="tel:+911234567890"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium transition-colors inline-block"
              >
                Call Now →
              </a>
            </div>

            {/* Help Center */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 text-center border border-purple-100 dark:border-purple-800 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 bg-purple-600 dark:bg-purple-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-gray-900 dark:text-white text-lg mb-2">Help Center</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Browse our knowledge base
              </p>
              <button 
                onClick={openHelpCenter}
                className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm font-medium transition-colors"
              >
                Visit Help Center →
              </button>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h3 className="text-2xl text-gray-900 dark:text-white text-center mb-8 font-bold">Visit Our Office</h3>
          <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] bg-gray-200 dark:bg-gray-800">
            <img
              src="https://images.unsplash.com/photo-1599202860130-f600f4948364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="Office location map"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Visit us at our headquarters in Denver, Colorado
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 inline-flex items-center gap-1"
            >
              Get Directions
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Live Chat Modal */}
      {isLiveChatOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setIsLiveChatOpen(false)}
        >
          <div 
            className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col h-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-600 dark:bg-emerald-700 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 dark:text-white">Live Chat Support</h3>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsLiveChatOpen(false)}
                className="w-8 h-8 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' 
                        ? 'text-emerald-100' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatMessagesEndRef}></div>
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <form onSubmit={handleLiveChatSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={currentMessage}
                  onChange={handleLiveChatChange}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!currentMessage.trim()}
                  className="px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Help Center Modal */}
      {isHelpCenterOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setIsHelpCenterOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsHelpCenterOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-600 dark:bg-purple-700 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 dark:text-white">Help Center</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Find answers to your questions</p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for help..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {/* Categories View */}
              {helpCenterView === 'categories' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {helpCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => selectCategory(category.id)}
                      className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-md transition-all text-left group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-3xl">{category.icon}</div>
                        <div className="flex-1">
                          <h4 className="text-lg text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {category.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {category.articleCount} articles
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Articles List View */}
              {helpCenterView === 'articles' && (
                <div>
                  <button
                    onClick={() => setHelpCenterView('categories')}
                    className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 mb-6 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to categories
                  </button>

                  <h4 className="text-2xl text-gray-900 dark:text-white mb-6">
                    {getCurrentCategory()?.title}
                  </h4>

                  <div className="space-y-3">
                    {getCurrentCategory()?.articles.map((article) => (
                      <button
                        key={article.id}
                        onClick={() => selectArticle(selectedCategory, article.id)}
                        className="w-full p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-md transition-all text-left group flex items-center gap-3"
                      >
                        <FileText className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 flex-shrink-0" />
                        <span className="text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors flex-1">
                          {article.title}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Article Detail View */}
              {helpCenterView === 'article' && (
                <div>
                  <button
                    onClick={() => setHelpCenterView('articles')}
                    className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 mb-6 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to articles
                  </button>

                  <h4 className="text-2xl text-gray-900 dark:text-white mb-6">
                    {getCurrentArticle()?.title}
                  </h4>

                  <div className="prose dark:prose-invert max-w-none">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      {getCurrentArticle()?.content.split('\n').map((line, index) => (
                        <p key={index} className="text-gray-700 dark:text-gray-300 mb-3 last:mb-0">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-100 dark:border-purple-800">
                      <h5 className="text-lg text-gray-900 dark:text-white mb-2">
                        Still need help?
                      </h5>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        Our support team is here to assist you with any questions.
                      </p>
                      <button
                        onClick={() => {
                          setIsHelpCenterOpen(false);
                          setIsLiveChatOpen(true);
                        }}
                        className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                      >
                        Contact Support
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}