import React from 'react';
import { 
  CheckCircle, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Download,
  Home,
  User,
  CreditCard,
  FileText,
  Clock,
  Zap,
  Settings,
  Truck,
  Phone as PhoneIcon,
  Share2,
  Printer
} from 'lucide-react';

interface PaymentConfirmationProps {
  onNavigate?: (page: string) => void;
}

export default function PaymentConfirmation({ onNavigate }: PaymentConfirmationProps) {
  // Sample booking data
  const bookingData = {
    bookingId: 'GEN-2024-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    paymentId: 'PAY-' + Math.random().toString(36).substr(2, 12).toUpperCase(),
    serviceName: 'Premium Generator Installation',
    serviceType: 'Industrial Generator',
    location: 'Mumbai, Maharashtra',
    address: '123 Main Street, Andheri West, Mumbai - 400001',
    startDate: '2024-01-20',
    endDate: '2024-01-25',
    basePrice: 25000,
    serviceFee: 2500,
    tax: 2475,
    discount: 2750,
    total: 27225,
    paymentMethod: 'Credit Card',
    cardLastFour: '4242',
    paymentDate: new Date().toLocaleDateString(),
    paymentTime: new Date().toLocaleTimeString(),
    customerName: 'John Doe',
    customerEmail: 'john.doe@email.com',
    customerPhone: '+91 98765 43210',
    image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  };

  const services = [
    { icon: Zap, name: 'Power Monitoring' },
    { icon: Settings, name: 'Maintenance' },
    { icon: Truck, name: 'Delivery & Setup' },
    { icon: PhoneIcon, name: '24/7 Support' }
  ];

  const handleDownloadReceipt = () => {
    alert('Receipt download started...');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Booking Confirmation',
          text: `Booking ID: ${bookingData.bookingId}`,
        });
      } else {
        // Fallback: Copy to clipboard
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(`Booking ID: ${bookingData.bookingId}`);
          alert('Booking ID copied to clipboard!');
        } else {
          alert('Booking ID: ' + bookingData.bookingId);
        }
      }
    } catch (error) {
      // User cancelled or error occurred
      // Fallback: Copy to clipboard
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(`Booking ID: ${bookingData.bookingId}`);
          alert('Booking ID copied to clipboard!');
        } else {
          alert('Booking ID: ' + bookingData.bookingId);
        }
      } catch (clipboardError) {
        // Final fallback: just show the booking ID
        alert('Booking ID: ' + bookingData.bookingId);
      }
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h1 className="text-4xl text-gray-900 dark:text-white mb-3">Payment Successful!</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
            Your booking has been confirmed
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Booking ID: <span className="font-mono text-emerald-600 dark:text-emerald-400">{bookingData.bookingId}</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-md"
          >
            <Download className="w-5 h-5" />
            <span>Download Receipt</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-md"
          >
            <Printer className="w-5 h-5" />
            <span>Print</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-md"
          >
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Booking Details Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              Booking Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Service Image */}
              <div className="md:col-span-2">
                <img
                  src={bookingData.image}
                  alt={bookingData.serviceName}
                  className="w-full h-64 rounded-xl object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl text-gray-900 dark:text-white mb-4">{bookingData.serviceName}</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="text-gray-900 dark:text-white">{bookingData.location}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{bookingData.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Service Period</p>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(bookingData.startDate).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                        {' - '}
                        {new Date(bookingData.endDate).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-500 dark:text-gray-400 mb-3">Included Services</h4>
                <div className="space-y-2">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <div key={index} className="flex items-center gap-2 text-gray-900 dark:text-white">
                        <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm">{service.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Details Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              Payment Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Payment ID</p>
                <p className="text-gray-900 dark:text-white font-mono text-sm">{bookingData.paymentId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Payment Method</p>
                <p className="text-gray-900 dark:text-white">{bookingData.paymentMethod} •••• {bookingData.cardLastFour}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Payment Date</p>
                <p className="text-gray-900 dark:text-white">{bookingData.paymentDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Payment Time</p>
                <p className="text-gray-900 dark:text-white">{bookingData.paymentTime}</p>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Base Price</span>
                <span>₹{bookingData.basePrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Service Fee</span>
                <span>₹{bookingData.serviceFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax (GST)</span>
                <span>₹{bookingData.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>Discount Applied</span>
                <span>-₹{bookingData.discount.toLocaleString()}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-xl text-gray-900 dark:text-white">Total Paid</span>
              <span className="text-3xl text-emerald-600 dark:text-emerald-400">₹{bookingData.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Customer Details Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <User className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              Customer Details
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                  <p className="text-gray-900 dark:text-white">{bookingData.customerName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                  <p className="text-gray-900 dark:text-white">{bookingData.customerEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone Number</p>
                  <p className="text-gray-900 dark:text-white">{bookingData.customerPhone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps Card */}
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg p-8 border border-emerald-200 dark:border-emerald-800">
            <h2 className="text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              What's Next?
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full flex-shrink-0 text-sm">
                  1
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Confirmation Email</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    You'll receive a confirmation email at <span className="text-emerald-600 dark:text-emerald-400">{bookingData.customerEmail}</span> with all booking details.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full flex-shrink-0 text-sm">
                  2
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Service Team Contact</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Our service team will contact you 24 hours before the scheduled date to confirm the delivery and installation details.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full flex-shrink-0 text-sm">
                  3
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Installation & Setup</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Professional installation and setup will be completed on the scheduled start date. Our technicians will ensure everything is working perfectly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full flex-shrink-0 text-sm">
                  4
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">24/7 Support</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Our support team is available round the clock. Contact us anytime at <span className="text-emerald-600 dark:text-emerald-400">support@powergen.com</span> or call +91 1800-123-4567.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <button
              onClick={() => onNavigate?.('home')}
              className="flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-lg"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <button
              onClick={() => onNavigate?.('profile')}
              className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-lg"
            >
              <User className="w-5 h-5" />
              <span>View Profile</span>
            </button>
          </div>

          {/* Help Section */}
          <div className="text-center pt-6">
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Need help with your booking?
            </p>
            <button
              onClick={() => onNavigate?.('contact')}
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 underline"
            >
              Contact our support team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}