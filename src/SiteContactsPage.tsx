import React, { useState } from 'react';
import { Search, Phone, Mail, User as UserIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { EditContactModal, ContactFormData } from './components/dashboard/EditContactModal';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

interface SiteContact {
  siteId: string;
  siteName: string;
  location: string;
  contact: ContactFormData;
}

export default function SiteContactsPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<SiteContact | null>(null);

  // Mock site contacts data
  const [siteContacts, setSiteContacts] = useState<SiteContact[]>([
    {
      siteId: '1',
      siteName: 'Hotel Blueberry',
      location: 'Andheri West, Mumbai',
      contact: {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        email: 'rajesh.kumar@hotelblueberry.com',
        role: 'Facility Manager',
        notifyDuringDeployment: true,
      },
    },
    {
      siteId: '2',
      siteName: 'Grand Banquet Hall',
      location: 'Kothrud, Pune',
      contact: {
        name: 'Priya Sharma',
        phone: '+91 98765 43211',
        email: 'priya@grandbanquet.com',
        role: 'Event Manager',
        notifyDuringDeployment: true,
      },
    },
    {
      siteId: '4',
      siteName: 'City Hospital',
      location: 'Camp Area, Pune',
      contact: {
        name: 'Dr. Amit Patel',
        phone: '+91 98765 43212',
        email: 'amit.patel@cityhospital.com',
        role: 'Administrator',
        notifyDuringDeployment: true,
      },
    },
    {
      siteId: '5',
      siteName: 'Tech Park Building B',
      location: 'Hinjewadi, Pune',
      contact: {
        name: 'Sneha Desai',
        phone: '+91 98765 43213',
        email: 'sneha.desai@techpark.com',
        role: 'Operations Head',
        notifyDuringDeployment: false,
      },
    },
  ]);

  const handleEditContact = (siteContact: SiteContact) => {
    setSelectedContact(siteContact);
    setIsEditModalOpen(true);
  };

  const handleSaveContact = (contactData: ContactFormData) => {
    if (selectedContact) {
      setSiteContacts(
        siteContacts.map((sc) =>
          sc.siteId === selectedContact.siteId
            ? { ...sc, contact: contactData }
            : sc
        )
      );
      setIsEditModalOpen(false);
      setSelectedContact(null);
      toast.success('Contact updated successfully!');
    }
  };

  const filteredContacts = siteContacts.filter((sc) =>
    sc.siteName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sc.contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sc.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.contactsTitle')}</h1>
        <p className="text-muted-foreground">{t('dashboard.contactsSubtitle')}</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder={t('dashboard.search')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Contacts Grid */}
      {filteredContacts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredContacts.map((siteContact) => (
            <Card key={siteContact.siteId} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="mb-1">{siteContact.siteName}</CardTitle>
                    <p className="text-sm text-muted-foreground">{siteContact.location}</p>
                  </div>
                  {siteContact.contact.notifyDuringDeployment && (
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                      Auto-notify
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {/* Contact Info */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                      <UserIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{siteContact.contact.name}</p>
                      <p className="text-sm text-muted-foreground">{siteContact.contact.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-13">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <a
                      href={`tel:${siteContact.contact.phone}`}
                      className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      {siteContact.contact.phone}
                    </a>
                  </div>

                  {siteContact.contact.email && (
                    <div className="flex items-center gap-3 pl-13">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <a
                        href={`mailto:${siteContact.contact.email}`}
                        className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {siteContact.contact.email}
                      </a>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <Button
                  onClick={() => handleEditContact(siteContact)}
                  variant="outline"
                  className="w-full hover:border-emerald-500"
                >
                  {t('dashboard.editContact')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t('dashboard.noData')}</p>
        </div>
      )}

      {/* Edit Contact Modal */}
      <EditContactModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedContact(null);
        }}
        onSave={handleSaveContact}
        initialData={selectedContact?.contact}
      />
    </div>
  );
}
