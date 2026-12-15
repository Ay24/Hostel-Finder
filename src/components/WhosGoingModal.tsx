import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Users, 
  MessageCircle, 
  MapPin, 
  Globe, 
  Sparkles,
  Calendar,
  ShieldCheck,
  Check
} from 'lucide-react';

export const WhosGoingModal: React.FC = () => {
  const { 
    whosGoingModalHostel, 
    setWhosGoingModalHostel, 
    travelers, 
    openDirectMessage,
    currentUser
  } = useApp();

  if (!whosGoingModalHostel) return null;

  // Travelers booked to stay at this property or in the area
  const hostelTravelers = travelers.filter(
    t => !t.stayDates || t.stayDates.hostelId === whosGoingModalHostel.id
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-250">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Who's Staying at {whosGoingModalHostel.name}
                </h3>
              </div>
              <p className="text-xs text-slate-300 font-normal">
                {whosGoingModalHostel.socialHighlights.travelersGoingCount} confirmed travelers arriving this week
              </p>
            </div>
          </div>

          <button 
            onClick={() => setWhosGoingModalHostel(null)}
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informative Banner */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200/60 p-3 px-5 flex items-center gap-2 text-xs text-amber-900">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            Connect with guests before checking in. Once your bed is reserved, your profile will also appear here!
          </span>
        </div>

        {/* Travelers List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {hostelTravelers.map((traveler) => (
            <div 
              key={traveler.id}
              className="bg-slate-50 hover:bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-brand-300 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              
              {/* Avatar & Info */}
              <div className="flex items-start gap-3.5 flex-1 min-w-0">
                <div className="relative shrink-0">
                  <img 
                    src={traveler.avatar} 
                    alt={traveler.name} 
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-sm"
                  />
                  <span className="absolute -bottom-1 -right-1 text-sm bg-white rounded-full px-1 shadow-xs border border-slate-100">
                    {traveler.flag}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-bold text-slate-900">{traveler.name}</h4>
                    <span className="text-xs text-slate-500 font-medium">({traveler.age} yo)</span>
                    <span className="text-[11px] font-semibold text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200/70">
                      {traveler.nationality}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {traveler.bio}
                  </p>

                  {/* Badges & Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full border border-brand-200/60">
                      <Globe className="w-3 h-3" />
                      {traveler.visitedCountriesCount} countries
                    </span>

                    {traveler.travelStyle.slice(0, 2).map((style) => (
                      <span key={style} className="text-[10px] font-medium bg-white text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                        {style}
                      </span>
                    ))}

                    <span className="text-[10px] text-slate-500 flex items-center gap-1 ml-1">
                      🗣️ {traveler.languages.join(', ')}
                    </span>
                  </div>

                </div>
              </div>

              {/* Action Button: Say Hi / Message */}
              <div className="w-full sm:w-auto shrink-0 flex items-center gap-2">
                <button
                  onClick={() => openDirectMessage(traveler)}
                  className="w-full sm:w-auto bg-white hover:bg-brand-500 hover:text-white text-slate-800 border border-slate-200 hover:border-brand-500 font-bold text-xs px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Say Hi 👋</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verified RoamTribe profiles</span>
          </div>

          <button
            onClick={() => setWhosGoingModalHostel(null)}
            className="text-xs font-bold text-slate-700 hover:text-slate-900 bg-white px-4 py-2 rounded-xl border border-slate-200 cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
