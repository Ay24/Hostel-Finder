import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RoomBedOption } from '../types';
import { MOCK_TRAVELERS } from '../data/mockData';
import { 
  X, 
  Star, 
  MapPin, 
  Users, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Coffee, 
  Wifi, 
  Flame, 
  ChevronRight,
  Info,
  DollarSign
} from 'lucide-react';

export const HostelDetailModal: React.FC = () => {
  const { 
    selectedHostel, 
    setSelectedHostel, 
    setWhosGoingModalHostel,
    setBookingModalRoom,
    filters 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'rooms' | 'social' | 'reviews' | 'amenities'>('rooms');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!selectedHostel) return null;

  const travelersGoing = MOCK_TRAVELERS.filter(
    t => !t.stayDates || t.stayDates.hostelId === selectedHostel.id
  );

  const handleBookRoom = (room: RoomBedOption) => {
    setBookingModalRoom({ hostel: selectedHostel, room });
  };

  const ratingCategories = [
    { label: 'Atmosphere', score: selectedHostel.ratings.atmosphere, highlight: true },
    { label: 'Staff', score: selectedHostel.ratings.staff },
    { label: 'Cleanliness', score: selectedHostel.ratings.cleanliness },
    { label: 'Location', score: selectedHostel.ratings.location },
    { label: 'Facilities', score: selectedHostel.ratings.facilities },
    { label: 'Value', score: selectedHostel.ratings.valueForMoney },
    { label: 'Security', score: selectedHostel.ratings.security },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-4xl rounded-t-3xl sm:rounded-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-250">
        
        {/* Sticky Header with Title and Close */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-bold text-slate-900 truncate">
                {selectedHostel.name}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{selectedHostel.address}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setSelectedHostel(null)}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          
          {/* Photo Gallery Carousel */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-950 overflow-hidden">
            <img 
              src={selectedHostel.images[selectedImageIndex] || selectedHostel.heroImage} 
              alt={selectedHostel.name} 
              className="w-full h-full object-cover transition-all duration-300"
            />
            
            {/* Gallery Thumbnails Strip */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 overflow-x-auto p-1 bg-slate-900/60 backdrop-blur-md rounded-xl max-w-fit">
              {selectedHostel.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImageIndex === idx ? 'border-brand-500 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Price Pill Floating */}
            <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md text-white px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-1.5 shadow-lg">
              <span className="text-xs text-slate-300">Beds from</span>
              <span className="text-lg font-extrabold text-amber-300">
                {selectedHostel.currency}{selectedHostel.minPricePerNight}
              </span>
              <span className="text-xs text-slate-300">/ night</span>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            
            {/* Social Moat Bar: "See Who's Going" */}
            <div 
              onClick={() => setWhosGoingModalHostel(selectedHostel)}
              className="bg-gradient-to-r from-brand-500 via-amber-500 to-brand-600 rounded-2xl p-4 text-white shadow-lg shadow-brand-500/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer group hover:scale-[1.01] transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5 overflow-hidden ring-2 ring-white/30 rounded-full p-0.5 bg-white/20">
                  {travelersGoing.slice(0, 5).map(t => (
                    <img 
                      key={t.id} 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-900" 
                    />
                  ))}
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-200">
                    Social Moat • Meet Confirmed Guests
                  </div>
                  <h4 className="text-base font-extrabold text-white">
                    {selectedHostel.socialHighlights.travelersGoingCount} travelers staying this week
                  </h4>
                  <p className="text-xs text-white/90">
                    Connect before checking in • Join group chats & rooftop linkups
                  </p>
                </div>
              </div>

              <button className="bg-white text-slate-900 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md group-hover:bg-amber-100 transition-colors flex items-center gap-1.5 shrink-0">
                <span>View Guest List</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Description & Vibes */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedHostel.vibes.map(v => (
                  <span key={v} className="bg-slate-100 text-slate-800 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
                    {v}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedHostel.description}
              </p>
            </div>

            {/* 7-Pillar Rating Grid */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center">
                    {selectedHostel.ratings.overall}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {selectedHostel.ratings.ratingCategory} Experience
                    </h4>
                    <span className="text-xs text-slate-500">
                      Based on {selectedHostel.ratings.reviewCount} verified solo and group travelers
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ratingCategories.map(cat => (
                  <div 
                    key={cat.label} 
                    className={`p-2.5 rounded-xl border ${
                      cat.highlight 
                        ? 'bg-amber-50 border-amber-300/80' 
                        : 'bg-white border-slate-200/70'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className={`font-semibold ${cat.highlight ? 'text-amber-900 font-bold' : 'text-slate-600'}`}>
                        {cat.label}
                      </span>
                      <span className={`font-extrabold ${cat.highlight ? 'text-amber-700 text-sm' : 'text-slate-900'}`}>
                        {cat.score}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${cat.highlight ? 'bg-amber-500' : 'bg-emerald-500'}`}
                        style={{ width: `${(cat.score / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tab Navigation: Rooms, Daily Events, Reviews */}
            <div className="border-b border-slate-200 flex gap-4 text-sm font-bold">
              <button
                onClick={() => setActiveTab('rooms')}
                className={`pb-3 px-1 border-b-2 cursor-pointer transition-colors ${
                  activeTab === 'rooms' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Choose Room & Beds ({selectedHostel.rooms.length})
              </button>
              <button
                onClick={() => setActiveTab('social')}
                className={`pb-3 px-1 border-b-2 cursor-pointer transition-colors ${
                  activeTab === 'social' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Hostel Events ({selectedHostel.events.length})
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 px-1 border-b-2 cursor-pointer transition-colors ${
                  activeTab === 'reviews' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Verified Reviews ({selectedHostel.reviews.length})
              </button>
            </div>

            {/* Tab Content: Room Selection */}
            {activeTab === 'rooms' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500 bg-brand-50/50 p-2.5 rounded-xl border border-brand-100">
                  <div className="flex items-center gap-1.5 text-brand-800 font-semibold">
                    <Info className="w-4 h-4 text-brand-500" />
                    <span>Selected Dates: Nov 6 - Nov 10 (4 nights) • 1 Guest</span>
                  </div>
                  <span className="font-bold text-brand-600">Free Cancellation Available</span>
                </div>

                <div className="space-y-3">
                  {selectedHostel.rooms.map((room) => (
                    <div 
                      key={room.id}
                      className="border border-slate-200 rounded-2xl p-4 sm:p-5 hover:border-brand-400 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-bold text-slate-900">{room.name}</h4>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {room.capacity} Beds Total
                          </span>
                          {room.availableBeds <= 3 && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                              Only {room.availableBeds} beds left!
                            </span>
                          )}
                        </div>

                        {/* Features list */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-600">
                          {room.features.map(f => (
                            <div key={f} className="flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 pt-1">
                          <span className="text-emerald-700">✓ {room.freeCancellationHours}h Free Cancellation</span>
                          {room.includesBreakfast && <span className="text-amber-700">✓ Free Breakfast</span>}
                          {room.linenIncluded && <span>✓ Linens Included</span>}
                        </div>
                      </div>

                      {/* Pricing & Selection */}
                      <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                        <div className="text-left md:text-right">
                          <div className="text-xs text-slate-400">Price per night</div>
                          <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                            {selectedHostel.currency}{room.pricePerNight}
                          </div>
                          <div className="text-[10px] font-semibold text-brand-600">
                            Only {selectedHostel.currency}{Math.round(room.pricePerNight * 4 * 0.15)} deposit now
                          </div>
                        </div>

                        <button
                          onClick={() => handleBookRoom(room)}
                          className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md shadow-brand-500/20 active:scale-95 transition-all cursor-pointer"
                        >
                          Book Bed
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Content: Daily Events */}
            {activeTab === 'social' && (
              <div className="space-y-3">
                {selectedHostel.events.map((ev) => (
                  <div key={ev.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-brand-100 text-brand-800">
                          {ev.day} • {ev.time}
                        </span>
                        {ev.isFree ? (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                            Free Event
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-slate-600 bg-white px-2 py-0.5 rounded-md">
                            Hostel Hosted
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{ev.title}</h4>
                      <p className="text-xs text-slate-600">{ev.description}</p>
                      <div className="text-[11px] font-semibold text-slate-500 pt-1">
                        🔥 {ev.attendeesCount} guests attending
                      </div>
                    </div>

                    <button className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl shrink-0 cursor-pointer">
                      I'm Down 👋
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Tab Content: Verified Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {selectedHostel.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{rev.authorFlag}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{rev.authorName}</div>
                          <div className="text-[10px] text-slate-500">{rev.authorType} • {rev.roomStayed}</div>
                        </div>
                      </div>
                      <div className="bg-emerald-600 text-white font-bold text-xs px-2 py-0.5 rounded-md">
                        {rev.rating}.0
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      "{rev.comment}"
                    </p>
                    <div className="text-[10px] text-slate-400">
                      Stayed {rev.date} • {rev.helpfulCount} people found this helpful
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
