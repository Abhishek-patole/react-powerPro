import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Lock,
  Bell,
  Globe,
  Camera,
  Edit2,
  Save,
  X,
  CheckCircle,
  Clock,
  Star,
  Heart,
  Settings,
  LogOut,
  Shield
} from 'lucide-react';
import { useLanguage, Language } from '../LanguageProvider';
import { TeamMembersSection } from '../dashboard/TeamMembersSection';

export default function ProfileDetails() {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings' | 'favorites' | 'settings'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Mountain View Drive',
    city: 'Denver',
    state: 'Colorado',
    zipCode: '80202',
    country: 'India',
    dateOfBirth: '1990-05-15'
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalEmails: true,
    bookingReminders: true,
    language: language
  });

  const bookings = [
    {
      id: 1,
      propertyName: 'Mountain Peak Resort',
      location: 'Aspen, Colorado',
      checkIn: '2024-01-15',
      checkOut: '2024-01-20',
      status: 'upcoming',
      price: 1250,
      image: 'https://images.unsplash.com/photo-1632429036080-a535c2d0b31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: 2,
      propertyName: 'Lakeside Cabin',
      location: 'Lake Tahoe, California',
      checkIn: '2023-12-01',
      checkOut: '2023-12-05',
      status: 'completed',
      price: 980,
      image: 'https://images.unsplash.com/photo-1662841540530-2f04bb3291e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: 3,
      propertyName: 'Desert Oasis Villa',
      location: 'Sedona, Arizona',
      checkIn: '2023-11-10',
      checkOut: '2023-11-15',
      status: 'completed',
      price: 1450,
      image: 'https://images.unsplash.com/photo-1764515185797-b620fc109ce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    }
  ];

  const favorites = [
    {
      id: 1,
      name: 'Forest Retreat Lodge',
      location: 'Portland, Oregon',
      rating: 4.9,
      price: 180,
      image: 'https://images.unsplash.com/photo-1632429036080-a535c2d0b31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: 2,
      name: 'Beachfront Paradise',
      location: 'Malibu, California',
      rating: 4.8,
      price: 320,
      image: 'https://images.unsplash.com/photo-1662841540530-2f04bb3291e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: 3,
      name: 'Mountain View Chalet',
      location: 'Whistler, Canada',
      rating: 5.0,
      price: 275,
      image: 'https://images.unsplash.com/photo-1764515185797-b620fc109ce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Handle save logic here
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handlePreferenceChange = (key: string, value: boolean | string) => {
    setPreferences({
      ...preferences,
      [key]: value
    });
    
    // If language is being changed, update global language
    if (key === 'language') {
      setLanguage(value as Language);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Profile Picture */}
            <div className="relative flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-4xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1704726135027-9c6f034cfa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-700 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl text-gray-900 dark:text-white mb-2">
                    {profileData.firstName} {profileData.lastName}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mb-1">{profileData.email}</p>
                  <p className="text-gray-600 dark:text-gray-400">{profileData.phone}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">8</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.bookings')}</div>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl text-blue-600 dark:text-blue-400">3</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.favorites')}</div>
                </div>
                <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <div className="text-2xl text-amber-600 dark:text-amber-400">4.8</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.rating')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-6 py-4 text-sm whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === 'profile'
                    ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{t('profile.profileDetails')}</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-4 text-sm whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === 'bookings'
                    ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{t('profile.myBookings')}</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-6 py-4 text-sm whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === 'favorites'
                    ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>{t('profile.favorites')}</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-4 text-sm whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === 'settings'
                    ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  <span>{t('profile.settings')}</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
          {/* Profile Details Tab */}
          {activeTab === 'profile' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl text-gray-900 dark:text-white">{t('profile.personalInfo')}</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>{t('profile.editProfile')}</span>
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      <span>{t('profile.cancel')}</span>
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>{t('profile.saveChanges')}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.firstName')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      name="firstName"
                      value={profileData.firstName}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.lastName')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      name="lastName"
                      value={profileData.lastName}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.email')}</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.phone')}</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.dateOfBirth')}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={profileData.dateOfBirth}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.country')}</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      name="country"
                      value={profileData.country}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.address')}</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      name="address"
                      value={profileData.address}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.city')}</label>
                  <input
                    type="text"
                    name="city"
                    value={profileData.city}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.state')}</label>
                  <input
                    type="text"
                    name="state"
                    value={profileData.state}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-600 dark:disabled:text-gray-400"
                  />
                </div>
              </div>

              {/* Security Section */}
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-xl text-gray-900 dark:text-white mb-6">{t('profile.security')}</h3>
                <div className="space-y-4">
                  <button className="w-full md:w-auto px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg flex items-center gap-2 transition-colors">
                    <Lock className="w-5 h-5" />
                    <span>{t('profile.changePassword')}</span>
                  </button>
                  <button className="w-full md:w-auto px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg flex items-center gap-2 transition-colors ml-0 md:ml-4">
                    <Shield className="w-5 h-5" />
                    <span>{t('profile.twoFactor')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div>
              <h2 className="text-2xl text-gray-900 dark:text-white mb-8">{t('profile.myBookings')}</h2>
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={booking.image}
                        alt={booking.propertyName}
                        className="w-full md:w-48 h-32 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-lg text-gray-900 dark:text-white mb-1">{booking.propertyName}</h4>
                            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm">
                              <MapPin className="w-4 h-4" />
                              <span>{booking.location}</span>
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
                              booking.status === 'upcoming'
                                ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                            }`}
                          >
                            {booking.status === 'upcoming' ? (
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{t('profile.upcoming')}</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                <span>{t('profile.completed')}</span>
                              </div>
                            )}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.checkIn')}</div>
                            <div className="text-gray-900 dark:text-white">{new Date(booking.checkIn).toLocaleDateString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.checkOut')}</div>
                            <div className="text-gray-900 dark:text-white">{new Date(booking.checkOut).toLocaleDateString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.totalPrice')}</div>
                            <div className="text-emerald-600 dark:text-emerald-400">${booking.price}</div>
                          </div>
                          <div className="flex items-end">
                            <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 text-sm">
                              {t('profile.viewDetails')} →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Favorites Tab */}
          {activeTab === 'favorites' && (
            <div>
              <h2 className="text-2xl text-gray-900 dark:text-white mb-8">{t('profile.myFavorites')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((favorite) => (
                  <div
                    key={favorite.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="relative">
                      <img
                        src={favorite.image}
                        alt={favorite.name}
                        className="w-full h-48 object-cover"
                      />
                      <button className="absolute top-3 right-3 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      </button>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800">
                      <h4 className="text-lg text-gray-900 dark:text-white mb-2">{favorite.name}</h4>
                      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{favorite.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-gray-900 dark:text-white">{favorite.rating}</span>
                        </div>
                        <div>
                          <span className="text-emerald-600 dark:text-emerald-400 text-lg">${favorite.price}</span>
                          <span className="text-gray-600 dark:text-gray-400 text-sm">/night</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl text-gray-900 dark:text-white mb-8">{t('profile.accountSettings')}</h2>
              
              {/* Notification Preferences */}
              <div className="mb-8">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">{t('profile.notificationPreferences')}</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <div className="text-gray-900 dark:text-white">{t('profile.emailNotifications')}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.emailNotificationsDesc')}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePreferenceChange('emailNotifications', !preferences.emailNotifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        preferences.emailNotifications ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          preferences.emailNotifications ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <div className="text-gray-900 dark:text-white">{t('profile.smsNotifications')}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.smsNotificationsDesc')}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePreferenceChange('smsNotifications', !preferences.smsNotifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        preferences.smsNotifications ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          preferences.smsNotifications ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <div className="text-gray-900 dark:text-white">{t('profile.promotionalEmails')}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.promotionalEmailsDesc')}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePreferenceChange('promotionalEmails', !preferences.promotionalEmails)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        preferences.promotionalEmails ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          preferences.promotionalEmails ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <div className="text-gray-900 dark:text-white">{t('profile.bookingReminders')}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('profile.bookingRemindersDesc')}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePreferenceChange('bookingReminders', !preferences.bookingReminders)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        preferences.bookingReminders ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          preferences.bookingReminders ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Regional Settings */}
              <div className="mb-8">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">{t('profile.regionalSettings')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Currency selector removed as requested */}

                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">{t('profile.language')}</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                      <select
                        value={preferences.language}
                        onChange={(e) => handlePreferenceChange('language', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      >
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Marathi">Marathi</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Members Section */}
              <div className="mb-8">
                <TeamMembersSection clientId="user-123" />
              </div>

              {/* Danger Zone */}
              <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg text-red-600 dark:text-red-500 mb-4">{t('profile.dangerZone')}</h3>
                <div className="space-y-3">
                  <button className="w-full md:w-auto px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg flex items-center gap-2 transition-colors">
                    <LogOut className="w-5 h-5" />
                    <span>{t('profile.logOut')}</span>
                  </button>
                  <button className="w-full md:w-auto px-6 py-3 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 rounded-lg flex items-center gap-2 transition-colors ml-0 md:ml-3">
                    <X className="w-5 h-5" />
                    <span>{t('profile.deleteAccount')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}