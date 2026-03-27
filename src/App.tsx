/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ScrollText, 
  Search, 
  ChevronLeft, 
  Share2, 
  X, 
  Flag, 
  Send,
  User as UserIcon,
  Award,
  Globe,
  MessageCircle
} from 'lucide-react';
import { cn } from './lib/utils';
import { Bottle, User, Comment } from './types';
import { MOCK_BOTTLES, MOCK_USERS } from './mockData';

// --- Components ---

const BottleShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 120" className={cn("w-full h-full", className)}>
    {/* Bottle Body */}
    <path 
      d="M30,20 L70,20 C75,20 80,25 80,30 L80,90 C80,105 20,105 20,90 L20,30 C20,25 25,20 30,20 Z" 
      className="bottle-body"
    />
    {/* Bottle Neck/Cork Area */}
    <rect x="40" y="5" width="20" height="15" rx="4" className="bottle-cork" />
    {/* Rolled Scroll Inside */}
    <rect x="35" y="45" width="30" height="40" rx="2" transform="rotate(-15 50 65)" className="bottle-scroll" />
    <line x1="40" y1="55" x2="60" y2="50" stroke="#E2E8F0" strokeWidth="1" transform="rotate(-15 50 65)" />
    <line x1="40" y1="65" x2="60" y2="60" stroke="#E2E8F0" strokeWidth="1" transform="rotate(-15 50 65)" />
  </svg>
);

