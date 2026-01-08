import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';

interface WhatsAppNotificationToggleProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId: string;
  initialEnabled?: boolean;
}

export function WhatsAppNotificationToggle({
  isOpen,
  onClose,
  bookingId,
  initialEnabled = false,
}: WhatsAppNotificationToggleProps) {
  const [isEnabled, setIsEnabled] = useState(initialEnabled);

  const handleSave = () => {
    // Save preference logic here
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-green-600" />
            WhatsApp Updates
          </DialogTitle>
          <DialogDescription>
            Get real-time updates about your booking on WhatsApp
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex-1 pr-4">
              <Label htmlFor="whatsapp-toggle" className="cursor-pointer">
                Enable WhatsApp Notifications
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Receive booking updates, delivery status, and service alerts
              </p>
            </div>
            <Switch
              id="whatsapp-toggle"
              checked={isEnabled}
              onCheckedChange={setIsEnabled}
            />
          </div>

          {isEnabled && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <h5 className="text-sm font-semibold text-green-900 dark:text-green-200 mb-2">
                You'll receive updates for:
              </h5>
              <ul className="text-xs text-green-800 dark:text-green-300 space-y-1">
                <li>• Booking confirmation</li>
                <li>• Generator dispatch notification</li>
                <li>• Installation completion</li>
                <li>• Maintenance visit reminders</li>
                <li>• Pickup scheduling</li>
              </ul>
            </div>
          )}

          <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <p className="text-xs text-muted-foreground">
              <strong>Privacy:</strong> Your phone number will only be used for booking-related updates. We never share your information with third parties.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            Save Preferences
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
