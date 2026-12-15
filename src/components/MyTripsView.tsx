import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Luggage, 
  MapPin, 
  Calendar, 
  MessageCircle, 
  Users, 
  ShieldCheck, 
  QrCode, 
  ChevronRight,
  Sparkles,
  Train,
  CheckCircle2
} from 'lucide-react';

export const MyTripsView: React.FC = () => {
  const { bookings, setActiveTab, setActiveChannelId } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">My Trips & Stays</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage your confirmed hostel bookings, digital room vouchers, and unlocked social chats
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
          {bookings.length} Active Booking{bookings.length !== 1 ? 's' : ''}
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Luggage className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No upcoming trips yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Explore top rated hostels with vibrant social vibes, reserve with only 15% deposit, and unlock guest chats!
          </p>
          <button
            onClick={() => setActiveTab('explore')}
            className="bg-brand-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md cursor-pointer"
          >
            Explore Hostels
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div 
              key={booking.id}
              className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md overflow-hidden hover:border-brand-300 transition-all"
            >
              <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-slate-100">
                
                {/* Hostel & Room info */}
                <div className="flex items-start gap-4">
                  <img 
                    src={booking.hostel.heroImage} 
                    alt={booking.hostel.name} 
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0 shadow-xs"
                  />

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                        CONFIRMED
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        Ref: {booking.bookingReference}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {booking.hostel.name}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{booking.hostel.neighborhood}, {booking.hostel.city}</span>
                    </div>

                    <div className="text-xs font-semibold text-brand-600">
                      {booking.room.name}
                    </div>
                  </div>
                </div>

                {/* Dates & Payment */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 text-right md:min-w-[200px]">
                  <div className="text-xs font-semibold text-slate-800 flex items-center justify-end gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Nov 6 – Nov 10 ({booking.nightsCount} nights)</span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Deposit Paid: <strong className="text-emerald-700">€{booking.depositPaid}</strong>
                  </div>
                  <div className="text-xs text-slate-500">
                    Due at check-in: <strong className="text-slate-900">€{booking.payOnArrival}</strong>
                  </div>
                </div>

              </div>

              {/* Social Moat Action Shortcuts */}
              <div className="bg-slate-50/70 p-4 px-6 flex flex-wrap items-center justify-between gap-3">
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveChannelId('hostel-bcn-1');
                      setActiveTab('chats');
                    }}
                    className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Hostel Guests Chat</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('linkups')}
                    className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-brand-500" />
                    <span>Hostel Linkups</span>
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Keyless Check-in Ready
                  </span>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
