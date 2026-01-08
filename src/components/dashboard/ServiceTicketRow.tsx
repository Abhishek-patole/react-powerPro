import React from 'react';
import { Calendar, AlertCircle, FileText, Fuel, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

export interface ServiceTicket {
  id: string;
  dateRented: string;
  serviceCallDate?: string;
  technicianNotes?: string;
  fuelRefillDone: boolean;
  photosCount: number;
  complaintStatus: 'resolved' | 'pending' | 'in-progress';
  generatorModel: string;
}

interface ServiceTicketRowProps {
  ticket: ServiceTicket;
}

export function ServiceTicketRow({ ticket }: ServiceTicketRowProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="mb-1">{ticket.generatorModel}</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              <span>Rented: {ticket.dateRented}</span>
            </div>
          </div>
          <Badge className={getStatusColor(ticket.complaintStatus)}>
            {ticket.complaintStatus.replace('-', ' ')}
          </Badge>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Service Call */}
          {ticket.serviceCallDate && (
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 text-orange-600 dark:text-orange-400" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Service Call Raised</p>
                <p className="text-sm">{ticket.serviceCallDate}</p>
              </div>
            </div>
          )}

          {/* Fuel Refill */}
          <div className="flex items-start gap-2">
            <Fuel className={`w-4 h-4 mt-0.5 ${ticket.fuelRefillDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400'}`} />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Fuel Refill</p>
              <p className="text-sm">{ticket.fuelRefillDone ? 'Completed' : 'Not Done'}</p>
            </div>
          </div>

          {/* Technician Notes */}
          {ticket.technicianNotes && (
            <div className="flex items-start gap-2 col-span-1 md:col-span-2">
              <FileText className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Technician Notes</p>
                <p className="text-sm">{ticket.technicianNotes}</p>
              </div>
            </div>
          )}

          {/* Photos */}
          {ticket.photosCount > 0 && (
            <div className="flex items-start gap-2">
              <ImageIcon className="w-4 h-4 mt-0.5 text-purple-600 dark:text-purple-400" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Photos Uploaded</p>
                <p className="text-sm">{ticket.photosCount} photo{ticket.photosCount > 1 ? 's' : ''}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
