import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShieldCheck, 
  Calendar, 
  Users, 
  CreditCard, 
  Sparkles, 
  CheckCircle2, 
  Lock,
  ArrowRight
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { 
    bookingModalRoom, 
    setBookingModalRoom, 
    createBooking, 
    currentUser, 
    filters 
  } = useApp();

  const [paymentChoice, setPaymentChoice] = useState<'deposit' | 'full'>('deposit');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!bookingModalRoom) return null;

  const { hostel, room } = bookingModalRoom;
  const nights = 4; // Nov 6 to Nov 10
  const totalPrice = room.pricePerNight * nights;
  const deposit = Math.round((totalPrice * (room.depositPercentage / 100)) * 100) / 100;
  const payOnArrival = Math.round((totalPrice - deposit) * 100) / 100;
  const chargeAmount = paymentChoice === 'deposit' ? deposit : totalPrice;

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      createBooking(hostel, room, nights);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-250">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Complete Bed Reservation</h3>
              <p className="text-xs text-slate-300 font-normal">{hostel.name}</p>
            </div>
          </div>

          <button 
            onClick={() => setBookingModalRoom(null)}
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 text-slate-800">
          
          {/* Summary Box */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 block">
                  Selected Accommodation
                </span>
                <h4 className="text-sm font-bold text-slate-900">{room.name}</h4>
                <div className="text-xs text-slate-500 mt-0.5">{hostel.city}, {hostel.country}</div>
              </div>
              <div className="text-right">
                <span className="text-sm font-extrabold text-slate-900">{hostel.currency}{room.pricePerNight}</span>
                <span className="text-[10px] text-slate-500 block">per night</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Nov 6 – Nov 10 ({nights} nights)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>1 Traveler</span>
              </div>
            </div>
          </div>

          {/* Social Moat Opt-In Highlight */}
          <div className="bg-gradient-to-r from-brand-50 to-amber-50 rounded-2xl p-3.5 border border-brand-200/80 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700">
              <span className="font-bold text-slate-900 block mb-0.5">
                Unlocks Social Moat on RoamTribe
              </span>
              Booking this bed automatically adds you to the confirmed guest list and unlocks the 
              <strong> {hostel.name} Group Chat</strong> and <strong>Linkups</strong>!
            </div>
          </div>

          {/* Guest Info */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Primary Guest & Traveler Passport
            </label>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white" 
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{currentUser.name}</span>
                  <span>{currentUser.flag}</span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {currentUser.nationality} • {currentUser.bio}
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            </div>
          </div>

          {/* Payment Option: Deposit Only vs Pay Full */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Payment Flexibility
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentChoice('deposit')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  paymentChoice === 'deposit'
                    ? 'border-brand-500 bg-brand-50/70 ring-1 ring-brand-500'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-900">Pay 15% Deposit</span>
                  <span className="text-[10px] font-bold text-brand-600 bg-brand-100 px-1.5 py-0.5 rounded">
                    Popular
                  </span>
                </div>
                <div className="text-base font-extrabold text-slate-900 mt-1">
                  {hostel.currency}{deposit}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Pay {hostel.currency}{payOnArrival} at reception
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentChoice('full')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  paymentChoice === 'full'
                    ? 'border-brand-500 bg-brand-50/70 ring-1 ring-brand-500'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-900">Pay Full Amount</span>
                </div>
                <div className="text-base font-extrabold text-slate-900 mt-1">
                  {hostel.currency}{totalPrice}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Check-in fast without payment
                </div>
              </button>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50/80 p-3 rounded-xl border border-emerald-200/60">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Free cancellation</strong> until 24 hours before check-in. Instant refund to your card.
            </span>
          </div>

        </div>

        {/* Footer Action */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Due Now
            </span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {hostel.currency}{chargeAmount}
            </div>
          </div>

          <button
            onClick={handleConfirm}
            disabled={isProcessing}
            className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm py-3 px-5 rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Securing Bed & Profile...</span>
            ) : (
              <>
                <span>Confirm Bed & Unlock Social</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
