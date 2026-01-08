import React from 'react';
import { Upload, Download, FileText, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface Document {
  name: string;
  status: 'not-uploaded' | 'uploaded' | 'verified';
  lastUpdated?: string;
  fileUrl?: string;
}

interface DocumentUploadSectionProps {
  bookingId: string;
}

export function DocumentUploadSection({ bookingId }: DocumentUploadSectionProps) {
  const clientDocuments: Document[] = [
    {
      name: 'Gate Pass',
      status: 'not-uploaded',
    },
    {
      name: 'Site Approval Document',
      status: 'not-uploaded',
    },
  ];

  const companyDocuments: Document[] = [
    {
      name: 'Invoice',
      status: 'uploaded',
      lastUpdated: 'Dec 16, 2024',
      fileUrl: '#',
    },
    {
      name: 'Delivery Challan',
      status: 'verified',
      lastUpdated: 'Dec 17, 2024',
      fileUrl: '#',
    },
    {
      name: 'Signed Rental Contract',
      status: 'uploaded',
      lastUpdated: 'Dec 15, 2024',
      fileUrl: '#',
    },
  ];

  const getStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'verified':
        return (
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        );
      case 'uploaded':
        return (
          <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            <Clock className="w-3 h-3 mr-1" />
            Uploaded
          </Badge>
        );
      case 'not-uploaded':
        return (
          <Badge variant="outline" className="text-muted-foreground">
            <XCircle className="w-3 h-3 mr-1" />
            Not Uploaded
          </Badge>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-600" />
          Booking Documents
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Client Documents */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm">
            <Upload className="w-4 h-4 text-emerald-600" />
            Upload From Client
          </h4>
          <div className="space-y-3">
            {clientDocuments.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{doc.name}</p>
                    {doc.lastUpdated && (
                      <p className="text-xs text-muted-foreground">
                        Last updated: {doc.lastUpdated}
                      </p>
                    )}
                  </div>
                  {getStatusBadge(doc.status)}
                </div>
                <Button size="sm" variant="outline" className="ml-3">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Company Documents */}
        <div className="pt-4 border-t">
          <h4 className="mb-3 flex items-center gap-2 text-sm">
            <Download className="w-4 h-4 text-blue-600" />
            Shared by Avhad Enterprises
          </h4>
          <div className="space-y-3">
            {companyDocuments.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{doc.name}</p>
                    {doc.lastUpdated && (
                      <p className="text-xs text-muted-foreground">
                        Last updated: {doc.lastUpdated}
                      </p>
                    )}
                  </div>
                  {getStatusBadge(doc.status)}
                </div>
                {doc.status !== 'not-uploaded' && (
                  <Button size="sm" variant="ghost" className="ml-3">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <p className="text-xs text-muted-foreground">
            <strong>Note:</strong> Please upload all required documents before the installation date. Documents will be verified within 24 hours.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
