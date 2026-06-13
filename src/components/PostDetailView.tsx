import React, { useState } from "react";
import { ArrowLeft, MessageCircle, Repeat, Heart, Bookmark, Share, Smile } from "lucide-react";
import { Post, UserProfile } from "../types";

interface PostDetailViewProps {
  post: Post;
  replies: Post[];
  profile: UserProfile;
  onLikeToggle: (id: string) => void;
  onRepostToggle: (id: string) => void;
  onBookmarkToggle: (id: string) => void;
  onReplyAdded: (parentId: string, content: string) => void;
  onBack: () => void;
}

export default function PostDetailView({
  post,
  replies,
  profile,
  onLikeToggle,
  onRepostToggle,
  onBookmarkToggle,
  onReplyAdded,
  onBack
}: PostDetailViewProps) {
  const [replyText, setReplyText] = useState("");

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onReplyAdded(post.id, replyText);
    setReplyText("");
  };

  // Filter replies that belong to this post
  const linkedReplies = replies.filter(r => r.parentId === post.id);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full select-none">
      
      {/* Top Header sticky */}
      <header className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-zinc-850 z-30 px-4 py-2 flex items-center gap-6 shrink-0">
        <button
          onClick={onBack}
          className="hover:bg-zinc-900 p-2 rounded-full cursor-pointer transition text-zinc-200"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h2 className="font-bold text-lg text-white">Post</h2>
      </header>

      {/* Large Featured Post Details Card */}
      <div className="p-4 border-b border-zinc-900 flex flex-col text-left">
        
        {/* User Handle Block */}
        <div className="flex items-center gap-3">
          <img 
            src={post.avatar} 
            alt={post.name} 
            referrerPolicy="no-referrer"
            className="h-11 w-11 rounded-full object-cover border border-zinc-900"
          />
          <div className="flex flex-col truncate leading-tight">
            <span className="font-extrabold text-[#eff3f4] text-sm hover:underline flex items-center gap-1">
              {post.name}
              {post.isVerified && (
                <span className={`${post.isPremium ? "text-amber-500" : "text-sky-400"} shrink-0`}>
                  <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4 w-4">
                    <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                  </svg>
                </span>
              )}
            </span>
            <span className="text-zinc-500 text-xs mt-0.5">@{post.username}</span>
          </div>
        </div>

        {/* Featured tweet content text */}
        <p className="text-[#eff3f4] text-[18px] sm:text-[20px] leading-relaxed select-text mt-4 whitespace-pre-wrap">
          {post.content}
        </p>

        {/* Medium placeholder picture */}
        {post.image && (
          <div className="mt-4 rounded-2xl overflow-hidden border border-zinc-900 max-h-[420px] w-full">
            <img src={post.image} alt="Thread element" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Timestamp values */}
        <div className="text-zinc-500 text-[14px] mt-4 select-none pb-3 border-b border-zinc-900/60 leading-normal">
          <span>{new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="mx-1.5">·</span>
          <span>{new Date(post.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="mx-1.5">·</span>
          <span className="text-white font-bold">{post.views.toLocaleString()}</span>{" "}
          <span className="text-zinc-500">Views</span>
        </div>

        {/* Status statistics parameters counts */}
        <div className="flex gap-4 p-3 border-b border-zinc-900 text-sm select-none text-zinc-500">
          <span><b className="text-[#eff3f4] font-semibold">{post.reposts}</b> Reposts</span>
          <span><b className="text-[#eff3f4] font-semibold">{post.likes.toLocaleString()}</b> Likes</span>
          <span><b className="text-[#eff3f4] font-semibold">{post.repliesCount}</b> Bookmarks</span>
        </div>

        {/* Action icons row */}
        <div className="flex items-center justify-around py-1 border-b border-zinc-900 text-zinc-500 select-none">
          <button className="p-2 hover:text-sky-400 rounded-full hover:bg-sky-500/10 transition">
            <MessageCircle className="h-5 w-5" />
          </button>
          
          <button 
            onClick={() => onRepostToggle(post.id)}
            className={`p-2 hover:text-green-500 rounded-full hover:bg-green-500/10 transition ${post.repostedByMe ? "text-green-500" : ""}`}
          >
            <Repeat className="h-5 w-5" />
          </button>
          
          <button 
            onClick={() => onLikeToggle(post.id)}
            className={`p-2 hover:text-pink-500 rounded-full hover:bg-pink-500/10 transition ${post.likedByMe ? "text-pink-500" : ""}`}
          >
            <Heart className={`h-5 w-5 ${post.likedByMe ? "fill-pink-500 text-pink-500" : ""}`} />
          </button>

          <button 
            onClick={() => onBookmarkToggle(post.id)}
            className={`p-2 hover:text-sky-500 rounded-full hover:bg-sky-500/10 transition ${post.bookmarkedByMe ? "text-sky-450 text-sky-450" : ""}`}
          >
            <Bookmark className={`h-5 w-5 ${post.bookmarkedByMe ? "fill-sky-450" : ""}`} />
          </button>
        </div>

      </div>

      {/* Reply Composing Input Section */}
      <div className="p-4 border-b border-zinc-850 bg-black flex gap-3 items-start shrink-0">
        <img 
          src={profile.avatar} 
          alt={profile.name} 
          referrerPolicy="no-referrer"
          className="h-9 w-9 rounded-full object-cover border border-zinc-850 shrink-0" 
        />
        <form onSubmit={handleSubmitReply} className="flex-1 flex flex-col gap-2">
          <div className="text-zinc-500 text-xs">
            Replying to <span className="text-sky-500">@{post.username}</span>
          </div>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Post your reply"
            rows={2}
            className="w-full bg-transparent text-white text-[16px] placeholder-zinc-500 focus:outline-none resize-none pt-1"
          />
          <div className="flex justify-between items-center border-t border-zinc-950 pt-3 mt-1">
            <div className="flex gap-2 text-sky-500">
              <button type="button" className="p-1 rounded hover:bg-sky-500/10 cursor-pointer">
                <Smile className="h-4.5 w-4.5" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!replyText.trim()}
              className="bg-[#1d9bf0] hover:bg-sky-600 disabled:opacity-45 text-white font-bold py-1.5 px-4 rounded-full text-xs cursor-pointer transition"
            >
              Reply
            </button>
          </div>
        </form>
      </div>

      {/* Scrollable list of replies */}
      <div className="flex flex-col divide-y divide-zinc-900 pb-24">
        {linkedReplies.length === 0 ? (
          <div className="text-center p-8 text-zinc-500 select-none text-xs">
            No replies yet. Be the first to express your thoughts!
          </div>
        ) : (
          linkedReplies.map((reply) => (
            <div
              key={reply.id}
              className="p-4 flex gap-3 hover:bg-zinc-950/20 text-left border-b border-zinc-900"
            >
              <img 
                src={reply.avatar} 
                alt={reply.name} 
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover border border-zinc-900 shrink-0" 
              />
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                  <span className="font-bold text-[#eff3f4] text-xs hover:underline truncate">
                    {reply.name}
                  </span>
                  {reply.isVerified && (
                    <span className="text-sky-400 shrink-0">
                      <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-3.5 w-3.5">
                        <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                      </svg>
                    </span>
                  )}
                  <span className="text-zinc-500 text-xs">@{reply.username}</span>
                  <span className="text-zinc-600 text-xs select-none">·</span>
                  <span className="text-zinc-500 text-xs">{reply.timestampDisplay || "just now"}</span>
                </div>
                <p className="text-[#eff3f4] text-sm leading-relaxed mt-1 pr-1 bg-transparent select-text">
                  {reply.content}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
