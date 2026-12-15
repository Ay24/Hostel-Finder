import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, 
  Users, 
  MessageCircle, 
  Luggage, 
  Smartphone, 
  Monitor, 
  Sparkles,
  Search,
  Globe
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    viewMode, 
    setViewMode, 
    bookings, 
    currentUser,
    chatChannels
  } = useApp();

  const totalUnread = chatChannels.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('explore')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                  Roam<span className="text-brand-500">Tribe</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-brand-50 text-brand-600 border border-brand-200/60 uppercase tracking-wider">
                  Social
                </span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium hidden sm:block">
                The Social Hostel & Nomad Travel App
              </p>
            </div>
          </div>

          {/* Center Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => setActiveTab('explore')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Explore Hostels</span>
            </button>

            <button
              onClick={() => setActiveTab('linkups')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all relative cursor-pointer ${
                activeTab === 'linkups'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Linkups & Hangouts</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('chats')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all relative cursor-pointer ${
                activeTab === 'chats'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Hostel Chats</span>
              {totalUnread > 0 && (
                <span className="bg-brand-500 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                  {totalUnread}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('trips')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'trips'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <Luggage className="w-4 h-4" />
              <span>My Trips</span>
              {bookings.length > 0 && (
                <span className="bg-slate-200 text-slate-700 text-[11px] font-bold px-1.5 rounded-full">
                  {bookings.length}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Tools: Viewport Mode Switcher & Profile */}
          <div className="flex items-center gap-3">
            
            {/* Viewport Frame Toggle: Phone View vs Desktop View */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200" title="Switch view between Mobile Phone simulation and Full Desktop layout">
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'mobile'
                    ? 'bg-white text-brand-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span className="hidden lg:inline text-xs font-semibold">Mobile App</span>
              </button>
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'desktop'
                    ? 'bg-white text-brand-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span className="hidden lg:inline text-xs font-semibold">Desktop</span>
              </button>
            </div>

            {/* Currency Pill */}
            <div className="hidden sm:flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>EUR (€)</span>
            </div>

            {/* Profile Avatar Button */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 p-1 pl-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col text-right hidden lg:block">
                <span className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name.split(' ')[0]}</span>
                <span className="text-[10px] text-brand-600 font-semibold">{currentUser.flag} {currentUser.nationality}</span>
              </div>
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
