import React from 'react';
import { LayoutDashboard, MapPin, Bell, Users, Wrench, Building2, X } from 'lucide-react';
import { cn } from '../ui/utils';
import { useLanguage } from '../LanguageProvider';
import { Button } from '../ui/button';

export type DashboardPage = 'dashboard' | 'saved-sites' | 'booking-progress' | 'reminders' | 'venue-manager' | 'contacts' | 'maintenance';

interface DashboardSidebarProps {
  currentPage: DashboardPage;
  onNavigate: (page: DashboardPage) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function DashboardSidebar({ currentPage, onNavigate, isMobileOpen, onMobileClose }: DashboardSidebarProps) {
  const { t } = useLanguage();

  const navItems = [
    { id: 'dashboard' as DashboardPage, label: t('header.profile'), icon: LayoutDashboard },
    { id: 'saved-sites' as DashboardPage, label: t('dashboard.sites'), icon: MapPin },
    { id: 'booking-progress' as DashboardPage, label: t('dashboard.progressTracker'), icon: Building2 },
    { id: 'reminders' as DashboardPage, label: t('dashboard.reminders'), icon: Bell },
    { id: 'venue-manager' as DashboardPage, label: t('dashboard.venueManager'), icon: Building2 },
    { id: 'contacts' as DashboardPage, label: t('dashboard.contacts'), icon: Users },
    { id: 'maintenance' as DashboardPage, label: t('dashboard.maintenance'), icon: Wrench },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen bg-white dark:bg-gray-900 border-r border-border z-50 transition-transform duration-300',
          'lg:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
          'w-72'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2>Dashboard</h2>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={onMobileClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onMobileClose?.();
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left',
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <h4 className="text-sm mb-1">Need Help?</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Our support team is available 24/7
              </p>
              <Button
                size="sm"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