const UserProfileModal = ({ user, onClose }: { user: User; onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-sm glass-card rounded-3xl p-6 shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <img 
              src={user.avatar} 
              alt={user.nickname}
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg blur-[2px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 bg-tide-yellow p-1.5 rounded-full border-2 border-white">
              <UserIcon size={16} className="text-white" />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">{user.nickname}</h2>
            <p className="text-sm text-slate-500 flex items-center justify-center gap-1 mt-1">
              <Globe size={14} /> {user.country}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full py-4 border-y border-slate-200/50">
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Bottles</p>
              <p className="text-lg font-bold text-tide-orange">{user.bottleCount}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Medals</p>
              <p className="text-lg font-bold text-tide-orange">{user.medals.length}</p>
            </div>
          </div>

          <div className="w-full text-left">
            <p className="text-xs font-semibold text-slate-400 mb-2 uppercase flex items-center gap-1">
              <Award size={14} /> Achievements
            </p>
            <div className="flex flex-wrap gap-2">
              {user.medals.map((medal, i) => (
                <span key={i} className="px-3 py-1 bg-tide-yellow/20 text-tide-orange text-xs font-medium rounded-full">
                  {medal}
                </span>
              ))}
            </div>
          </div>

          <button className="w-full py-3 bg-tide-orange text-white font-bold rounded-2xl shadow-lg shadow-tide-orange/30 active:scale-95 transition-transform">
            Send a Greeting
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BottleDetailModal = ({ 
  bottle, 
  onClose, 
  onShowProfile 
}: { 
  bottle: Bottle; 
  onClose: () => void;
  onShowProfile: (userId: string) => void;
}) => {
  const [comment, setComment] = useState('');
  const sender = MOCK_USERS.find(u => u.id === bottle.senderId);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-md glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-200/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onShowProfile(bottle.senderId)}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm hover:scale-105 transition-transform"
            >
              <img 
                src={sender?.avatar} 
                className="w-full h-full object-cover blur-[1px]" 
                alt="avatar"
                referrerPolicy="no-referrer"
              />
            </button>
            <div>
              <p className="text-sm font-bold text-slate-800">Anonymous Letter</p>
              <p className="text-xs text-slate-400">From {sender?.country.split(' ')[1] || 'Unknown'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Report">
              <Flag size={18} />
            </button>
            <button onClick={onClose} className="p-2 text-slate-400 hover:bg-black/5 rounded-full">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-white/30">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 italic text-slate-700 leading-relaxed mb-6">
            "{bottle.content}"
          </div>

          <div className="space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <MessageCircle size={14} /> Comments
            </p>
            {bottle.comments.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm italic">
                No comments yet. Be the first to reply!
              </div>
            ) : (
              <div className="space-y-3">
                {bottle.comments.map(c => (
                  <div key={c.id} className="bg-white/50 p-3 rounded-xl text-sm border border-white/50">
                    <p className="text-slate-700">{c.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-200/50">
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Write a comment..."
              className="flex-1 bg-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-tide-orange/30"
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <button 
              className={cn(
                "p-2.5 rounded-xl transition-all",
                comment.trim() ? "bg-tide-orange text-white shadow-md" : "bg-slate-200 text-slate-400"
              )}
              disabled={!comment.trim()}
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-3">
            Your identity remains anonymous until the sender replies to you.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const LogView = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-50 bg-slate-50 flex flex-col"
    >
      <div className="p-4 border-b bg-white flex items-center justify-between">
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Log & Chats</h1>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">Active Chats</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100">
            <div className="p-4 flex items-center gap-4 opacity-50">
              <div className="w-12 h-12 rounded-full bg-slate-200 animate-pulse" />
              <div className="flex-1">
                <div className="h-4 w-24 bg-slate-200 rounded animate-pulse mb-2" />
                <div className="h-3 w-48 bg-slate-100 rounded animate-pulse" />
              </div>
            </div>
            <p className="p-8 text-center text-slate-400 text-sm italic">
              Mutual replies reveal identities and start chats.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">My Bottles</h2>
          <div className="space-y-3">
            {MOCK_BOTTLES.filter(b => b.senderId === 'user1').map(b => (
              <div key={b.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <p className="text-sm text-slate-700 line-clamp-2 italic">"{b.content}"</p>
                <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
                  <span>{new Date(b.timestamp).toLocaleDateString()}</span>
                  <span className="bg-tide-orange/10 text-tide-orange px-2 py-0.5 rounded-full">
                    {b.comments.length} Comments
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [selectedBottle, setSelectedBottle] = useState<Bottle | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showLog, setShowLog] = useState(false);
  const [showThrow, setShowThrow] = useState(false);
  const [newBottleContent, setNewBottleContent] = useState('');
  
  // State for the current batch of bottles
  const [currentBatch, setCurrentBatch] = useState<Bottle[]>(() => {
    return [...MOCK_BOTTLES].sort(() => Math.random() - 0.5).slice(0, 4);
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleShowProfile = (userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) setSelectedUser(user);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const shuffled = [...MOCK_BOTTLES].sort(() => Math.random() - 0.5);
      setCurrentBatch(shuffled.slice(0, 4));
      setIsRefreshing(false);
    }, 600);
  };

  // Generate random positions for drifting cards
  const cardPositions = useMemo(() => {
    return currentBatch.map((_, i) => ({
      top: `${20 + (i * 18) + (Math.random() * 5)}%`,
      left: i % 2 === 0 ? `${5 + (Math.random() * 10)}%` : `${45 + (Math.random() * 10)}%`,
      rotation: `${(Math.random() * 10) - 5}deg`,
      duration: `${5 + Math.random() * 3}s`,
      delay: `${Math.random() * 2}s`,
    }));
  }, [currentBatch]);

  return (
    <div className="relative h-screen w-full max-w-md mx-auto overflow-hidden sea-gradient shadow-2xl">
      <div className="wave-bg opacity-30" />
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-6 z-20 flex items-center justify-between">
        <button className="p-2 text-white/80 hover:text-white transition-colors">
          <ChevronLeft size={28} />
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-black text-white tracking-tight">Tide Letter</h1>
          <p className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] mt-0.5">
            Embark on an unknown journey
          </p>
        </div>
        <button className="p-2 text-white/80 hover:text-white transition-colors">
          <Share2 size={24} />
        </button>
      </header>

      {/* Rules Button */}
      <button className="absolute top-24 right-6 z-20 px-4 py-1.5 bg-black/20 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/20 hover:bg-black/30 transition-colors">
        Rules
      </button>

      {/* Sea Content - Drifting Cards */}
      <main className="relative h-full w-full overflow-y-auto scrollbar-hide snap-container">
        <AnimatePresence mode="wait">
          {!isRefreshing && (
            <motion.div 
              key={currentBatch.map(b => b.id).join(',')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative w-full"
            >
              {/* Divide the sea into two snap sections */}
              {[0, 1].map((sectionIndex) => (
                <div key={sectionIndex} className="relative snap-section w-full overflow-hidden">
                  {currentBatch.map((bottle, idx) => {
                    // Organic scattering logic within each section
                    const top = `${15 + (idx * 18) + (Math.random() * 5)}%`;
                    const left = (idx + sectionIndex) % 2 === 0 
                      ? `${10 + (Math.random() * 15)}%` 
                      : `${50 + (Math.random() * 15)}%`;
                    const rotation = `${(Math.random() * 15) - 7.5}deg`;
                    const duration = `${6 + Math.random() * 4}s`;
                    const delay = `${Math.random() * -5}s`;

                    return (
                      <motion.div
                        key={`${bottle.id}-${sectionIndex}-${idx}`}
                        className="absolute w-[120px] drifting cursor-pointer group"
                        style={{ 
                          top, 
                          left,
                          '--base-rotation': rotation,
                          '--drift-duration': duration,
                          '--drift-delay': delay,
                          zIndex: Math.floor(Math.random() * 10)
                        } as any}
                        onClick={() => setSelectedBottle(bottle)}
                        whileHover={{ scale: 1.05, zIndex: 30 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="relative">
                          {/* Message Bubble above the bottle */}
                          <div className="message-bubble rounded-2xl p-3 mb-2 max-w-[160px] animate-pulse-subtle">
                            <p className="text-[11px] text-slate-700 font-medium italic line-clamp-3 leading-relaxed">
                              "{bottle.content}"
                            </p>
                          </div>

                          <div className="relative bottle-container w-[80px] mx-auto">
                            {/* The Bottle Visual */}
                            <BottleShape />
                            
                            {/* Floating Avatar next to the bottle */}
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShowProfile(bottle.senderId);
                              }}
                              className="absolute -top-1 -right-1 w-7 h-7 rounded-full border-2 border-white shadow-lg overflow-hidden hover:ring-2 hover:ring-tide-orange transition-all z-10 bg-white"
                            >
                              <img 
                                src={MOCK_USERS.find(u => u.id === bottle.senderId)?.avatar} 
                                className="w-full h-full object-cover blur-[1px]" 
                                alt="avatar"
                                referrerPolicy="no-referrer"
                              />
                            </button>

                            {/* Comment Count Badge */}
                            {bottle.comments.length > 0 && (
                              <div className="absolute -bottom-1 right-1 bg-tide-orange text-white px-1.5 py-0.5 rounded-full shadow-sm flex items-center gap-0.5 border border-white">
                                <MessageCircle size={8} />
                                <span className="text-[8px] font-bold">{bottle.comments.length}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ))}

              {/* Decorative bubbles/waves scattered in the scroll */}
              {[...Array(15)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute bg-white/10 rounded-full blur-2xl animate-pulse"
                  style={{
                    width: `${Math.random() * 100 + 50}px`,
                    height: `${Math.random() * 100 + 50}px`,
                    top: `${Math.random() * 200}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    zIndex: 0
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Refresh Indicator */}
        <AnimatePresence>
          {isRefreshing && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              className="absolute inset-0 flex items-center justify-center z-30"
            >
              <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-tide-blue-dark to-transparent pt-12 z-20 flex items-center justify-between gap-4">
        <button 
          onClick={handleRefresh}
          className="flex flex-col items-center gap-1 group"
        >
          <div className={cn(
            "relative p-3 bg-tide-blue-light/30 backdrop-blur-md rounded-2xl border border-white/30 transition-all",
            isRefreshing ? "scale-90 opacity-50" : "group-active:scale-95"
          )}>
            <Search size={24} className="text-white" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-tide-blue-dark">
              10
            </span>
          </div>
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Pick Up</span>
        </button>

        <button 
          onClick={() => setShowThrow(true)}
          className="flex-1 bg-tide-yellow p-4 rounded-3xl shadow-xl shadow-tide-yellow/30 flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
        >
          <Plus size={28} className="text-tide-orange" />
          <span className="text-[10px] font-black text-tide-orange uppercase tracking-widest">5/10</span>
        </button>

        <button 
          onClick={() => setShowLog(true)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-3 bg-tide-blue-light/30 backdrop-blur-md rounded-2xl border border-white/30 group-active:scale-95 transition-transform">
            <ScrollText size={24} className="text-white" />
          </div>
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Log</span>
        </button>
      </nav>

      {/* Modals */}
      <AnimatePresence>
        {selectedBottle && (
          <BottleDetailModal 
            bottle={selectedBottle} 
            onClose={() => setSelectedBottle(null)}
            onShowProfile={handleShowProfile}
          />
        )}
        {selectedUser && (
          <UserProfileModal 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)} 
          />
        )}
        {showLog && (
          <LogView onClose={() => setShowLog(false)} />
        )}
        {showThrow && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowThrow(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm glass-card rounded-3xl p-6 shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setShowThrow(false)} className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full">
                <X size={20} />
              </button>
              
              <h2 className="text-xl font-bold text-slate-800 mb-4">Throw a Bottle</h2>
              <textarea 
                placeholder="Write your thoughts here..."
                className="w-full h-40 bg-white/50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-tide-orange/30 resize-none border border-white/50"
                value={newBottleContent}
                onChange={e => setNewBottleContent(e.target.value)}
              />
              <p className="text-[10px] text-slate-400 mt-2 mb-6">
                Your bottle will float across the sea to a random stranger.
              </p>
              <button 
                className={cn(
                  "w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-95",
                  newBottleContent.trim() ? "bg-tide-orange shadow-tide-orange/30" : "bg-slate-300 shadow-none"
                )}
                disabled={!newBottleContent.trim()}
                onClick={() => {
                  // Logic to add bottle
                  setShowThrow(false);
                  setNewBottleContent('');
                }}
              >
                Throw into the Sea
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
