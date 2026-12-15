import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Linkup } from '../types';
import { 
  Users, 
  Plus, 
  MapPin, 
  Calendar, 
  Clock, 
  Check, 
  Sparkles, 
  MessageCircle, 
  Flame, 
  Coffee, 
  Compass, 
  Utensils, 
  Laptop,
  X
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Linkups', icon: Sparkles },
  { id: 'Nightlife', label: 'Nightlife & Drinks', icon: Flame },
  { id: 'Food & Drinks', label: 'Food & Tapas', icon: Utensils },
  { id: 'Culture & Sightseeing', label: 'Culture & Tours', icon: Compass },
  { id: 'Coworking & Coffee', label: 'Coworking & Cafe', icon: Laptop },
  { id: 'Outdoors & Adventure', label: 'Beach & Sports', icon: Coffee },
];

export const SocialLinkupsView: React.FC = () => {
  const { 
    linkups, 
    toggleRsvp, 
    createLinkup, 
    currentUser, 
    setActiveTab, 
    setActiveChannelId 
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form states for Create Linkup
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Nightlife' | 'Food & Drinks' | 'Culture & Sightseeing' | 'Outdoors & Adventure' | 'Coworking & Coffee'>('Nightlife');
  const [newDate, setNewDate] = useState('Today');
  const [newTime, setNewTime] = useState('19:00');
  const [newLocation, setNewLocation] = useState('Hostel Lobby / Courtyard');
  const [newDescription, setNewDescription] = useState('');
  const [newMaxAttendees, setNewMaxAttendees] = useState(10);

  const filteredLinkups = linkups.filter(link => {
    const matchCat = selectedCategory === 'all' || link.category === selectedCategory;
    const matchDate = selectedDateFilter === 'all' || link.date.toLowerCase().includes(selectedDateFilter.toLowerCase());
    return matchCat && matchDate;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    createLinkup({
      title: newTitle,
      hostelId: 'hostel-bcn-1',
      hostelName: 'Casa Gracia',
      city: 'Barcelona',
      creator: currentUser,
      category: newCategory,
      date: newDate,
      time: newTime,
      locationName: newLocation,
      description: newDescription,
      maxAttendees: newMaxAttendees,
    });

    // Reset and close
    setNewTitle('');
    setNewDescription('');
    setShowCreateModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-brand-950 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold mb-2 border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Spontaneous Hangouts & Meetups</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Traveler Linkups in <span className="text-amber-400">Barcelona</span>
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Never travel or eat alone. Join hangouts created by guests and hostels, or host your own!
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="relative z-10 mt-5 sm:mt-0 sm:absolute sm:top-8 sm:right-8 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg shadow-brand-500/25 flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Host a Linkup</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map(cat => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 border cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Linkups List */}
      <div className="space-y-4">
        {filteredLinkups.map(link => {
          const isFull = link.maxAttendees ? link.attendees.length >= link.maxAttendees : false;

          return (
            <div 
              key={link.id}
              className={`bg-white rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:shadow-lg ${
                link.isJoined ? 'border-brand-300 ring-1 ring-brand-200' : 'border-slate-200/90'
              }`}
            >
              {/* Top Row: Category, Date, Time */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200/60">
                    {link.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {link.date}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {link.time}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-brand-500" />
                  <span>{link.locationName}</span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {link.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {link.description}
              </p>

              {/* Host & Attendees Bar */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* Host Info */}
                <div className="flex items-center gap-3">
                  <img 
                    src={link.creator.avatar} 
                    alt={link.creator.name} 
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-xs"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <span>Hosted by {link.creator.name}</span>
                      <span>{link.creator.flag}</span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Staying at {link.hostelName}
                    </div>
                  </div>
                </div>

                {/* Attendees list and RSVP button */}
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  
                  {/* Guest Avatars */}
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {link.attendees.slice(0, 4).map(att => (
                        <img 
                          key={att.id} 
                          src={att.avatar} 
                          alt={att.name} 
                          className="w-7 h-7 rounded-full object-cover ring-2 ring-white shadow-xs"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      {link.attendees.length}{link.maxAttendees ? `/${link.maxAttendees}` : ''} going
                    </span>
                  </div>

                  {/* RSVP Button */}
                  <button
                    onClick={() => toggleRsvp(link.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer ${
                      link.isJoined
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                        : isFull
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-brand-500 text-white hover:bg-brand-600 shadow-md shadow-brand-500/20'
                    }`}
                  >
                    {link.isJoined ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>I'm Going!</span>
                      </>
                    ) : (
                      <span>Join Linkup</span>
                    )}
                  </button>

                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Create Linkup Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl animate-in slide-in-from-bottom duration-250">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-500" />
                <h3 className="text-lg font-bold text-slate-900">Create a Traveler Linkup</h3>
              </div>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Activity Title
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Sunset Tapas & Rooftop Beers"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Category
                  </label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500 bg-white"
                  >
                    <option value="Nightlife">Nightlife</option>
                    <option value="Food & Drinks">Food & Drinks</option>
                    <option value="Culture & Sightseeing">Culture & Sightseeing</option>
                    <option value="Coworking & Coffee">Coworking & Coffee</option>
                    <option value="Outdoors & Adventure">Outdoors & Adventure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Max Travelers
                  </label>
                  <input 
                    type="number"
                    min="3"
                    max="30"
                    value={newMaxAttendees}
                    onChange={(e) => setNewMaxAttendees(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Day
                  </label>
                  <select 
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500 bg-white"
                  >
                    <option value="Today">Today</option>
                    <option value="Tonight">Tonight</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="This Weekend">This Weekend</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Time
                  </label>
                  <input 
                    type="time" 
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Meeting Spot
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Hostel reception couch or Park Güell entrance"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Description & Plan
                </label>
                <textarea 
                  rows={3}
                  placeholder="Tell travelers what the plan is, what to bring, and why they should join!"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-brand-500"
                ></textarea>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-500 text-white hover:bg-brand-600 shadow-md shadow-brand-500/20"
                >
                  Publish Linkup
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
