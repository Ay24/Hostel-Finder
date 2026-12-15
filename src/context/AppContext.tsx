import React, { createContext, useContext, useState } from 'react';
import {
  HostelProperty,
  TravelerProfile,
  Linkup,
  ChatMessage,
  BookingReservation,
  FilterState,
  RoomBedOption,
  HostelVibe,
  RoomCategory
} from '../types';
import {
  MOCK_HOSTELS,
  MOCK_TRAVELERS,
  CURRENT_USER,
  MOCK_LINKUPS,
  MOCK_CHANNELS,
  INITIAL_MESSAGES,
  INITIAL_BOOKINGS
} from '../data/mockData';
import confetti from 'canvas-confetti';

export interface ToastItem {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  hostels: HostelProperty[];
  selectedHostel: HostelProperty | null;
  setSelectedHostel: (hostel: HostelProperty | null) => void;
  activeTab: 'explore' | 'linkups' | 'chats' | 'trips' | 'profile';
  setActiveTab: (tab: 'explore' | 'linkups' | 'chats' | 'trips' | 'profile') => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  currentUser: TravelerProfile;
  updateCurrentUser: (profile: Partial<TravelerProfile>) => void;
  travelers: TravelerProfile[];
  linkups: Linkup[];
  toggleRsvp: (linkupId: string) => void;
  createLinkup: (newLinkup: Omit<Linkup, 'id' | 'attendees' | 'isJoined'>) => void;
  chatChannels: typeof MOCK_CHANNELS;
  activeChannelId: string;
  setActiveChannelId: (channelId: string) => void;
  messages: Record<string, ChatMessage[]>;
  sendMessage: (channelId: string, text: string) => void;
  openDirectMessage: (traveler: TravelerProfile) => void;
  bookings: BookingReservation[];
  createBooking: (hostel: HostelProperty, room: RoomBedOption, nights: number) => void;
  whosGoingModalHostel: HostelProperty | null;
  setWhosGoingModalHostel: (hostel: HostelProperty | null) => void;
  bookingModalRoom: { hostel: HostelProperty; room: RoomBedOption } | null;
  setBookingModalRoom: (data: { hostel: HostelProperty; room: RoomBedOption } | null) => void;
  viewMode: 'desktop' | 'mobile';
  setViewMode: (mode: 'desktop' | 'mobile') => void;
  toasts: ToastItem[];
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const initialFilters: FilterState = {
  destination: '',
  checkInDate: '2026-11-06',
  checkOutDate: '2026-11-10',
  guests: 1,
  selectedVibes: [],
  selectedRoomCategories: [],
  maxPrice: 120,
  minRating: 8.5,
  sortBy: 'recommended',
  onlyFreeCancellation: false,
  onlyBreakfastIncluded: false,
  onlyCurtainBeds: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hostels] = useState<HostelProperty[]>(MOCK_HOSTELS);
  const [selectedHostel, setSelectedHostel] = useState<HostelProperty | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'linkups' | 'chats' | 'trips' | 'profile'>('explore');
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [currentUser, setCurrentUser] = useState<TravelerProfile>(CURRENT_USER);
  const [travelers] = useState<TravelerProfile[]>(MOCK_TRAVELERS);
  const [linkups, setLinkups] = useState<Linkup[]>(MOCK_LINKUPS);
  const [chatChannels, setChatChannels] = useState(MOCK_CHANNELS);
  const [activeChannelId, setActiveChannelId] = useState<string>('hostel-bcn-1');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_MESSAGES);
  const [bookings, setBookings] = useState<BookingReservation[]>(INITIAL_BOOKINGS);
  const [whosGoingModalHostel, setWhosGoingModalHostel] = useState<HostelProperty | null>(null);
  const [bookingModalRoom, setBookingModalRoom] = useState<{ hostel: HostelProperty; room: RoomBedOption } | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    addToast('Filters reset', 'Showing all available hostels');
  };

  const updateCurrentUser = (profile: Partial<TravelerProfile>) => {
    setCurrentUser(prev => ({ ...prev, ...profile }));
    addToast('Profile Updated', 'Your traveler passport details were saved.');
  };

  const toggleRsvp = (linkupId: string) => {
    setLinkups(prev => prev.map(item => {
      if (item.id === linkupId) {
        const isJoined = !item.isJoined;
        const attendees = isJoined
          ? [...item.attendees, currentUser]
          : item.attendees.filter(a => a.id !== currentUser.id);

        addToast(
          isJoined ? 'Joined Linkup!' : 'Left Linkup',
          isJoined ? `You're on the guest list for "${item.title}"` : `You removed yourself from "${item.title}"`,
          isJoined ? 'success' : 'info'
        );

        return { ...item, isJoined, attendees };
      }
      return item;
    }));
  };

  const createLinkup = (newLinkupData: Omit<Linkup, 'id' | 'attendees' | 'isJoined'>) => {
    const newId = `link-${Date.now()}`;
    const newLinkup: Linkup = {
      ...newLinkupData,
      id: newId,
      attendees: [currentUser],
      isJoined: true,
    };
    setLinkups(prev => [newLinkup, ...prev]);
    addToast('Linkup Created! 🎉', `Your event "${newLinkup.title}" is live for travelers to join.`);
  };

  const sendMessage = (channelId: string, text: string) => {
    if (!text.trim()) return;

    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      channelId,
      sender: currentUser,
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };

    setMessages(prev => ({
      ...prev,
      [channelId]: [...(prev[channelId] || []), newMsg]
    }));

    // Simulate smart social automated reply if talking in DM or property chat
    if (channelId.startsWith('dm-')) {
      setTimeout(() => {
        const replyMsg: ChatMessage = {
          id: `reply-${Date.now()}`,
          channelId,
          sender: MOCK_TRAVELERS[0],
          content: 'Sounds amazing! Looking forward to hanging out in Barcelona! 🎉',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOwn: false
        };
        setMessages(prev => ({
          ...prev,
          [channelId]: [...(prev[channelId] || []), replyMsg]
        }));
      }, 1500);
    }
  };

  const openDirectMessage = (traveler: TravelerProfile) => {
    const dmChannelId = `dm-${traveler.id}`;
    // Check if channel already in list
    const exists = chatChannels.some(c => c.id === dmChannelId);
    if (!exists) {
      const newChannel = {
        id: dmChannelId,
        type: 'dm',
        name: `${traveler.name} ${traveler.flag}`,
        hostelName: traveler.stayDates ? 'Staying at same hostel' : 'Traveler on RoamTribe',
        subtitle: `Online • ${traveler.nationality}`,
        badge: 'Direct Message',
        unreadCount: 0,
        avatar: traveler.avatar,
        travelerId: traveler.id
      };
      setChatChannels(prev => [newChannel, ...prev]);
    }
    setActiveChannelId(dmChannelId);
    setActiveTab('chats');
    setWhosGoingModalHostel(null);
  };

  const createBooking = (hostel: HostelProperty, room: RoomBedOption, nights: number) => {
    const total = room.pricePerNight * nights;
    const deposit = Math.round((total * (room.depositPercentage / 100)) * 100) / 100;
    const payOnArrival = Math.round((total - deposit) * 100) / 100;

    const ref = `RT-${hostel.city.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: BookingReservation = {
      id: `res-${Date.now()}`,
      hostel,
      room,
      checkIn: filters.checkInDate,
      checkOut: filters.checkOutDate,
      nightsCount: nights,
      guestsCount: filters.guests,
      totalPrice: total,
      depositPaid: deposit,
      payOnArrival: payOnArrival,
      bookedAt: new Date().toISOString().split('T')[0],
      status: 'Confirmed',
      bookingReference: ref,
    };

    setBookings(prev => [newBooking, ...prev]);
    setBookingModalRoom(null);
    setSelectedHostel(null);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback if canvas not available
    }

    addToast(
      'Bed Confirmed! 🎒',
      `Booking ${ref} confirmed at ${hostel.name}. Property chat unlocked!`,
      'success'
    );

    setActiveTab('trips');
  };

  return (
    <AppContext.Provider
      value={{
        hostels,
        selectedHostel,
        setSelectedHostel,
        activeTab,
        setActiveTab,
        filters,
        setFilters,
        resetFilters,
        currentUser,
        updateCurrentUser,
        travelers,
        linkups,
        toggleRsvp,
        createLinkup,
        chatChannels,
        activeChannelId,
        setActiveChannelId,
        messages,
        sendMessage,
        openDirectMessage,
        bookings,
        createBooking,
        whosGoingModalHostel,
        setWhosGoingModalHostel,
        bookingModalRoom,
        setBookingModalRoom,
        viewMode,
        setViewMode,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
