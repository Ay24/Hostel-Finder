import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { HostelVibe } from '../types';
import { 
  Search, 
  Calendar, 
  Users, 
  SlidersHorizontal, 
  Sparkles, 
  X,
  MapPin,
  Check,
  Flame,
  Coffee,
  Laptop,
  Palmtree,
  Compass
} from 'lucide-react';

const VIBE_CHIPS: { label: HostelVibe; icon: React.ElementType; color: string }[] = [
  { label: 'Party & Nightlife', icon: Flame, color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { label: 'Chill & Relaxed', icon: Coffee, color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { label: 'Digital Nomad & Coworking', icon: Laptop, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { label: 'Eco & Nature', icon: Palmtree, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { label: 'Active & Adventure', icon: Compass, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
];

export const SearchHero: React.FC = () => {
  const { filters, setFilters, resetFilters } = useApp();
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  const toggleVibe = (vibe: HostelVibe) => {
    setFilters(prev => {
      const exists = prev.selectedVibes.includes(vibe);
      return {
        ...prev,
        selectedVibes: exists
          ? prev.selectedVibes.filter(v => v !== vibe)
          : [...prev.selectedVibes, vibe]
      };
    });
  };

  const handleDestinationSelect = (city: string) => {
    setFilters(prev => ({ ...prev, destination: city }));
    setDestDropdownOpen(false);
  };

  const activeFiltersCount = 
    (filters.destination ? 1 : 0) +
    filters.selectedVibes.length +
    (filters.onlyFreeCancellation ? 1 : 0) +
    (filters.onlyCurtainBeds ? 1 : 0) +
    (filters.onlyBreakfastIncluded ? 1 : 0) +
    (filters.minRating > 8.5 ? 1 : 0);

  return (
    <div className="relative mb-6">
      
      {/* Hero Banner Header */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 md:p-10 shadow-xl shadow-slate-900/10">
        
        {/* Subtle decorative glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-brand-300 text-xs font-semibold mb-3 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>Meet fellow travelers before you even arrive</span>
          </div>
          
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            Book Hostels. <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-amber-300 to-brand-300">Unlock Social Linkups.</span>
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base font-normal max-w-2xl">
            See who else is staying at the hostel, join rooftop hangouts, group chats, and make lifelong travel friends anywhere in the world.
          </p>
        </div>

        {/* Floating Search Bar Container */}
        <div className="relative z-20 mt-6 bg-white rounded-2xl p-2 sm:p-3 shadow-2xl text-slate-800 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-3 items-center">
            
            {/* Destination Input & Quick Autocomplete */}
            <div className="md:col-span-5 relative">
              <div 
                onClick={() => setDestDropdownOpen(true)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-brand-400 transition-colors cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    Destination
                  </span>
                  <input
                    type="text"
                    placeholder="Where are you roaming? (e.g. Barcelona, Tokyo)"
                    value={filters.destination}
                    onChange={(e) => setFilters(prev => ({ ...prev, destination: e.target.value }))}
                    className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {filters.destination && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFilters(prev => ({ ...prev, destination: '' })); }}
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Destination Dropdown */}
              {destDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 p-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 flex justify-between items-center">
                    <span>Popular Nomad Destinations</span>
                    <button 
                      onClick={() => setDestDropdownOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-600"
                    >
                      Close
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
                    {POPULAR_DESTINATIONS.map((dest) => (
                      <div
                        key={dest.name}
                        onClick={() => handleDestinationSelect(dest.name)}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                      >
                        <span className="text-xl">{dest.flag}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{dest.name}, {dest.country}</div>
                          <div className="text-[10px] text-slate-600">{dest.travelersCount} travelers going</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Date Pickers */}
            <div className="md:col-span-4 flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                <div className="flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">Dates</span>
                  <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <span>Nov 6</span>
                    <span className="text-slate-600 font-normal">→</span>
                    <span>Nov 10 (4 nights)</span>
                  </div>
                </div>
              </div>

              {/* Guests Count */}
              <div className="w-24 flex items-center gap-2 px-2.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <Users className="w-4 h-4 text-slate-500 shrink-0" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-600">Guests</span>
                  <span className="text-xs font-semibold text-slate-800">1 Solo</span>
                </div>
              </div>
            </div>

            {/* Filter Drawer & Submit Buttons */}
            <div className="md:col-span-3 flex items-center gap-2">
              <button
                onClick={() => setShowFiltersModal(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  activeFiltersCount > 0
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-brand-500 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {}}
                className="flex-1 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white py-3 px-4 rounded-xl text-xs font-bold shadow-md shadow-brand-500/25 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Vibe Quick-Filter Chips */}
      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider shrink-0 pl-1">
          Hostel Vibes:
        </span>
        {VIBE_CHIPS.map(({ label, icon: Icon, color }) => {
          const isSelected = filters.selectedVibes.includes(label);
          return (
            <button
              key={label}
              onClick={() => toggleVibe(label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 border cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : `${color} hover:shadow-xs`
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
          );
        })}

        {filters.selectedVibes.length > 0 && (
          <button
            onClick={() => setFilters(prev => ({ ...prev, selectedVibes: [] }))}
            className="text-xs text-brand-600 font-bold hover:underline shrink-0 ml-1 cursor-pointer"
          >
            Clear vibes
          </button>
        )}
      </div>

      {/* Filter Modal Sheet */}
      {showFiltersModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl animate-in slide-in-from-bottom duration-250">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-brand-500" />
                <h3 className="text-lg font-bold text-slate-900">Hostel Search Filters</h3>
              </div>
              <button 
                onClick={() => setShowFiltersModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 py-4">
              
              {/* Sort By */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Sort By
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  {[
                    { id: 'recommended', label: 'RoamTribe Recommended' },
                    { id: 'social_buzz', label: '🔥 Social Buzz (Most Going)' },
                    { id: 'rating', label: '⭐ Highest Rated' },
                    { id: 'price_low', label: '💶 Lowest Price' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setFilters(prev => ({ ...prev, sortBy: opt.id as any }))}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition-colors ${
                        filters.sortBy === opt.id
                          ? 'border-brand-500 bg-brand-50/70 text-brand-700 font-bold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Max Price Per Bed
                  </label>
                  <span className="text-sm font-extrabold text-brand-600">
                    Up to €{filters.maxPrice} / night
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="5"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="w-full accent-brand-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-600 mt-1">
                  <span>€20 (Budget)</span>
                  <span>€150 (Private/Boutique)</span>
                </div>
              </div>

              {/* Minimum Overall Rating */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Minimum Rating
                  </label>
                  <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                    {filters.minRating}+ / 10
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[8.0, 8.5, 9.0, 9.5].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setFilters(prev => ({ ...prev, minRating: rate }))}
                      className={`py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                        filters.minRating === rate
                          ? 'border-brand-500 bg-brand-50 text-brand-700'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {rate}+ {rate >= 9.5 ? '🏆' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Essential Hostel Features Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Hostel-Specific Essentials
                </label>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyCurtainBeds}
                      onChange={(e) => setFilters(prev => ({ ...prev, onlyCurtainBeds: e.target.checked }))}
                      className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Privacy Pods / Blackout Curtains</div>
                      <div className="text-[11px] text-slate-600">Only show dorms with full privacy curtains & personal lamps</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyFreeCancellation}
                      onChange={(e) => setFilters(prev => ({ ...prev, onlyFreeCancellation: e.target.checked }))}
                      className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Free Cancellation (24h/48h)</div>
                      <div className="text-[11px] text-slate-600">Full refund if plans change before arrival</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyBreakfastIncluded}
                      onChange={(e) => setFilters(prev => ({ ...prev, onlyBreakfastIncluded: e.target.checked }))}
                      className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Free Breakfast Included</div>
                      <div className="text-[11px] text-slate-600">Free pancakes, waffles, fresh fruit, or continental buffet</div>
                    </div>
                  </label>
                </div>
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                Reset all
              </button>
              <button
                onClick={() => setShowFiltersModal(false)}
                className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 cursor-pointer"
              >
                Show Hostels
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
