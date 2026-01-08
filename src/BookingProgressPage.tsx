import React, { useState } from 'react';
import { Calendar, MapPin, Zap, AlertTriangle, MessageCircle, MoreVertical, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { ProgressStep, Step } from './components/dashboard/ProgressStep';
import { UrgentReplacementModal, UrgentReplacementFormData } from './components/dashboard/UrgentReplacementModal';
import { DocumentUploadSection } from './components/dashboard/DocumentUploadSection';
import { RentalCostSummary } from './components/dashboard/RentalCostSummary';
import { WhatsAppNotificationToggle } from './components/dashboard/WhatsAppNotificationToggle';
import { BookingFeedbackModal, BookingFeedbackData } from './components/dashboard/BookingFeedbackModal';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './components/ui/dropdown-menu';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

export default function BookingProgressPage() {
  const { t } = useLanguage();
  const [isUrgentReplacementModalOpen, setIsUrgentReplacementModalOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  // Mock current booking data
  const currentBooking = {
    id: 'BK-2024-001',
    generator: '125 kVA Diesel Generator',
    site: 'Hotel Blueberry',
    location: 'Andheri West, Mumbai',
    startDate: 'Dec 20, 2024',
    endDate: 'Dec 25, 2024',
    status: 'active', // 'active', 'upcoming', 'completed'
  };

  // Progress steps
  const steps: Step[] = [
    {
      id: '1',
      label: t('dashboard.steps.bookingConfirmed'),
      status: 'completed',
      date: 'Dec 16, 2024',
      time: '10:30 AM',
    },
    {
      id: '2',
      label: t('dashboard.steps.siteInspection'),
      status: 'completed',
      date: 'Dec 17, 2024',
      time: '2:00 PM',
    },
    {
      id: '3',
      label: t('dashboard.steps.generatorAssigned'),
      status: 'completed',
      date: 'Dec 18, 2024',
      time: '11:00 AM',
    },
    {
      id: '4',
      label: t('dashboard.steps.technicianAssigned'),
      status: 'active',
      date: 'Dec 19, 2024',
      time: '9:00 AM',
    },
    {
      id: '5',
      label: t('dashboard.steps.dispatched'),
      status: 'upcoming',
    },
    {
      id: '6',
      label: t('dashboard.steps.installed'),
      status: 'upcoming',
    },
    {
      id: '7',
      label: t('dashboard.steps.rentalInProgress'),
      status: 'upcoming',
    },
    {
      id: '8',
      label: t('dashboard.steps.pickupScheduled'),
      status: 'upcoming',
    },
  ];

  const handleUrgentReplacement = (data: UrgentReplacementFormData) => {
    toast.success('Urgent replacement request submitted! Our team will contact you within 30 minutes.');
  };

  const handleReschedule = () => {
    toast.info('Redirecting to reschedule booking...');
  };

  const handleCancelBooking = () => {
    toast.info('Opening cancellation form...');
  };

  const handleFeedbackSubmit = (data: BookingFeedbackData) => {
    toast.success('Thank you for your feedback!');
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.progressTracker')}</h1>
        <p className="text-muted-foreground">{t('dashboard.progressSubtitle')}</p>
      </div>

      {/* Booking Details Card */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Current Booking Details</CardTitle>
            <div className="flex items-center gap-2">
              {/* WhatsApp Icon */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsWhatsAppModalOpen(true)}
                className="text-green-600 hover:text-green-700"
              >
                <MessageCircle className="w-5 h-5" />
              </Button>

              {/* 3-dot menu for upcoming/active bookings */}
              {(currentBooking.status === 'upcoming' || currentBooking.status === 'active') && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleReschedule}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Reschedule Booking
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleCancelBooking} className="text-red-600">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Cancel Booking
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Feedback button for completed bookings */}
              {currentBooking.status === 'completed' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFeedbackModalOpen(true)}
                >
                  <Star className="w-4 h-4 mr-2" />
                  Give Feedback
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
              <p className="font-medium">{currentBooking.id}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <p className="text-sm text-muted-foreground">Generator</p>
              </div>
              <p className="font-medium">{currentBooking.generator}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <p className="text-sm text-muted-foreground">Site Location</p>
              </div>
              <p className="font-medium">{currentBooking.site}</p>
              <p className="text-sm text-muted-foreground">{currentBooking.location}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <p className="text-sm text-muted-foreground">Rental Period</p>
              </div>
              <p className="font-medium">{currentBooking.startDate}</p>
              <p className="text-sm text-muted-foreground">to {currentBooking.endDate}</p>
            </div>
          </div>

          {/* Urgent Replacement Button - Only for Active Bookings */}
          {currentBooking.status === 'active' && (
            <div className="mt-6 pt-6 border-t">
              <Button
                onClick={() => setIsUrgentReplacementModalOpen(true)}
                variant="outline"
                className="w-full sm:w-auto border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Request Urgent Replacement
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Document Upload Section */}
      <div className="mb-8">
        <DocumentUploadSection bookingId={currentBooking.id} />
      </div>

      {/* Cost Summary and Progress in 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Progress Timeline */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Booking Progress</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="max-w-2xl">
                {steps.map((step, index) => (
                  <ProgressStep
                    key={step.id}
                    step={step}
                    isLast={index === steps.length - 1}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cost Summary */}
        <div>
          <RentalCostSummary
            generatorRentPerDay={3500}
            numberOfDays={5}
            transportCost={2500}
            fuelChargeApprox={4000}
          />
        </div>
      </div>

      {/* Support Info */}
      <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
        <CardContent className="p-6">
          <h3 className="mb-2">Need Assistance?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Our support team is available 24/7 to help you with any questions about your booking.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Phone: </span>
              <a href="tel:+918001234567" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                +91 800 123 4567
              </a>
            </div>
            <div>
              <span className="text-muted-foreground">Email: </span>
              <a href="mailto:support@genpower.com" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                support@genpower.com
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <UrgentReplacementModal
        isOpen={isUrgentReplacementModalOpen}
        onClose={() => setIsUrgentReplacementModalOpen(false)}
        onSubmit={handleUrgentReplacement}
        site={currentBooking.site}
        generator={currentBooking.generator}
      />

      <WhatsAppNotificationToggle
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        bookingId={currentBooking.id}
        initialEnabled={false}
      />

      <BookingFeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        onSubmit={handleFeedbackSubmit}
        bookingId={currentBooking.id}
      />
    </div>
  );
}