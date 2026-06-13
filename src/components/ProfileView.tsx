import React, { useState } from "react";
import { 
  MapPin, 
  Link as LinkIcon, 
  Calendar, 
  ArrowLeft, 
  Camera, 
  MessageCircle, 
  Repeat, 
  Heart, 
  Bookmark, 
  Share, 
  Check 
} from "lucide-react";
import { Post, UserProfile } from "../types";

interface ProfileViewProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  posts: Post[];
  replies: Post[];
  onLikeToggle: (id: string) => void;
  onRepostToggle: (id: string) => void;
  onBookmarkToggle: (id: string) => void;
  onSelectPost: (id: string) => void;
  onBackToHome: () => void;
}

type ProfileFeeds = "posts" | "replies" | "bookmarks" | "likes";

export default function ProfileView({
  profile,
  setProfile,
  posts,
  replies,
  onLikeToggle,
  onRepostToggle,
  onBookmarkToggle,
  onSelectPost,
  onBackToHome
}: ProfileViewProps) {
  const [activeFeed, setActiveFeed] = useState<ProfileFeeds>("posts");
  const [isEditing, setIsEditing] = useState(false);

  // Edit draft states
  const [draftName, setDraftName] = useState(profile.name);
  const [draftBio, setDraftBio] = useState(profile.bio);
  const [draftLocation, setDraftLocation] = useState(profile.location);
  const [draftWebsite, setDraftWebsite] = useState(profile.website);

  const handleSaveProfile = () => {
    if (!draftName.trim()) return;
    setProfile(prev => ({
      ...prev,
      name: draftName,
      bio: draftBio,
      location: draftLocation,
      website: draftWebsite
    }));
    setIsEditing(false);
  };

  // Profile data filters
  const myPosts = posts.filter(post => post.username === profile.username);
  const myReplies = replies.filter(post => post.username === profile.username);
  const myLikes = posts.filter(post => post.likedByMe);
  const myBookmarks = posts.filter(post => post.bookmarkedByMe);

  const getFilteredFeed = () => {
    switch (activeFeed) {
      case "replies":
        return myReplies;
      case "likes":
        return myLikes;
      case "bookmarks":
        return myBookmarks;
      case "posts":
      default:
        return myPosts;
    }
  };

  const renderPostCard = (post: Post) => {
    return (
      <article 
        key={post.id}
        onClick={() => onSelectPost(post.id)}
        className="p-4 hover:bg-zinc-950/40 cursor-pointer transition duration-150 flex gap-3 text-left border-b border-zinc-900"
      >
        <img
          src={post.avatar}
          alt={post.name}
          referrerPolicy="no-referrer"
          className="h-10 w-10 rounded-full object-cover border border-zinc-850 shrink-0"
        />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-1 flex-wrap min-w-0">
            <span className="font-bold text-[#eff3f4] text-sm hover:underline truncate">
              {post.name}
            </span>
            {post.isVerified && (
              <span className={`${post.isPremium ? "text-amber-500" : "text-sky-450"} shrink-0`}>
                <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4.5 w-4.5">
                  <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                </svg>
              </span>
            )}
            <span className="text-zinc-500 text-xs">@{post.username}</span>
            <span className="text-zinc-650 text-xs select-none">·</span>
            <span className="text-zinc-500 text-xs">{post.timestampDisplay || "Just now"}</span>
          </div>

          <p className="text-[#eff3f4] text-sm mt-1 pr-2 whitespace-pre-wrap">{post.content}</p>

          {post.image && (
            <div className="mt-3.5 rounded-xl overflow-hidden border border-zinc-900 max-h-[300px]">
              <img src={post.image} alt="Attachment" className="w-full h-full object-cover" />
            </div>
          )}

          {/* Actions counts */}
          <div className="flex items-center justify-between text-zinc-500 text-xs mt-3.5 max-w-[380px]">
            <button _ignore onClick={(e) => { e.stopPropagation(); onSelectPost(post.id); }} className="flex items-center gap-1 hover:text-[#1d9bf0] transition">
              <MessageCircle className="h-4 w-4" />
              <span>{post.repliesCount}</span>
            </button>
            <button _ignore onClick={(e) => { e.stopPropagation(); onRepostToggle(post.id); }} className={`flex items-center gap-1 hover:text-green-500 transition ${post.repostedByMe ? "text-green-500" : ""}`}>
              <Repeat className="h-4 w-4" />
              <span>{post.reposts}</span>
            </button>
            <button _ignore onClick={(e) => { e.stopPropagation(); onLikeToggle(post.id); }} className={`flex items-center gap-1 hover:text-pink-500 transition ${post.likedByMe ? "text-pink-500" : ""}`}>
              <Heart className={`h-4 w-4 ${post.likedByMe ? "fill-pink-500 text-pink-500" : ""}`} />
              <span>{post.likes}</span>
            </button>
            <button _ignore onClick={(e) => { e.stopPropagation(); onBookmarkToggle(post.id); }} className={`flex items-center gap-1 hover:text-sky-500 transition ${post.bookmarkedByMe ? "text-sky-400" : ""}`}>
              <Bookmark className={`h-4 w-4 ${post.bookmarkedByMe ? "fill-sky-450" : ""}`} />
            </button>
          </div>
        </div>
      </article>
    );
  };

  const feedsConfigurations = [
    { id: "posts", label: `Posts (${myPosts.length})` },
    { id: "replies", label: `Replies (${myReplies.length})` },
    { id: "bookmarks", label: `Bookmarks (${myBookmarks.length})` },
    { id: "likes", label: `Likes (${myLikes.length})` }
  ] as const;

  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full select-none">
      
      {/* Sticky Profile Header */}
      <header className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-zinc-850 z-30 px-4 py-2 flex items-center gap-6 shrink-0">
        <button
          onClick={onBackToHome}
          className="hover:bg-zinc-900 p-2 rounded-full cursor-pointer transition text-zinc-200"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex flex-col text-left">
          <span className="font-extrabold text-lg text-white hover:underline">{profile.name}</span>
          <span className="text-zinc-500 text-xs font-normal">
            {myPosts.length} post{myPosts.length === 1 ? "" : "s"}
          </span>
        </div>
      </header>

      {/* Profile Artwork Banner */}
      <div className="relative h-[160px] sm:h-[200px] w-full border-b border-zinc-900 overflow-hidden shrink-0">
        <img 
          src={profile.banner} 
          alt="Banner pattern" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Avatar Stamp & Biography */}
      <div className="px-4 pb-4 relative shrink-0">
        {/* Absolute floating Overlapping Avatar */}
        <div className="absolute -top-[50px] sm:-top-[70px] left-4 select-none">
          <img 
            src={profile.avatar} 
            alt={profile.name} 
            referrerPolicy="no-referrer"
            className="h-[100px] w-[100px] sm:h-[130px] sm:w-[130px] rounded-full ring-4 ring-black object-cover border border-zinc-850 bg-zinc-900"
          />
        </div>

        {/* Edit profile Action buttons row */}
        <div className="flex justify-end pt-3 h-[48px]">
          <button
            onClick={() => {
              setDraftName(profile.name);
              setDraftBio(profile.bio);
              setDraftLocation(profile.location);
              setDraftWebsite(profile.website);
              setIsEditing(true);
            }}
            className="bg-transparent hover:bg-zinc-900 text-sm font-bold text-white border border-zinc-700 py-1.5 px-5 rounded-full hover:scale-103 active:scale-97 cursor-pointer transition"
          >
            Edit profile
          </button>
        </div>

        {/* User Handle Meta items */}
        <div className="mt-4 flex flex-col text-left">
          <h2 className="text-xl font-extrabold text-[#eff3f4] tracking-tight leading-normal">{profile.name}</h2>
          <span className="text-zinc-500 text-sm leading-none">@{profile.username}</span>
          
          <p className="text-[#eff3f4] text-sm leading-relaxed mt-3 whitespace-pre-wrap">
            {profile.bio}
          </p>

          {/* Metadata tags */}
          <div className="flex items-center gap-x-4 gap-y-1.5 flex-wrap text-zinc-500 text-[13px] mt-3 select-none">
            {profile.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 shrink-0" /> {profile.location}
              </span>
            )}
            {profile.website && (
              <span className="flex items-center gap-1 hover:underline text-sky-500 hover:text-sky-400 cursor-pointer">
                <LinkIcon className="h-3.5 w-3.5 shrink-0" /> {profile.website}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4 shrink-0" /> {profile.joinedDate}
            </span>
          </div>

          {/* Social Stats numbers */}
          <div className="flex gap-4 text-sm mt-3.5 border-b border-zinc-950 pb-2">
            <span className="hover:underline cursor-pointer flex gap-1 text-zinc-500 select-none">
              <b className="text-[#eff3f4] font-semibold">{profile.followingCount}</b> Following
            </span>
            <span className="hover:underline cursor-pointer flex gap-1 text-zinc-500 select-none">
              <b className="text-[#eff3f4] font-semibold">{profile.followersCount.toLocaleString()}</b> Followers
            </span>
          </div>
        </div>
      </div>

      {/* Tabs View Selector */}
      <div className="flex border-b border-zinc-900 shrink-0 select-none">
        {feedsConfigurations.map((feed) => {
          const isActive = activeFeed === feed.id;
          return (
            <button
              key={feed.id}
              onClick={() => setActiveFeed(feed.id)}
              className="flex-1 py-3.5 text-center font-bold text-sm tracking-tight hover:bg-zinc-900 transition relative cursor-pointer"
            >
              <span className={isActive ? "text-white" : "text-zinc-500"}>
                {feed.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-[80%] bg-sky-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Selection Feed cards */}
      <div className="flex flex-col divide-y divide-zinc-900 pb-24">
        {getFilteredFeed().length === 0 ? (
          <div className="text-center p-12 text-zinc-500 flex flex-col gap-1 items-center select-none">
            <span className="font-semibold text-lg text-zinc-400">Empty list</span>
            <span className="text-sm text-zinc-650">No historical activity to display for this tab.</span>
          </div>
        ) : (
          getFilteredFeed().map(post => renderPostCard(post))
        )}
      </div>

      {/* Custom Edit Profile Slide in Modal Form */}
      {isEditing && (
        <div className="fixed inset-0 bg-transparent/20 bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-[100] px-4 animate-fade-in select-none">
          <div className="bg-black border border-zinc-850 rounded-2xl w-full max-w-[500px] overflow-hidden shadow-2xl flex flex-col">
            <header className="p-4 border-b border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-1.5 hover:bg-zinc-900 rounded-full cursor-pointer text-white"
                >
                  ×
                </button>
                <h3 className="font-bold text-lg text-white">Edit profile</h3>
              </div>
              <button
                onClick={handleSaveProfile}
                className="bg-white hover:bg-zinc-200 text-black font-extrabold text-[12.5px] py-1.5 px-4 rounded-full transition cursor-pointer"
              >
                Save
              </button>
            </header>

            <div className="p-4 space-y-4 flex flex-col max-h-[440px] overflow-y-auto">
              
              {/* Draft Name */}
              <div className="relative border border-zinc-800 rounded px-3 py-2 focus-within:border-sky-500">
                <label className="block text-[11px] text-zinc-500 font-medium">Name</label>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none text-sm pt-0.5"
                  maxLength={50}
                />
              </div>

              {/* Draft Biography */}
              <div className="relative border border-zinc-800 rounded px-3 py-2 focus-within:border-sky-500">
                <label className="block text-[11px] text-zinc-500 font-medium">Bio</label>
                <textarea
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  rows={3}
                  className="w-full bg-transparent text-white focus:outline-none text-sm pt-0.5 resize-none leading-relaxed"
                  maxLength={160}
                />
              </div>

              {/* Draft Location */}
              <div className="relative border border-zinc-800 rounded px-3 py-2 focus-within:border-sky-500">
                <label className="block text-[11px] text-zinc-500 font-medium">Location</label>
                <input
                  type="text"
                  value={draftLocation}
                  onChange={(e) => setDraftLocation(e.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none text-sm pt-0.5"
                  maxLength={30}
                />
              </div>

              {/* Draft Website Links */}
              <div className="relative border border-zinc-800 rounded px-3 py-2 focus-within:border-sky-500">
                <label className="block text-[11px] text-zinc-500 font-medium">Website</label>
                <input
                  type="text"
                  value={draftWebsite}
                  onChange={(e) => setDraftWebsite(e.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none text-sm pt-0.5"
                  maxLength={50}
                />
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
