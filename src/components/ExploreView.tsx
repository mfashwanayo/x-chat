import React, { useState } from "react";
import { Search, Flame, Cpu, Globe, Rocket, Landmark } from "lucide-react";
import { INITIAL_TRENDS } from "../mockData";

interface ExploreViewProps {
  onTrendSelect: (term: string) => void;
  searchFilter: string;
  setSearchFilter: (term: string) => void;
}

type ExploreCategory = "trending" | "tech" | "world" | "space" | "sports";

export default function ExploreView({
  onTrendSelect,
  searchFilter,
  setSearchFilter
}: ExploreViewProps) {
  const [activeCategory, setActiveCategory] = useState<ExploreCategory>("trending");

  const categories = [
    { id: "trending", label: "Trending", icon: Flame },
    { id: "tech", label: "Technology", icon: Cpu },
    { id: "world", label: "World Politics", icon: Globe },
    { id: "space", label: "Spaceflight", icon: Rocket },
  ] as const;

  const categoryTrends: Record<ExploreCategory, typeof INITIAL_TRENDS> = {
    trending: INITIAL_TRENDS,
    tech: [
      { id: "tech_1", category: "Technology · Trending", term: "React 19 & Suspense", postsCount: "42.9K" },
      { id: "tech_2", category: "Artificial Intelligence · Trending", term: "Gemini 3.5 Flash", postsCount: "135K" },
      { id: "tech_3", category: "Web Standards · Trending", term: "@tailwindcss/vite", postsCount: "15.4K" },
      { id: "tech_4", category: "Development · Trending", term: "TypeScript 5.8", postsCount: "82.1K" },
    ],
    world: [
      { id: "world_1", category: "Global Economy · Trending", term: "Green Energy Grid", postsCount: "250K" },
      { id: "world_2", category: "Ecology · Trending", term: "#CarbonZero2030", postsCount: "88.5K" },
      { id: "world_3", category: "Digital Currency · Trending", term: "Decentralized Finance", postsCount: "112K" },
    ],
    space: [
      { id: "space_1", category: "Astronomy · Trending", term: "#ArtemisIII", postsCount: "94.6K" },
      { id: "space_2", category: "SpaceX · Trending", term: "Catch Booster catch", postsCount: "310K" },
      { id: "space_3", category: "Exoplanets · Trending", term: "James Webb Discovery", postsCount: "140K" },
    ],
    sports: [
      { id: "sports_1", category: "Racing · Trending", term: "#MonacoGP", postsCount: "405K" },
    ]
  };

  const getTrendsList = () => {
    return categoryTrends[activeCategory] || INITIAL_TRENDS;
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full select-none">
      {/* Top Search Sticky Header */}
      <header className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-zinc-850 z-30 p-4 pb-2">
        <div className="relative group">
          <Search className="absolute left-4 top-3 h-5 w-5 text-zinc-500 group-focus-within:text-sky-500 transition-colors" />
          <input
            type="text"
            placeholder="Search Twitter / X news..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full bg-[#202327] hover:bg-zinc-800 focus:bg-black focus:outline-none focus:ring-1 focus:ring-sky-500 rounded-full py-2 pl-12 pr-4 text-sm text-white placeholder-zinc-500 transition duration-150"
          />
          {searchFilter && (
            <button
              onClick={() => setSearchFilter("")}
              className="absolute right-4 top-2 h-6 w-6 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center text-sm font-bold text-white transition cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* Category Toggles */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as ExploreCategory)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs whitespace-nowrap cursor-pointer transition ${
                  isActive 
                    ? "bg-white text-black font-bold shadow-md" 
                    : "bg-[#15181c] border border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Featured Banner Card */}
      <div className="p-4">
        <div 
          onClick={() => onTrendSelect("Gemini 3.5")}
          className="relative h-[220px] rounded-2xl overflow-hidden cursor-pointer group bg-gradient-to-r from-indigo-950 via-purple-950 to-pink-950 border border-zinc-850 shadow-lg flex flex-col justify-end p-5 text-left"
        >
          <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition duration-200" />
          <div className="z-10 flex flex-col gap-1 max-w-[500px]">
            <span className="text-zinc-300 text-xs font-bold uppercase tracking-wider">Artificial Intelligence · Live</span>
            <h2 className="text-2xl font-black text-white hover:underline leading-tight tracking-tight">
              Gemini 3.5 Models Now Live on X Chat Applet
            </h2>
            <p className="text-zinc-400 text-xs leading-normal">
              Talk directly with witty Grok, simulated Elon, and other tech figures. Built natively on server-side model proxies.
            </p>
          </div>
        </div>
      </div>

      {/* Explore Feed Stream */}
      <div className="px-4 pb-24">
        <h3 className="text-lg font-bold text-white mb-3 tracking-tight">Trending Items for you</h3>
        <div className="bg-[#15181c] border border-zinc-900 rounded-2xl overflow-hidden divide-y divide-zinc-900">
          {getTrendsList().map((trend, idx) => (
            <div
              key={trend.id}
              onClick={() => onTrendSelect(trend.term)}
              className="p-4 hover:bg-zinc-900 cursor-pointer transition flex items-center justify-between gap-4 text-left"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-zinc-500 text-xs font-medium">{trend.category}</span>
                <span className="font-extrabold text-[#eff3f4] text-[15.5px] hover:underline flex items-center gap-1.5">
                  <span className="text-zinc-500 font-normal">#{idx + 1}</span> 
                  {trend.term}
                </span>
                <span className="text-zinc-500 text-xs">{trend.postsCount} posts</span>
              </div>
              <span className="text-zinc-500 font-bold hover:text-white cursor-pointer px-2">•••</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
