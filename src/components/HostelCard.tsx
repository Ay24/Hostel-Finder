import React from 'react';
import { HostelProperty } from '../types';
import { useApp } from '../context/AppContext';
import { MOCK_TRAVELERS } from '../data/mockData';
import { 
  Star, 
  MapPin, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Coffee, 
  Train,
  Heart,
  CalendarCheck
} from 'lucide-react';

interface HostelCardProps {
  hostel: HostelProperty;
}

export const HostelCard: React.FC<HostelCardProps> = ({ hostel }) => {
  const { setSelectedHostel, setWhosGoingModalHostel } = useApp();

  // Find travelers linked to this hostel or top travelers to show
  const travelersGoing = MOCK_TRAVELERS.filter(
    t => !t.stayDates || t.stayDates.hostelId === hostel.id
  ).slice(0, 4);

  return (
    <div 
      onClick={() => setSelectedHostel(hostel)}
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-300 transition-all duration-300 flex flex-col cursor-pointer"
    >
      
      {/* Image & Overlay Badges */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-slate-100">
        <img 
          src={hostel.heroImage} 
          alt={hostel.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            {hostel.vibes.slice(0, 2).map((vibe) => (
              <span 
                key={vibe} 
                className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 backdrop-blur-md text-white shadow-sm"
              >
                {vibe}
              </span>
            ))}
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); }}
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 hover:bg-white shadow-sm transition-colors pointer-events-auto cursor-pointer"
          >
            <Heart className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Bottom Social Moat Overlay: "See Who's Going" Bar */}
        <div 
          onClick={(e) => {
            e.stopPropagation();
            setWhosGoingModalHostel(hostel);
          }}
          className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-900/90 backdrop-blur-md rounded-xl p-2 px-3 text-white flex items-center justify-between border border-white/10 hover:bg-slate-900 transition-colors shadow-lg cursor-pointer"
        >
          <div className="flex items-center gap-2">
            {/* Stacked Avatars with Flags */}
            <div className="flex -space-x-2 overflow-hidden">
              {travelersGoing.map((traveler) => (
                <div key={traveler.id} className="relative inline-block">
                  <img
                    className="inline-block h-6 w-6 rounded-full ring-2 ring-slate-900 object-cover"
                    src={traveler.avatar}
                    alt={traveler.name}
                  />
                  <span className="absolute -bottom-1 -right-1 text-[9px] leading-none">
                    {traveler.flag}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-medium leading-tight">
              <span className="font-bold text-amber-300">
                {hostel.socialHighlights.travelersGoingCount} travelers going
              </span>
              <span className="hidden sm:inline text-slate-300 text-[10px] ml-1">
                • {hostel.socialHighlights.activeLinkupsCount} linkups
              </span>
            </div>
          </div>

          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-300 hover:text-brand-200 flex items-center gap-1">
            <span>View Tribe</span>
            <span className="text-xs">→</span>
          </span>
        </div>

      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Rating & Review Header */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{hostel.neighborhood}, {hostel.city}</span>
                <span>•</span>
                <span>{hostel.distanceToCenterKm}km from center</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-brand-600 transition-colors">
                {hostel.name}
              </h3>
            </div>

            {/* Score Pill */}
            <div className="text-right shrink-0">
              <div className="inline-flex items-center gap-1 bg-emerald-600 text-white font-extrabold text-xs sm:text-sm px-2 py-0.5 rounded-lg shadow-xs">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{hostel.ratings.overall}</span>
              </div>
              <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mt-0.5">
                {hostel.ratings.ratingCategory}
              </div>
            </div>
          </div>

          {/* Social Score Highlight: Atmosphere */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-800 my-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Atmosphere Rating: <strong className="text-amber-900 font-extrabold">{hostel.ratings.atmosphere}/10</strong></span>
            <span className="text-[10px] text-amber-600 font-normal">({hostel.ratings.reviewCount} reviews)</span>
          </div>

          {/* Quick Perks Chips */}
          <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600 font-medium mb-3">
            <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
              <Train className="w-3 h-3 text-slate-500" />
              {hostel.nearestMetro}
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Privacy Pod Curtains
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
              <CalendarCheck className="w-3 h-3 text-blue-600" />
              Free Cancel (24h)
            </span>
          </div>
        </div>

        {/* Footer Pricing & CTA */}
        <div className="pt-3 border-t border-slate-100 flex items-end justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Dorm bed from
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {hostel.currency}{hostel.minPricePerNight}
              </span>
              <span className="text-xs text-slate-500 font-normal">/ night</span>
            </div>
            <span className="text-[10px] font-bold text-brand-600 block">
              Reserve with only 15% deposit
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedHostel(hostel);
            }}
            className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md shadow-brand-500/20 transition-all active:scale-95 cursor-pointer"
          >
            Choose Bed
          </button>
        </div>

      </div>

    </div>
  );
};
