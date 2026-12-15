import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  Users, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  Smile, 
  ChevronLeft,
  Building2,
  Globe,
  MessageCircle
} from 'lucide-react';

export const ChatHubView: React.FC = () => {
  const { 
    chatChannels, 
    activeChannelId, 
    setActiveChannelId, 
    messages, 
    sendMessage, 
    currentUser 
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChannel = chatChannels.find(c => c.id === activeChannelId) || chatChannels[0];
  const channelMessages = messages[activeChannel?.id || ''] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [channelMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChannel) return;
    sendMessage(activeChannel.id, inputText);
    setInputText('');
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden h-[75vh] min-h-[550px] flex">
      
      {/* Channels Sidebar */}
      <div className={`w-full sm:w-80 md:w-96 border-r border-slate-200/90 flex flex-col bg-slate-50/70 shrink-0 ${
        mobileShowChat ? 'hidden sm:flex' : 'flex'
      }`}>
        
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-brand-500" />
              <h3 className="font-extrabold text-slate-900 text-base">Traveler Chats</h3>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 border border-brand-200/60">
              Live Network
            </span>
          </div>
          <p className="text-[11px] text-slate-600 mt-1">
            Real-time chat with guests staying at your hostel and city
          </p>
        </div>

        {/* Channel Categories Filter Tabs */}
        <div className="overflow-y-auto flex-1 divide-y divide-slate-100 p-2 space-y-1">
          {chatChannels.map(channel => {
            const isSelected = channel.id === activeChannel?.id;

            return (
              <div
                key={channel.id}
                onClick={() => {
                  setActiveChannelId(channel.id);
                  setMobileShowChat(true);
                }}
                className={`flex items-start gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-white shadow-sm border border-brand-300 ring-1 ring-brand-100' 
                    : 'hover:bg-white/80 border border-transparent'
                }`}
              >
                <div className="relative shrink-0">
                  <img 
                    src={channel.avatar} 
                    alt={channel.name} 
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white shadow-xs" 
                  />
                  {channel.type === 'hostel' && (
                    <span className="absolute -bottom-1 -right-1 bg-brand-500 text-white p-1 rounded-full text-[9px]">
                      <Building2 className="w-2.5 h-2.5" />
                    </span>
                  )}
                  {channel.type === 'city' && (
                    <span className="absolute -bottom-1 -right-1 bg-social-blue text-white p-1 rounded-full text-[9px]">
                      <Globe className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {channel.name}
                    </h4>
                    {channel.unreadCount && channel.unreadCount > 0 ? (
                      <span className="bg-brand-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                        {channel.unreadCount}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-[11px] text-slate-600 font-medium truncate mt-0.5">
                    {channel.subtitle}
                  </p>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700">
                      {channel.badge}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Main Chat Conversation View */}
      <div className={`flex-1 flex flex-col bg-white ${
        !mobileShowChat ? 'hidden sm:flex' : 'flex'
      }`}>
        
        {/* Chat Header */}
        <div className="p-3 sm:p-4 border-b border-slate-200 flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-3 min-w-0">
            <button 
              onClick={() => setMobileShowChat(false)}
              className="sm:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img 
              src={activeChannel?.avatar} 
              alt={activeChannel?.name} 
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100 shrink-0" 
            />

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 truncate">
                {activeChannel?.name}
              </h3>
              <p className="text-xs text-slate-600 truncate">
                {activeChannel?.subtitle}
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full font-semibold border border-emerald-200/60 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Active Now
            </span>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
          {channelMessages.map((msg) => {
            const isMe = msg.isOwn || msg.sender.id === currentUser.id;

            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] sm:max-w-[75%] ${
                  isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {!isMe && (
                  <div className="relative shrink-0">
                    <img 
                      src={msg.sender.avatar} 
                      alt={msg.sender.name} 
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
                    />
                    <span className="absolute -bottom-1 -right-1 text-[10px]">
                      {msg.sender.flag}
                    </span>
                  </div>
                )}

                <div>
                  {!isMe && (
                    <div className="flex items-center gap-1.5 mb-1 pl-1">
                      <span className="text-xs font-bold text-slate-800">
                        {msg.sender.name}
                      </span>
                      {msg.sender.isHostelStaff && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                          Hostel Staff
                        </span>
                      )}
                      <span className="text-[10px] text-slate-600">
                        {msg.timestamp}
                      </span>
                    </div>
                  )}

                  <div 
                    className={`rounded-2xl p-3 sm:p-3.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                      isMe 
                        ? 'bg-brand-500 text-white rounded-tr-xs' 
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {isMe && (
                    <div className="text-[10px] text-slate-600 text-right mt-1 pr-1">
                      {msg.timestamp} • Delivered
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-slate-200 bg-white flex items-center gap-2">
          <input 
            type="text" 
            placeholder={`Message ${activeChannel?.name || 'chat'}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-100 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm px-4 py-3 rounded-xl border border-transparent focus:border-brand-500 focus:bg-white focus:outline-none transition-all"
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className="bg-brand-500 hover:bg-brand-600 disabled:opacity-40 text-white p-3 rounded-xl shadow-md shadow-brand-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
