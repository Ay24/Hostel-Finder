import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Users, MessageCircle, Luggage, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, chatChannels, bookings } = useApp();
  const totalUnread = chatChannels.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  const navItems = [
    { id: 'explore' as const, label: 'Explore', icon: Compass },
    { id: 'linkups' as const, label: 'Linkups', icon: Users, badgeDot: true },
    { id: 'chats' as const, label: 'Chats', icon: MessageCircle, badgeCount: totalUnread },
    { id: 'trips' as const, label: 'My Trips', icon: Luggage, badgeCount: bookings.length },
    { id: 'profile' as const, label: 'Passport', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 pb-safe pt-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="max-w-md mx-auto grid grid-cols-5 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-1 relative transition-transform active:scale-95 cursor-pointer ${
                isActive ? 'text-brand-600' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-colors ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                
                {/* Badge Dot */}
                {item.badgeDot && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white"></span>
                  </span>
                )}

                {/* Badge Count */}
                {item.badgeCount !== undefined && item.badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-brand-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                    {item.badgeCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-1 font-semibold tracking-tight ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
              {isActive && (
                <div className="w-4 h-1 bg-brand-500 rounded-full mt-0.5 animate-pulse"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
