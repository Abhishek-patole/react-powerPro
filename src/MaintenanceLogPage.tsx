import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Button } from './components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { ServiceTicketRow, ServiceTicket } from './components/dashboard/ServiceTicketRow';
import { ServiceRequestModal, ServiceRequestFormData } from './components/dashboard/ServiceRequestModal';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

export default function MaintenanceLogPage() {
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // Mock service tickets data
  const serviceTickets: ServiceTicket[] = [
    {
      id: '1',
      dateRented: 'Nov 20, 2024',
      serviceCallDate: 'Nov 22, 2024',
      technicianNotes: 'Routine fuel refill and filter check completed. Generator running optimally.',
      fuelRefillDone: true,
      photosCount: 3,
      complaintStatus: 'resolved',
      generatorModel: '125 kVA Diesel - Hotel Blueberry',
    },
    {
      id: '2',
      dateRented: 'Oct 10, 2024',
      serviceCallDate: 'Oct 12, 2024',
      technicianNotes: 'Minor oil leak fixed. Replaced gasket and tested for 2 hours.',
      fuelRefillDone: true,
      photosCount: 5,
      complaintStatus: 'resolved',
      generatorModel: '65 kVA Diesel - Grand Banquet Hall',
    },
    {
      id: '3',
      dateRented: 'Dec 1, 2024',
      serviceCallDate: 'Dec 3, 2024',
      technicianNotes: 'Investigating unusual noise. Replacement parts ordered.',
      fuelRefillDone: false,
      photosCount: 2,
      complaintStatus: 'in-progress',
      generatorModel: '180 kVA Diesel (Silent) - City Hospital',
    },
    {
      id: '4',
      dateRented: 'Sep 5, 2024',
      technicianNotes: 'Regular maintenance schedule. No issues reported.',
      fuelRefillDone: true,
      photosCount: 1,
      complaintStatus: 'resolved',
      generatorModel: '250 kVA Diesel - Construction Site Alpha',
    },
    {
      id: '5',
      dateRented: 'Dec 10, 2024',
      serviceCallDate: 'Dec 11, 2024',
      technicianNotes: 'Customer reported voltage fluctuation. Awaiting site inspection.',
      fuelRefillDone: false,
      photosCount: 0,
      complaintStatus: 'pending',
      generatorModel: '90 kVA Diesel - Tech Park Building B',
    },
  ];

  const handleRaiseServiceRequest = () => {
    setIsServiceModalOpen(true);
  };

  const handleSubmitServiceRequest = (data: ServiceRequestFormData) => {
    toast.success('Service request submitted successfully! Our team will contact you soon.');
  };

  const filteredTickets = statusFilter === 'all'
    ? serviceTickets
    : serviceTickets.filter(ticket => ticket.complaintStatus === statusFilter);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.maintenanceTitle')}</h1>
        <p className="text-muted-foreground">{t('dashboard.maintenanceSubtitle')}</p>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{t('dashboard.filters')}</span>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleRaiseServiceRequest}
          className="bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('dashboard.raiseServiceRequest')}
        </Button>
      </div>

      {/* Service Tickets */}
      {filteredTickets.length > 0 ? (
        <div className="space-y-4">
          {filteredTickets.map((ticket) => (
            <ServiceTicketRow key={ticket.id} ticket={ticket} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">{t('dashboard.noServiceHistory')}</p>
        </div>
      )}

      {/* Support Info */}
      <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="mb-2">24/7 Technical Support</h3>
        <p className="text-sm text-muted-foreground mb-4">
          For urgent maintenance requests or technical issues, contact our support team immediately.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Emergency Hotline: </span>
            <a href="tel:+918001234567" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              +91 800 123 4567
            </a>
          </div>
          <div>
            <span className="text-muted-foreground">Technical Email: </span>
            <a href="mailto:tech@genpower.com" className="text-emerald-600 dark:text-emerald-400 hover:underline">
              tech@genpower.com
            </a>
          </div>
        </div>
      </div>

      {/* Service Request Modal */}
      <ServiceRequestModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onSubmit={handleSubmitServiceRequest}
      />
    </div>
  );
}