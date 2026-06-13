import React, { useState, useRef } from "react";
import { 
  MessageCircle, 
  Repeat, 
  Heart, 
  Bookmark, 
  Share, 
  Image as ImageIcon, 
  Smile, 
  Calendar, 
  MapPin, 
  Check, 
  Trash2 
} from "lucide-react";
import { Post, UserProfile } from "../types";

interface FeedViewProps {
  posts: Post[];
  profile: UserProfile;
  isPremiumUser: boolean;
  onPostCreated: (content: string, image?: string) => void;
  onLikeToggle: (id: string) => void;
  onRepostToggle: (id: string) => void;
  onBookmarkToggle: (id: string) => void;
  onSelectPost: (id: string) => void;
  activeFeedTab: "foryou" | "following";
  setActiveFeedTab: (tab: "foryou" | "following") => void;
  onDeletePost?: (id: string) => void;
  searchFilter: string;
}

export default function FeedView({
  posts,
  profile,
  isPremiumUser,
  onPostCreated,
  onLikeToggle,
  onRepostToggle,
  onBookmarkToggle,
  onSelectPost,
  activeFeedTab,
  setActiveFeedTab,
  onDeletePost,
  searchFilter
}: FeedViewProps) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const characterLimit = 280;
  const charsRemaining = characterLimit - content.length;
  const isOverLimit = content.length > characterLimit;
  const percentage = Math.min((content.length / characterLimit) * 100, 100);

  const handlePostSubmit = () => {
    if (!content.trim() && !image) return;
    if (isOverLimit) return;
    onPostCreated(content, image || undefined);
    setContent("");
    setImage(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  // Quick helper to insert quick emojis
  const handleEmojiClick = (emoji: string) => {
    if (content.length + emoji.length <= characterLimit + 50) {
      setContent(prev => prev + emoji);
    }
  };

  // Filter posts based on timeline tab (and search term if any)
  const filteredPosts = posts
    .filter(post => !post.parentId) // Only top-level posts on the home feed
    .filter(post => {
      // If we are on 'following' timeline, simulate filtering to specific usernames (e.g., elonmusk, NASA, dogedesigner)
      if (activeFeedTab === "following") {
        return ["elonmusk", "NASA", "dogedesigner", "vitejs", profile.username].includes(post.username);
      }
      return true;
    })
    .filter(post => {
      if (!searchFilter) return true;
      const term = searchFilter.toLowerCase();
      return (
        post.content.toLowerCase().includes(term) ||
        post.name.toLowerCase().includes(term) ||
        post.username.toLowerCase().includes(term)
      );
    });

  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full select-none">
      
      {/* Top Header & Sticky Feed Switcher */}
      <header className="sticky top-0 bg-black/90 backdrop-blur-md border-b border-zinc-800 z-30">
        <div className="px-4 py-3 pb-2 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            Home
            {isPremiumUser && (
              <span className="text-[10px] bg-amber-500 font-bold px-1.5 py-0.5 rounded text-black tracking-normal uppercase">
                Premium
              </span>
            )}
          </h1>
        </div>

        {/* Home Feed Switch Tab */}
        <div className="flex border-t border-zinc-900">
          <button 
            onClick={() => setActiveFeedTab("foryou")}
            className="flex-1 py-3.5 hover:bg-zinc-900 transition relative font-bold text-sm cursor-pointer"
          >
            <span className={`${activeFeedTab === "foryou" ? "text-white" : "text-zinc-500"}`}>
              For you
            </span>
            {activeFeedTab === "foryou" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-14 bg-sky-500 rounded-full" />
            )}
          </button>
          <button 
            onClick={() => setActiveFeedTab("following")}
            className="flex-1 py-3.5 hover:bg-zinc-900 transition relative font-bold text-sm cursor-pointer"
          >
            <span className={`${activeFeedTab === "following" ? "text-white" : "text-zinc-500"}`}>
              Following
            </span>
            {activeFeedTab === "following" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-14 bg-sky-500 rounded-full" />
            )}
          </button>
        </div>
      </header>

      {/* Quick Composer Area */}
      <div className="p-4 border-b border-zinc-850 flex gap-3 items-start bg-black">
        <img 
          src={profile.avatar} 
          alt={profile.name} 
          referrerPolicy="no-referrer"
          className="h-10 w-10 rounded-full bg-zinc-800 object-cover border border-zinc-850 shrink-0"
        />
        <div className="flex-1 flex flex-col gap-2">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What is happening?!"
            rows={2}
            className="w-full bg-transparent text-white text-[19px] placeholder-zinc-500 focus:outline-none resize-none overflow-y-auto leading-relaxed pt-1"
          />

          {/* Attachment Preview */}
          {image && (
            <div className="relative mt-2 rounded-2xl overflow-hidden border border-zinc-800 max-h-[300px]">
              <img src={image} alt="Upload preview" className="w-full h-full object-cover" />
              <button
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 bg-black/75 hover:bg-black p-1.5 rounded-full text-white cursor-pointer transition shadow"
              >
                ×
              </button>
            </div>
          )}

          {/* Composer Tools toolbar */}
          <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-1">
            <div className="flex items-center gap-3.5 text-sky-500">
              <button 
                type="button"
                onClick={triggerImageUpload}
                className="hover:bg-sky-500/10 p-2 rounded-full cursor-pointer transition text-sky-400 group relative"
              >
                <ImageIcon className="h-4.5 w-4.5" />
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  className="hidden" 
                />
              </button>

              <button 
                type="button" 
                onClick={() => handleEmojiClick("🚀")} 
                className="hover:bg-sky-500/10 text-xs font-bold leading-none p-2 rounded-full cursor-pointer transition text-sky-400"
              >
                🚀
              </button>
              <button 
                type="button" 
                onClick={() => handleEmojiClick("🔥")} 
                className="hover:bg-sky-500/10 text-xs font-bold leading-none p-2 rounded-full cursor-pointer transition text-sky-400"
              >
                🔥
              </button>
              <button 
                type="button" 
                onClick={() => handleEmojiClick("💯")} 
                className="hover:bg-sky-500/10 text-xs font-bold leading-none p-2 rounded-full cursor-pointer transition text-sky-400"
              >
                💯
              </button>
              <button 
                type="button" 
                onClick={() => handleEmojiClick("👽")} 
                className="hover:bg-sky-500/10 text-xs font-bold leading-none p-2 rounded-full cursor-pointer transition text-sky-400"
              >
                👽
              </button>
            </div>

            {/* Post button and counter circle */}
            <div className="flex items-center gap-3">
              {content.length > 0 && (
                <div className="relative h-6 w-6 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke={isOverLimit ? "#ef4444" : "#2f3336"}
                      strokeWidth="2"
                      fill="transparent"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke={isOverLimit ? "#ef4444" : charsRemaining <= 20 ? "#eab308" : "#1d9bf0"}
                      strokeWidth="2"
                      fill="transparent"
                      strokeDasharray="56.5"
                      strokeDashoffset={56.5 - (56.5 * percentage) / 100}
                    />
                  </svg>
                  <span className={`absolute text-[9px] font-bold ${
                    isOverLimit ? "text-red-500" : charsRemaining <= 20 ? "text-yellow-500" : "text-zinc-500"
                  }`}>
                    {charsRemaining <= 20 ? charsRemaining : ""}
                  </span>
                </div>
              )}

              <button
                disabled={(!content.trim() && !image) || isOverLimit}
                onClick={handlePostSubmit}
                className="bg-[#1d9bf0] hover:bg-sky-600 disabled:opacity-50 text-white font-bold py-1.5 px-5 rounded-full text-[14.5px] cursor-pointer transition"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Stream */}
      <div className="flex flex-col divide-y divide-zinc-900 pb-24">
        {filteredPosts.length === 0 ? (
          <div className="text-center p-12 flex flex-col items-center gap-2">
            <span className="text-zinc-500 text-lg">No posts to display in this feed</span>
            <span className="text-zinc-600 text-sm">Be the first to share something or try a different search filter!</span>
          </div>
        ) : (
          filteredPosts.map((post) => {
            return (
              <article 
                key={post.id}
                onClick={() => onSelectPost(post.id)}
                className="p-4 hover:bg-zinc-950/40 cursor-pointer transition duration-150 flex gap-3 text-left border-b border-zinc-900"
              >
                {/* Avatar */}
                <img
                  src={post.avatar}
                  alt={post.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full object-cover border border-zinc-850 shrink-0 select-none hover:opacity-90"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Optional direct action or profile open
                  }}
                />

                {/* Content area */}
                <div className="flex-1 flex flex-col">
                  {/* Name header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 flex-wrap min-w-0">
                      <span className="font-bold text-[#eff3f4] text-sm hover:underline truncate">
                        {post.name}
                      </span>
                      {post.isVerified && (
                        <span className={`${post.isPremium ? "text-amber-500" : "text-sky-400"} shrink-0`}>
                          <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4.5 w-4.5">
                            <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                          </svg>
                        </span>
                      )}
                      <span className="text-zinc-500 text-xs truncate">@{post.username}</span>
                      <span className="text-zinc-600 text-xs select-none">·</span>
                      <span className="text-zinc-500 text-xs whitespace-nowrap">{post.timestampDisplay}</span>
                    </div>

                    {/* Trash option for own posts */}
                    {post.username === profile.username && onDeletePost && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeletePost(post.id);
                        }}
                        className="text-zinc-600 hover:text-red-500 p-1.5 rounded-full hover:bg-red-500/10 cursor-pointer transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Body text */}
                  <p className="text-[#eff3f4] text-[15.5px] leading-relaxed whitespace-pre-wrap mt-1 pr-2">
                    {post.content}
                  </p>

                  {/* Attachment image */}
                  {post.image && (
                    <div className="mt-3.5 rounded-2xl overflow-hidden border border-zinc-900 max-h-[380px] w-full">
                      <img 
                        src={post.image} 
                        alt="Post attachment" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}

                  {/* Interactive Status Counts */}
                  <div className="flex items-center justify-between text-zinc-500 text-xs mt-3.5 max-w-[420px] select-none">
                    
                    {/* Reply */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPost(post.id); // triggers detail with reply focuser
                      }}
                      className="flex items-center gap-1.5 hover:text-[#1d9bf0] group transition"
                    >
                      <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10 transition">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <span>{post.repliesCount}</span>
                    </button>

                    {/* Repost */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onRepostToggle(post.id);
                      }}
                      className={`flex items-center gap-1.5 hover:text-green-500 group transition ${
                        post.repostedByMe ? "text-green-500" : ""
                      }`}
                    >
                      <div className="p-2 rounded-full group-hover:bg-green-500/10 transition">
                        <Repeat className={`h-4 w-4 transition-transform ${post.repostedByMe ? "rotate-180 scale-110" : ""}`} />
                      </div>
                      <span>{post.reposts}</span>
                    </button>

                    {/* Like */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onLikeToggle(post.id);
                      }}
                      className={`flex items-center gap-1.5 hover:text-pink-600 group transition ${
                        post.likedByMe ? "text-pink-500 font-semibold" : ""
                      }`}
                    >
                      <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition">
                        <Heart className={`h-4 w-4 ${post.likedByMe ? "fill-pink-500 scale-120 text-pink-500" : "fill-none"}`} />
                      </div>
                      <span>{post.likes}</span>
                    </button>

                    {/* Bookmark */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookmarkToggle(post.id);
                      }}
                      className={`flex items-center gap-1.5 hover:text-sky-500 group transition ${
                        post.bookmarkedByMe ? "text-sky-400" : ""
                      }`}
                    >
                      <div className="p-2 rounded-full group-hover:bg-sky-500/10 transition">
                        <Bookmark className={`h-4 w-4 ${post.bookmarkedByMe ? "fill-sky-400 text-sky-400" : "fill-none"}`} />
                      </div>
                    </button>

                    {/* Views / Share */}
                    <div className="flex items-center text-zinc-600 text-[11px] gap-1 select-none">
                      <span>{post.views >= 1000000 ? `${(post.views / 1000000).toFixed(1)}M` : post.views >= 1000 ? `${(post.views / 1000).toFixed(0)}K` : post.views}</span>
                      <span>views</span>
                    </div>

                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
