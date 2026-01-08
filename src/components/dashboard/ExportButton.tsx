import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '../ui/button';

interface ExportButtonProps {
  onClick?: () => void;
  label?: string;
  disabled?: boolean;
}

export function ExportButton({ onClick, label = 'Export CSV', disabled = false }: ExportButtonProps) {
  const handleExport = () => {
    if (onClick) {
      onClick();
    } else {
      // Default CSV export simulation
      const csvContent = "data:text/csv;charset=utf-8,Venue Name,Last Booking,Generator Used,Status\n";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Button
      onClick={handleExport}
      disabled={disabled}
      variant="outline"
      className="gap-2"
    >
      <Download className="w-4 h-4" />
      {label}
    </Button>
  );
}
