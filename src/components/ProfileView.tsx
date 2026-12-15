import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Globe, 
  MapPin, 
  Sparkles, 
  Edit3, 
  ShieldCheck, 
  Award, 
  Heart,
  Check,
  Camera
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { currentUser, updateCurrentUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const [nationality, setNationality] = useState(currentUser.nationality);
  const [visitedCount, setVisitedCount] = useState(currentUser.visitedCountriesCount);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      name,
      bio,
      nationality,
      visitedCountriesCount: visitedCount
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Profile Card Header */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
        
        {/* Cover gradient */}
        <div className="h-36 sm:h-44 bg-gradient-to-r from-brand-600 via-amber-500 to-indigo-600 relative">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 hover:bg-white cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Passport'}</span>
          </button>
        </div>

        {/* Profile Info Row */}
        <div className="px-6 pb-6 pt-0 relative">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between -mt-16 sm:-mt-20 gap-4 mb-4">
            <div className="relative">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover ring-4 ring-white shadow-xl"
              />
              <span className="absolute bottom-1 right-1 text-2xl bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                {currentUser.flag}
              </span>
            </div>

            <div className="flex gap-2">
              <div className="bg-brand-50 border border-brand-200/60 text-brand-800 px-4 py-2 rounded-2xl text-center">
                <div className="text-xl font-extrabold text-brand-600">
                  {currentUser.visitedCountriesCount}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
                  Countries Visited
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200/60 text-emerald-800 px-4 py-2 rounded-2xl text-center">
                <div className="text-xl font-extrabold text-emerald-600">
                  100%
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Verified Traveler
                </div>
              </div>
            </div>
          </div>

          {!isEditing ? (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-extrabold text-slate-900">{currentUser.name}</h2>
                  <span className="text-sm text-slate-500 font-medium">({currentUser.age} yo)</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {currentUser.nationality}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-500" />
                  Currently Roaming: <strong>{currentUser.currentCity}</strong>
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                "{currentUser.bio}"
              </p>

              {/* Languages */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Languages Spoken
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentUser.languages.map(lang => (
                    <span key={lang} className="text-xs font-semibold bg-white text-slate-700 px-3 py-1 rounded-xl border border-slate-200">
                      🗣️ {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Travel Style Badges */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Traveler Tribe & Style
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentUser.travelStyle.map(style => (
                    <span key={style} className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1 rounded-xl border border-amber-200/60">
                      ✨ {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Name</label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nationality</label>
                  <input 
                    type="text" 
                    value={nationality} 
                    onChange={e => setNationality(e.target.value)} 
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Visited Countries</label>
                <input 
                  type="number" 
                  value={visitedCount} 
                  onChange={e => setVisitedCount(Number(e.target.value))} 
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Bio</label>
                <textarea 
                  rows={3} 
                  value={bio} 
                  onChange={e => setBio(e.target.value)} 
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-brand-500 text-white hover:bg-brand-600 shadow-md"
                >
                  Save Passport
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};
