import React, { useState } from 'react';
import { Calendar, MapPin, Plus, History, ArrowRight, Menu, CalendarRange } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import { DashboardSidebar, DashboardPage } from './components/dashboard/DashboardSidebar';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { useLanguage } from './components/LanguageProvider';
import { WhatsAppWidget } from './components/dashboard/WhatsAppWidget';
import SavedSitesPage from './SavedSitesPage';
import BookingProgressPage from './BookingProgressPage';
import SmartRemindersPage from './SmartRemindersPage';
import VenueManagerPage from './VenueManagerPage';
import SiteContactsPage from './SiteContactsPage';
import MaintenanceLogPage from './MaintenanceLogPage';

interface DashboardPageProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'contact' | 'booking' | 'profile' | 'dashboard') => void;
  currentPage?: string;
  isAuthenticated?: boolean;
  onAuthToggle?: () => void;
}

export default function DashboardPage({ onNavigate, currentPage, isAuthenticated, onAuthToggle }: DashboardPageProps) {
  const { t } = useLanguage();
  const [dashboardView, setDashboardView] = useState<DashboardPage>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Mock user data
  const user = {
    name: 'John Smith',
    email: 'john.smith@example.com',
    totalBookings: 24,
  };

  // Mock next booking data
  const nextBooking = {
    id: '1',
    generator: '125 kVA Diesel',
    site: 'Hotel Blueberry',
    startDate: 'Dec 20, 2024',
    endDate: 'Dec 25, 2024',
    status: 'Confirmed',
  };

  // Mock recent sites
  const recentSites = [
    { id: '1', name: 'Hotel Blueberry', location: 'Mumbai', lastUsed: 'Nov 2024' },
    { id: '2', name: 'Grand Banquet Hall', location: 'Pune', lastUsed: 'Oct 2024' },
    { id: '3', name: 'Construction Site Alpha', location: 'Nashik', lastUsed: 'Sep 2024' },
  ];

  if (dashboardView !== 'dashboard') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
        <div className="flex">
          <DashboardSidebar
            currentPage={dashboardView}
            onNavigate={setDashboardView}
            isMobileOpen={isMobileSidebarOpen}
            onMobileClose={() => setIsMobileSidebarOpen(false)}
          />
          <main className="flex-1 overflow-auto">
            {dashboardView === 'saved-sites' && <SavedSitesPage />}
            {dashboardView === 'booking-progress' && <BookingProgressPage />}
            {dashboardView === 'reminders' && <SmartRemindersPage />}
            {dashboardView === 'venue-manager' && <VenueManagerPage />}
            {dashboardView === 'contacts' && <SiteContactsPage />}
            {dashboardView === 'maintenance' && <MaintenanceLogPage />}
          </main>
        </div>
        <WhatsAppWidget />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header onNavigate={onNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onAuthToggle={onAuthToggle} />
      
      <div className="flex">
        <DashboardSidebar
          currentPage={dashboardView}
          onNavigate={setDashboardView}
          isMobileOpen={isMobileSidebarOpen}
          onMobileClose={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 overflow-auto">
          {/* Mobile Menu Button */}
          <div className="lg:hidden sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-border p-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>

          <div className="p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="mb-2">{t('dashboard.welcome')}, {user.name}!</h1>
              <p className="text-muted-foreground">
                Manage your bookings, sites, and rental history all in one place.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-100 text-sm mb-1">Total Bookings</p>
                      <h2 className="text-3xl">{user.totalBookings}</h2>
                    </div>
                    <Calendar className="w-12 h-12 text-emerald-200" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">Saved Sites</p>
                      <h2 className="text-3xl">8</h2>
                    </div>
                    <MapPin className="w-12 h-12 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">Active Rentals</p>
                      <h2 className="text-3xl">2</h2>
                    </div>
                    <History className="w-12 h-12 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bulk Booking Feature Card */}
            <Card className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-2 border-purple-200 dark:border-purple-800">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-600 dark:bg-purple-700 flex items-center justify-center flex-shrink-0">
                      <CalendarRange className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900 dark:text-white mb-1">📅 New Generator Booking</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Book and manage one or multiple generators across dates, shifts, and sites — all in one place.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded">
                          Multi-date Selection
                        </span>
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded">
                          Shift Management
                        </span>
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded">
                          Standby Support
                        </span>
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded">
                          Multiple Locations
                        </span>
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded">
                          Flexible Quantities
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => onNavigate?.('bulk-booking' as any)}
                    className="bg-purple-600 hover:bg-purple-700 text-white whitespace-nowrap gap-2"
                  >
                    <CalendarRange className="w-4 h-4" />
                    Start Booking
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Your Next Booking */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{t('dashboard.yourNextBooking')}</CardTitle>
              </CardHeader>
              <CardContent>
                {nextBooking ? (
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="mb-2">{nextBooking.generator}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{nextBooking.site}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarRange className="w-4 h-4" />
                          <span>{nextBooking.startDate} - {nextBooking.endDate}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                          {nextBooking.status}
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => setDashboardView('booking-progress')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
                    >
                      Track Progress
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">{t('dashboard.noUpcomingBookings')}</p>
                    <Button
                      onClick={() => onNavigate?.('booking')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {t('dashboard.bookGenerator')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Sites Used */}
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{t('dashboard.recentSitesUsed')}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDashboardView('saved-sites')}
                  >
                    {t('dashboard.viewAll')}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recentSites.map((site) => (
                    <Card key={site.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <h4 className="mb-2">{site.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{site.location}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Last used: {site.lastUsed}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                onClick={() => onNavigate?.('booking')}
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
              >
                <Plus className="w-6 h-6" />
                <span>{t('dashboard.repeatLastBooking')}</span>
              </Button>

              <Button
                onClick={() => setDashboardView('saved-sites')}
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
              >
                <MapPin className="w-6 h-6" />
                <span>{t('dashboard.addNewSite')}</span>
              </Button>

              <Button
                onClick={() => setDashboardView('venue-manager')}
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
              >
                <History className="w-6 h-6" />
                <span>{t('dashboard.viewBookingHistory')}</span>
              </Button>
            </div>
          </div>
        </main>
      </div>

      <Footer onNavigate={onNavigate} />
      <WhatsAppWidget />
    </div>
  );
}