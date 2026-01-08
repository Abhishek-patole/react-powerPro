import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { SiteCard, Site } from './components/dashboard/SiteCard';
import { AddSiteModal, SiteFormData } from './components/dashboard/AddSiteModal';
import { EditContactModal, ContactFormData } from './components/dashboard/EditContactModal';
import { SiteInstructionsModal, SiteInstructionsData } from './components/dashboard/SiteInstructionsModal';
import { EditSiteModal } from './components/dashboard/EditSiteModal';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

export default function SavedSitesPage() {
  const { t } = useLanguage();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditContactModalOpen, setIsEditContactModalOpen] = useState(false);
  const [isInstructionsModalOpen, setIsInstructionsModalOpen] = useState(false);
  const [isEditSiteModalOpen, setIsEditSiteModalOpen] = useState(false);
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const [sites, setSites] = useState<Site[]>([
    {
      id: '1',
      name: 'Hotel Blueberry',
      location: 'Andheri West, Mumbai',
      tags: ['Needs silent genset', 'Long cable run'],
      generatorPreference: '125 kVA, Diesel',
      primaryContact: {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        role: 'Facility Manager',
      },
    },
    {
      id: '2',
      name: 'Grand Banquet Hall',
      location: 'Kothrud, Pune',
      tags: ['Event Site', 'Outdoor'],
      generatorPreference: '65 kVA, Diesel',
      primaryContact: {
        name: 'Priya Sharma',
        phone: '+91 98765 43211',
        role: 'Event Manager',
      },
    },
    {
      id: '3',
      name: 'Construction Site Alpha',
      location: 'Nashik Road, Nashik',
      tags: ['Heavy Use', 'Construction'],
      generatorPreference: '250 kVA, Diesel',
    },
    {
      id: '4',
      name: 'City Hospital',
      location: 'Camp Area, Pune',
      tags: ['Hospital', 'Urgent', 'Indoor'],
      generatorPreference: '180 kVA, Diesel (Silent)',
      primaryContact: {
        name: 'Dr. Amit Patel',
        phone: '+91 98765 43212',
        role: 'Administrator',
      },
    },
  ]);

  const handleSaveSite = (siteData: SiteFormData) => {
    const newSite: Site = {
      id: Date.now().toString(),
      name: siteData.siteName,
      location: siteData.address,
      tags: [],
      generatorPreference: siteData.generatorKVA,
      primaryContact: siteData.contactName
        ? {
            name: siteData.contactName,
            phone: siteData.contactPhone,
            role: siteData.contactRole,
          }
        : undefined,
    };

    setSites([...sites, newSite]);
    setIsAddModalOpen(false);
    toast.success('Site added successfully!');
  };

  const handleEditContact = (contactData: ContactFormData) => {
    if (selectedSiteId) {
      setSites(
        sites.map((site) =>
          site.id === selectedSiteId
            ? {
                ...site,
                primaryContact: {
                  name: contactData.name,
                  phone: contactData.phone,
                  role: contactData.role,
                },
              }
            : site
        )
      );
      setIsEditContactModalOpen(false);
      setSelectedSiteId(null);
      toast.success('Contact updated successfully!');
    }
  };

  const handleBookAgain = (siteId: string) => {
    toast.success('Redirecting to booking page...');
  };

  const handleEditSite = (siteId: string) => {
    setSelectedSiteId(siteId);
    setIsEditSiteModalOpen(true);
  };

  const handleSaveEditedSite = (siteData: Partial<Site>) => {
    setSites(sites.map((site) => (site.id === selectedSiteId ? { ...site, ...siteData } : site)));
    setIsEditSiteModalOpen(false);
    setSelectedSiteId(null);
    toast.success('Site updated successfully!');
  };

  const handleAddContact = (siteId: string) => {
    setSelectedSiteId(siteId);
    setIsEditContactModalOpen(true);
  };

  const handleAddInstructions = (siteId: string) => {
    setSelectedSiteId(siteId);
    setIsInstructionsModalOpen(true);
  };

  const handleSaveInstructions = (data: SiteInstructionsData) => {
    toast.success('Site instructions saved successfully!');
    setIsInstructionsModalOpen(false);
    setSelectedSiteId(null);
  };

  const filteredSites = sites.filter((site) =>
    site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    site.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.savedSitesTitle')}</h1>
        <p className="text-muted-foreground">{t('dashboard.savedSitesSubtitle')}</p>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('dashboard.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('dashboard.addNewSite')}
        </Button>
      </div>

      {/* Sites Grid */}
      {filteredSites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSites.map((site) => (
            <SiteCard
              key={site.id}
              site={site}
              onBookAgain={handleBookAgain}
              onEdit={handleEditSite}
              onAddContact={handleAddContact}
              onAddInstructions={handleAddInstructions}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No sites found</p>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            variant="outline"
            className="hover:border-emerald-500"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Site
          </Button>
        </div>
      )}

      {/* Modals */}
      <AddSiteModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveSite}
      />

      <EditContactModal
        isOpen={isEditContactModalOpen}
        onClose={() => {
          setIsEditContactModalOpen(false);
          setSelectedSiteId(null);
        }}
        onSave={handleEditContact}
      />

      <SiteInstructionsModal
        isOpen={isInstructionsModalOpen}
        onClose={() => {
          setIsInstructionsModalOpen(false);
          setSelectedSiteId(null);
        }}
        onSave={handleSaveInstructions}
        siteName={sites.find(s => s.id === selectedSiteId)?.name}
      />

      {selectedSiteId && (
        <EditSiteModal
          isOpen={isEditSiteModalOpen}
          onClose={() => {
            setIsEditSiteModalOpen(false);
            setSelectedSiteId(null);
          }}
          onSave={handleSaveEditedSite}
          site={sites.find(s => s.id === selectedSiteId)!}
        />
      )}
    </div>
  );
}