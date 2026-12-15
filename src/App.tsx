import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { SearchHero } from './components/SearchHero';
import { HostelCard } from './components/HostelCard';
import { HostelDetailModal } from './components/HostelDetailModal';
import { WhosGoingModal } from './components/WhosGoingModal';
import { BookingModal } from './components/BookingModal';
import { SocialLinkupsView } from './components/SocialLinkupsView';
import { ChatHubView } from './components/ChatHubView';
import { MyTripsView } from './components/MyTripsView';
import { ProfileView } from './components/ProfileView';
import { ToastContainer } from './components/ToastContainer';
import { 
  Compass, 
  Users, 
  Sparkles, 
  Smartphone, 
  Monitor, 
  MapPin, 
  ShieldCheck, 
  Flame,
  Globe
} from 'lucide-react';

export const AppContent: React.FC = () => {
  const { 
    hostels, 
    activeTab, 
    filters, 
    viewMode, 
    setViewMode,
    resetFilters 
  } = useApp();

  // Filter hostels according to user filters
  const filteredHostels = hostels.filter(h => {
    // Destination filter
    if (filters.destination && !h.city.toLowerCase().includes(filters.destination.toLowerCase()) && !h.country.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false;
    }
    // Vibes filter
    if (filters.selectedVibes.length > 0) {
      const hasVibe = filters.selectedVibes.some(v => h.vibes.includes(v));
      if (!hasVibe) return false;
    }
    // Min rating
    if (h.ratings.overall < filters.minRating) return false;
    // Max price
    if (h.minPricePerNight > filters.maxPrice) return false;
    // Free cancel
    if (filters.onlyFreeCancellation && !h.rooms.some(r => r.freeCancellationHours > 0)) return false;
    // Breakfast
    if (filters.onlyBreakfastIncluded && !h.rooms.some(r => r.includesBreakfast)) return false;
    // Curtain beds
    if (filters.onlyCurtainBeds && !h.rooms.some(r => r.features.some(f => f.toLowerCase().includes('curtain') || f.toLowerCase().includes('pod')))) return false;

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'rating') return b.ratings.overall - a.ratings.overall;
    if (filters.sortBy === 'price_low') return a.minPricePerNight - b.minPricePerNight;
    if (filters.sortBy === 'social_buzz') return b.socialHighlights.travelersGoingCount - a.socialHighlights.travelersGoingCount;
    return 0;
  });

  return (
    <div className={`min-h-screen ${viewMode === 'mobile' ? 'bg-slate-900 py-6 px-2 flex justify-center items-start' : 'bg-slate-50'}`}>
      
      {/* Toast notifications */}
      <ToastContainer />

      {/* When in Mobile Mode, wrap in realistic smartphone mockup */}
      <div className={viewMode === 'mobile' ? 'w-full max-w-[420px] bg-slate-50 min-h-[840px] rounded-[42px] border-[10px] border-slate-800 shadow-2xl overflow-hidden relative flex flex-col' : 'w-full'}>
        
        {/* Mobile Phone Top Notch / Status Bar */}
        {viewMode === 'mobile' && (
          <div className="bg-slate-900 text-white px-6 py-2.5 flex items-center justify-between text-xs select-none">
            <span className="font-semibold text-[11px]">9:41</span>
            <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto"></div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span>5G</span>
              <span>100%</span>
            </div>
          </div>
        )}

        {/* Global Navigation Header */}
        <Navbar />

        {/* Main Body Content based on activeTab */}
        <main className={`flex-1 ${viewMode === 'mobile' ? 'p-3 pb-24' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20'}`}>
          
          {activeTab === 'explore' && (
            <div className="space-y-6">
              
              {/* Search & Vibe Filter Section */}
              <SearchHero />

              {/* Results Bar */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span>Available Hostels</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                      {filteredHostels.length}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hostels featuring active guest groups & traveler linkups
                  </p>
                </div>

                {filteredHostels.length === 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-bold text-brand-600 hover:underline cursor-pointer"
                  >
                    Reset all filters
                  </button>
                )}
              </div>

              {/* Hostels Grid */}
              {filteredHostels.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredHostels.map(hostel => (
                    <HostelCard key={hostel.id} hostel={hostel} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
                  <Compass className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-base font-bold text-slate-800">No hostels match your active filters</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Try broadening your price range, vibe tags, or clearing specific amenities.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="bg-brand-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}

            </div>
          )}

          {activeTab === 'linkups' && <SocialLinkupsView />}
          {activeTab === 'chats' && <ChatHubView />}
          {activeTab === 'trips' && <MyTripsView />}
          {activeTab === 'profile' && <ProfileView />}

        </main>

        {/* Bottom Navigation for Mobile Phone view or narrow screens */}
        {(viewMode === 'mobile' || true) && (
          <div className="block md:hidden">
            <BottomNav />
          </div>
        )}
        {viewMode === 'mobile' && (
          <div className="hidden md:block">
            <BottomNav />
          </div>
        )}

      </div>

      {/* Floating Viewport Switcher when in Mobile Simulation */}
      {viewMode === 'mobile' && (
        <button
          onClick={() => setViewMode('desktop')}
          className="fixed bottom-6 right-6 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 cursor-pointer z-50 border border-white/20 animate-bounce-light"
        >
          <Monitor className="w-4 h-4" />
          <span>Switch to Full Desktop View</span>
        </button>
      )}

      {/* Modals */}
      <HostelDetailModal />
      <WhosGoingModal />
      <BookingModal />

    </div>
  );
};

export default function App() {
  return <AppContent />;
}
