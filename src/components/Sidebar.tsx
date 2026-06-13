import React from "react";
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  Bookmark, 
  Sparkles, 
  User, 
  Plus,
  Flame
} from "lucide-react";
import { ActiveTab, UserProfile } from "../types";

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadDMs: number;
  onOpenCompose: () => void;
  profile: UserProfile;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  unreadDMs,
  onOpenCompose,
  profile
}: SidebarProps) {
  const menuItems: Array<{
    id: ActiveTab;
    label: string;
    icon: any;
    badge?: number;
    highlight?: boolean;
  }> = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: Search },
    { id: "notifications", label: "Notifications", icon: Bell, badge: 2 },
    { id: "messages", label: "Messages", icon: Mail, badge: unreadDMs > 0 ? unreadDMs : undefined },
    { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
    { id: "grok", label: "Grok AI", icon: Sparkles, highlight: true },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <>
      {/* Desktop / Tablet Sidebar */}
      <aside className="hidden sm:flex flex-col justify-between items-end xl:items-start h-screen sticky top-0 px-2 xl:px-6 py-4 border-r border-zinc-800 w-[70px] xl:w-[260px] select-none text-zinc-100 bg-black">
        <div className="flex flex-col gap-1 w-full items-center xl:items-start">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab("home")}
            className="p-3 hover:bg-zinc-900 rounded-full cursor-pointer transition duration-200 self-center xl:self-start mb-2"
          >
            {/* Elegant X Logo representation */}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
            </svg>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1.5 w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-4 p-3 rounded-full hover:bg-zinc-950 hover:bg-opacity-80 cursor-pointer transition duration-200 w-fit xl:w-full text-left relative ${
                    isActive ? "font-bold text-white scale-[1.02]" : "text-zinc-200"
                  }`}
                >
                  <div className="relative flex items-center justify-center">
                    <Icon className={`h-6.5 w-6.5 transition-colors duration-150 ${
                      isActive 
                        ? item.highlight 
                          ? "text-amber-400 stroke-[2.2px]" 
                          : "text-white stroke-[2.2px]" 
                        : "text-zinc-300 stroke-[1.8px]"
                    }`} />
                    {item.badge !== undefined && (
                      <span className="absolute -top-1.5 -right-1.5 bg-sky-500 text-white text-[10px] font-bold h-4.5 w-4.5 rounded-full flex items-center justify-center border-2 border-black animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="hidden xl:inline text-lg leading-none pt-0.5">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Large Post Button */}
          <button 
            onClick={onOpenCompose}
            className="mt-4 xl:w-full bg-[#1d9bf0] hover:bg-sky-600 text-white font-bold p-3 xl:py-3.5 xl:px-8 rounded-full shadow-md cursor-pointer transition duration-150 flex items-center justify-center gap-2 group transform active:scale-95"
          >
            <Plus className="h-6 w-6 xl:hidden" />
            <span className="hidden xl:inline text-[16px]">Post</span>
          </button>
        </div>

        {/* User Account Snippet */}
        <div 
          onClick={() => setActiveTab("profile")}
          className="flex items-center justify-center xl:justify-between p-3.5 w-[52px] xl:w-full rounded-full hover:bg-zinc-900 cursor-pointer transition duration-200 xl:mt-auto mb-2 text-left"
        >
          <div className="flex items-center gap-3">
            <img 
              src={profile.avatar} 
              alt={profile.name} 
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-full object-cover border border-zinc-800"
            />
            <div className="hidden xl:flex flex-col text-sm truncate max-w-[120px]">
              <span className="font-semibold text-white leading-tight truncate">{profile.name}</span>
              <span className="text-zinc-500 text-[13px] leading-tight truncate">@{profile.username}</span>
            </div>
          </div>
          {/* Mock More Actions Toggle icon */}
          <span className="hidden xl:inline text-zinc-500 font-bold ml-2">•••</span>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-[60px] bg-black border-t border-zinc-800 z-50 flex justify-around items-center px-2 select-none">
        {menuItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="p-3 relative flex items-center justify-center text-zinc-300"
            >
              <Icon className={`h-6.5 w-6.5 ${isActive ? "text-white stroke-[2.2px]" : "text-zinc-400"}`} />
              {item.badge !== undefined && (
                <span className="absolute top-1.5 right-1.5 bg-sky-500 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-black">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
        {/* Sparkles / Grok button on mobile */}
        <button
          onClick={() => setActiveTab("grok")}
          className="p-3 relative flex items-center justify-center text-zinc-300"
        >
          <Sparkles className={`h-6.5 w-6.5 ${activeTab === "grok" ? "text-amber-400 stroke-[2.2px]" : "text-zinc-400"}`} />
        </button>
        {/* Profile button on mobile */}
        <button
          onClick={() => setActiveTab("profile")}
          className="p-3 relative flex items-center justify-center text-zinc-300"
        >
          <User className={`h-6.5 w-6.5 ${activeTab === "profile" ? "text-white stroke-[2.2px]" : "text-zinc-400"}`} />
        </button>
      </nav>

      {/* Mobile Sticky Floating Post Button */}
      <button 
        onClick={onOpenCompose}
        className="sm:hidden fixed bottom-20 right-4 h-14 w-14 bg-[#1d9bf0] hover:bg-sky-600 rounded-full flex items-center justify-center text-white shadow-xl z-40 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        <Plus className="h-7 w-7" />
      </button>
    </>
  );
}
