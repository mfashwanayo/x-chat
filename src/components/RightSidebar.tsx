import React from "react";
import { Search, Check, TrendingUp } from "lucide-react";
import { INITIAL_TRENDS } from "../mockData";

interface RightSidebarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onTrendClick: (term: string) => void;
  followSuggestions: Array<{
    id: string;
    name: string;
    username: string;
    avatar: string;
    isVerified: boolean;
    following: boolean;
  }>;
  onFollowToggle: (id: string) => void;
  isPremiumUser: boolean;
  onTogglePremium: () => void;
}

export default function RightSidebar({
  searchQuery,
  setSearchQuery,
  onTrendClick,
  followSuggestions,
  onFollowToggle,
  isPremiumUser,
  onTogglePremium
}: RightSidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col gap-4 w-[350px] p-4 h-screen sticky top-0 overflow-y-auto select-none bg-black text-white border-l border-zinc-800">
      
      {/* Search Bar */}
      <div className="sticky top-0 bg-black pt-1 pb-3 z-10">
        <div className="relative group">
          <Search className="absolute left-4 top-3.5 h-4.5 w-4.5 text-zinc-500 group-focus-within:text-sky-500 transition-colors" />
          <input
            type="text"
            placeholder="Search X"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#202327] hover:bg-zinc-800 focus:bg-black focus:outline-none focus:ring-1 focus:ring-sky-500 rounded-full py-2.5 pl-12 pr-4 text-sm text-white placeholder-zinc-500 transition duration-150"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3 h-5 w-5 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center text-xs font-bold text-white transition cursor-pointer"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Subscribe to Premium Option */}
      <div className="bg-[#15181c] border border-zinc-900 rounded-2xl p-4 flex flex-col gap-2.5 shadow-sm">
        <h2 className="text-xl font-bold text-[#eff3f4]">Subscribe to Premium</h2>
        <p className="text-zinc-400 text-[14px] leading-snug">
          Subscribe to unlock premium capabilities, custom profile badges, and unlimited sarcastic Grok AI access.
        </p>
        <button
          onClick={onTogglePremium}
          className={`w-fit py-2 px-5 font-bold rounded-full transition duration-150 text-[14px] cursor-pointer cursor-pointer ${
            isPremiumUser 
              ? "bg-zinc-800 hover:bg-red-950 hover:text-red-300 text-gold-400 border border-zinc-700" 
              : "bg-[#1d9bf0] hover:bg-sky-600 text-white"
          }`}
        >
          {isPremiumUser ? (
            <span className="flex items-center gap-1.5 text-amber-400">
              <Check className="h-4 w-4" /> Premium Activated
            </span>
          ) : (
            "Subscribe"
          )}
        </button>
      </div>

      {/* What's Happening (Trends) */}
      <div className="bg-[#15181c] border border-zinc-900 rounded-2xl flex flex-col overflow-hidden">
        <h2 className="text-xl font-bold text-[#eff3f4] px-4 pt-4 pb-2">What&apos;s happening</h2>
        
        <div className="flex flex-col">
          {INITIAL_TRENDS.map((trend) => (
            <div
              key={trend.id}
              onClick={() => onTrendClick(trend.term)}
              className="px-4 py-3 hover:bg-zinc-900 cursor-pointer transition duration-150 flex flex-col gap-0.5 border-t border-zinc-900/60"
            >
              <div className="flex items-center justify-between text-zinc-500 text-[13px]">
                <span>{trend.category}</span>
                <span className="text-zinc-600 font-bold hover:text-white">•••</span>
              </div>
              <div className="font-bold text-[#eff3f4] text-[15px] hover:underline flex items-center gap-1">
                {trend.term.startsWith('#') && <TrendingUp className="h-3.5 w-3.5 text-sky-500" />}
                {trend.term}
              </div>
              <span className="text-zinc-500 text-[13px]">{trend.postsCount} posts</span>
            </div>
          ))}
        </div>
        
        <div 
          onClick={() => onTrendClick("")}
          className="px-4 py-3.5 hover:bg-zinc-900 cursor-pointer transition duration-150 border-t border-zinc-900 text-[#1d9bf0] text-[14.5px] hover:underline"
        >
          Show more
        </div>
      </div>

      {/* Who to follow suggestions */}
      <div className="bg-[#15181c] border border-zinc-900 rounded-2xl flex flex-col overflow-hidden mb-6">
        <h2 className="text-xl font-bold text-[#eff3f4] px-4 pt-4 pb-2">Who to follow</h2>
        
        <div className="flex flex-col">
          {followSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="px-4 py-3.5 hover:bg-zinc-900 transition duration-150 flex items-center justify-between gap-2 border-t border-zinc-900/60 text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={suggestion.avatar}
                  alt={suggestion.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full object-cover border border-zinc-800 shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <div className="font-bold text-sm text-[#eff3f4] hover:underline truncate flex items-center gap-1 leading-normal">
                    <span className="truncate">{suggestion.name}</span>
                    {suggestion.isVerified && (
                      <span className="text-sky-400 shrink-0">
                        <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4 w-4">
                          <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                        </svg>
                      </span>
                    )}
                  </div>
                  <span className="text-zinc-500 text-xs truncate leading-none">@{suggestion.username}</span>
                </div>
              </div>
              <button
                onClick={() => onFollowToggle(suggestion.id)}
                className={`py-1.5 px-3.5 rounded-full font-bold text-xs cursor-pointer transition duration-150 shrink-0 ${
                  suggestion.following
                    ? "bg-transparent hover:bg-zinc-900 border border-zinc-700 text-white"
                    : "bg-white hover:bg-zinc-200 text-black"
                }`}
              >
                {suggestion.following ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer credits */}
      <footer className="px-4 text-zinc-500 text-[12px] flex flex-wrap gap-x-3 gap-y-1 mb-10 leading-normal">
        <span className="hover:underline cursor-pointer">Terms of Service</span>
        <span className="hover:underline cursor-pointer">Privacy Policy</span>
        <span className="hover:underline cursor-pointer">Cookie Policy</span>
        <span className="hover:underline cursor-pointer">Accessibility</span>
        <span className="hover:underline cursor-pointer">Ads info</span>
        <span className="hover:underline cursor-pointer">More •••</span>
        <span>© 2026 X Corp. Styled Clone</span>
      </footer>
    </aside>
  );
}
