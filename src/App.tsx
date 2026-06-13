import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import RightSidebar from "./components/RightSidebar";
import FeedView from "./components/FeedView";
import ExploreView from "./components/ExploreView";
import GrokAIView from "./components/GrokAIView";
import MessagesView from "./components/MessagesView";
import ProfileView from "./components/ProfileView";
import NotificationsView from "./components/NotificationsView";
import PostDetailView from "./components/PostDetailView";

import { 
  Post, 
  UserProfile, 
  DMConversation, 
  GrokMessage, 
  ActiveTab 
} from "./types";

import { 
  INITIAL_PROFILE, 
  INITIAL_POSTS, 
  INITIAL_REPLIES, 
  INITIAL_CONVERSATIONS, 
  INITIAL_FOLLOW_SUGGESTIONS,
  getAvatarSvg 
} from "./mockData";

export default function App() {
  // Navigation & Viewport State
  const [activeTab, setActiveTab2] = useState<ActiveTab>(() => {
    const saved = localStorage.getItem("x_active_tab");
    return (saved as ActiveTab) || "home";
  });
  const [selectedPostId, setSelectedPostId] = useState<string | null>(() => {
    return localStorage.getItem("x_selected_post_id");
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFeedTab, setActiveFeedTab] = useState<"foryou" | "following">("foryou");

  // Global Models State loaded from LocalStorage for durable prototyping
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("x_profile");
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem("x_posts");
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [replies, setReplies] = useState<Post[]>(() => {
    const saved = localStorage.getItem("x_replies");
    return saved ? JSON.parse(saved) : INITIAL_REPLIES;
  });

  const [conversations, setConversations] = useState<DMConversation[]>(() => {
    const saved = localStorage.getItem("x_conversations");
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [followSuggestions, setFollowSuggestions] = useState(() => {
    const saved = localStorage.getItem("x_follow_suggestions");
    return saved ? JSON.parse(saved) : INITIAL_FOLLOW_SUGGESTIONS;
  });

  const [isPremiumUser, setIsPremiumUser] = useState<boolean>(() => {
    const saved = localStorage.getItem("x_is_premium");
    return saved === "true";
  });

  const [activeChatId, setActiveChatId] = useState<string | null>(() => {
    return localStorage.getItem("x_active_chat_id");
  });

  const [grokMode, setGrokMode] = useState<"fun" | "regular">("fun");
  
  const [grokChatHistory, setGrokChatHistory] = useState<GrokMessage[]>(() => {
    const saved = localStorage.getItem("x_grok_history");
    return saved ? JSON.parse(saved) : [];
  });

  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeText, setComposeText] = useState("");

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem("x_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (selectedPostId) {
      localStorage.setItem("x_selected_post_id", selectedPostId);
    } else {
      localStorage.removeItem("x_selected_post_id");
    }
  }, [selectedPostId]);

  useEffect(() => {
    localStorage.setItem("x_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("x_posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem("x_replies", JSON.stringify(replies));
  }, [replies]);

  useEffect(() => {
    localStorage.setItem("x_conversations", JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem("x_follow_suggestions", JSON.stringify(followSuggestions));
  }, [followSuggestions]);

  useEffect(() => {
    localStorage.setItem("x_is_premium", isPremiumUser ? "true" : "false");
  }, [isPremiumUser]);

  useEffect(() => {
    if (activeChatId) {
      localStorage.setItem("x_active_chat_id", activeChatId);
    } else {
      localStorage.removeItem("x_active_chat_id");
    }
  }, [activeChatId]);

  useEffect(() => {
    localStorage.setItem("x_grok_history", JSON.stringify(grokChatHistory));
  }, [grokChatHistory]);

  const setActiveTab = (tab: ActiveTab) => {
    setActiveTab2(tab);
    if (tab !== "post-detail") {
      setSelectedPostId(null);
    }
  };

  // Interaction Handlers
  const handlePostCreated = (content: string, image?: string) => {
    const newPost: Post = {
      id: "post_" + Date.now(),
      name: profile.name,
      username: profile.username,
      avatar: profile.avatar,
      content,
      image,
      timestamp: new Date().toISOString(),
      timestampDisplay: "Just now",
      likes: 0,
      reposts: 0,
      repliesCount: 0,
      views: 1,
      likedByMe: false,
      repostedByMe: false,
      bookmarkedByMe: false,
      isVerified: true,
      isPremium: isPremiumUser
    };
    setPosts(prev => [newPost, ...prev]);
    setIsComposeOpen(false);
    setComposeText("");
  };

  const handleLikeToggle = (id: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === id) {
          const liked = !post.likedByMe;
          return {
            ...post,
            likedByMe: liked,
            likes: liked ? post.likes + 1 : Math.max(post.likes - 1, 0)
          };
        }
        return post;
      })
    );
    // Also sync in replies
    setReplies(prev =>
      prev.map(reply => {
        if (reply.id === id) {
          const liked = !reply.likedByMe;
          return {
            ...reply,
            likedByMe: liked,
            likes: liked ? reply.likes + 1 : Math.max(reply.likes - 1, 0)
          };
        }
        return reply;
      })
    );
  };

  const handleRepostToggle = (id: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === id) {
          const reposted = !post.repostedByMe;
          return {
            ...post,
            repostedByMe: reposted,
            reposts: reposted ? post.reposts + 1 : Math.max(post.reposts - 1, 0)
          };
        }
        return post;
      })
    );
    // Also sync in replies
    setReplies(prev =>
      prev.map(reply => {
        if (reply.id === id) {
          const reposted = !reply.repostedByMe;
          return {
            ...reply,
            repostedByMe: reposted,
            reposts: reposted ? reply.reposts + 1 : Math.max(reply.reposts - 1, 0)
          };
        }
        return reply;
      })
    );
  };

  const handleBookmarkToggle = (id: string) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? { ...post, bookmarkedByMe: !post.bookmarkedByMe } : post
      )
    );
    setReplies(prev =>
      prev.map(reply =>
        reply.id === id ? { ...reply, bookmarkedByMe: !reply.bookmarkedByMe } : reply
      )
    );
  };

  const handleDeletePost = (id: string) => {
    if (confirm("Delete this post permanently?")) {
      setPosts(prev => prev.filter(post => post.id !== id));
    }
  };

  // Follow states modifiers and suggestions updates
  const handleFollowToggle = (id: string) => {
    setFollowSuggestions(prev =>
      prev.map(item => {
        if (item.id === id) {
          const following = !item.following;
          
          // If followed, optionally seed a new DM conversation with them!
          if (following && !conversations.some(c => c.id === item.username)) {
            const bio = item.username === "dogedesigner" 
              ? "Design, memes, and everything Dogecoin. Unofficial advisor." 
              : item.username === "vitejs" 
              ? "Vite Core, the fastest development bundle team." 
              : "An amazing partner on X.";
            
            const newConv: DMConversation = {
              id: item.username,
              partner: {
                name: item.name,
                username: item.username,
                avatar: item.avatar,
                isVerified: item.isVerified,
                bio: bio
              },
              messages: [
                {
                  id: "msg_init_" + Date.now(),
                  sender: "them",
                  content: `Thanks for the follow! Glad to connect with you. Ask me anything about ${item.name}!`,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
              ],
              unreadCount: 1
            };
            setConversations(c => [newConv, ...c]);
          }

          return { ...item, following };
        }
        return item;
      })
    );
  };

  const handleReplyAdded = (parentId: string, content: string) => {
    const newReply: Post = {
      id: "reply_" + Date.now(),
      name: profile.name,
      username: profile.username,
      avatar: profile.avatar,
      content,
      timestamp: new Date().toISOString(),
      timestampDisplay: "Just now",
      likes: 0,
      reposts: 0,
      repliesCount: 0,
      views: 1,
      likedByMe: false,
      repostedByMe: false,
      bookmarkedByMe: false,
      isVerified: true,
      isPremium: isPremiumUser,
      parentId
    };

    setReplies(prev => [newReply, ...prev]);

    // Update parent post statistics
    setPosts(prev =>
      prev.map(post =>
        post.id === parentId ? { ...post, repliesCount: post.repliesCount + 1 } : post
      )
    );
    // Also update statistics if the parent is a reply
    setReplies(prev =>
      prev.map(reply =>
        reply.id === parentId ? { ...reply, repliesCount: reply.repliesCount + 1 } : reply
      )
    );
  };

  const handleSelectPost = (id: string) => {
    setSelectedPostId(id);
    setActiveTab("post-detail");
  };

  const onTrendClick = (term: string) => {
    setSearchQuery(term);
    setActiveTab("home");
  };

  const totalUnreadDMs = conversations.reduce((acc, curr) => acc + curr.unreadCount, 0);

  // App Master router views compiler
  const renderActiveView = () => {
    switch (activeTab) {
      case "explore":
        return (
          <ExploreView
            onTrendSelect={onTrendClick}
            searchFilter={searchQuery}
            setSearchFilter={setSearchQuery}
          />
        );
      case "notifications":
        return <NotificationsView profile={profile} />;
      case "messages":
        return (
          <MessagesView
            conversations={conversations}
            setConversations={setConversations}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
            profile={profile}
          />
        );
      case "bookmarks":
        // Feed View filtered to bookmarks
        return (
          <FeedView
            posts={posts.filter(p => p.bookmarkedByMe)}
            profile={profile}
            isPremiumUser={isPremiumUser}
            onPostCreated={handlePostCreated}
            onLikeToggle={handleLikeToggle}
            onRepostToggle={handleRepostToggle}
            onBookmarkToggle={handleBookmarkToggle}
            onSelectPost={handleSelectPost}
            activeFeedTab={activeFeedTab}
            setActiveFeedTab={setActiveFeedTab}
            searchFilter={searchQuery}
          />
        );
      case "grok":
        return (
          <GrokAIView
            grokMode={grokMode}
            setGrokMode={setGrokMode}
            grokChatHistory={grokChatHistory}
            setGrokChatHistory={setGrokChatHistory}
            isPremiumUser={isPremiumUser}
            onSubscribe={() => setIsPremiumUser(true)}
          />
        );
      case "profile":
        return (
          <ProfileView
            profile={profile}
            setProfile={setProfile}
            posts={posts}
            replies={replies}
            onLikeToggle={handleLikeToggle}
            onRepostToggle={handleRepostToggle}
            onBookmarkToggle={handleBookmarkToggle}
            onSelectPost={handleSelectPost}
            onBackToHome={() => setActiveTab("home")}
          />
        );
      case "post-detail":
        const currentPost = posts.find(p => p.id === selectedPostId) || replies.find(p => p.id === selectedPostId);
        if (!currentPost) {
          return (
            <div className="p-8 text-center text-zinc-500">
              Post not found or has been deleted.
              <button 
                onClick={() => setActiveTab("home")}
                className="block mx-auto mt-4 px-4 py-2 bg-sky-500 rounded-full text-white text-sm"
              >
                Go Home
              </button>
            </div>
          );
        }
        return (
          <PostDetailView
            post={currentPost}
            replies={replies}
            profile={profile}
            onLikeToggle={handleLikeToggle}
            onRepostToggle={handleRepostToggle}
            onBookmarkToggle={handleBookmarkToggle}
            onReplyAdded={handleReplyAdded}
            onBack={() => {
              // Back to home feed or profile, whatever is logical
              setActiveTab("home");
            }}
          />
        );
      case "home":
      default:
        return (
          <FeedView
            posts={posts}
            profile={profile}
            isPremiumUser={isPremiumUser}
            onPostCreated={handlePostCreated}
            onLikeToggle={handleLikeToggle}
            onRepostToggle={handleRepostToggle}
            onBookmarkToggle={handleBookmarkToggle}
            onSelectPost={handleSelectPost}
            activeFeedTab={activeFeedTab}
            setActiveFeedTab={setActiveFeedTab}
            onDeletePost={handleDeletePost}
            searchFilter={searchQuery}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center w-full">
      <div className="flex w-full max-w-7xl relative">
        
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unreadDMs={totalUnreadDMs}
          onOpenCompose={() => setIsComposeOpen(true)}
          profile={profile}
        />

        {/* Centered Streams Content Column */}
        <main className={`flex-1 max-w-[620px] min-h-screen border-r border-zinc-850 overflow-y-auto no-scrollbar`}>
          {renderActiveView()}
        </main>

        {/* Right Side News & Follow Recommendations Sidebar */}
        {activeTab !== "messages" && activeTab !== "grok" && (
          <RightSidebar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onTrendClick={onTrendClick}
            followSuggestions={followSuggestions}
            onFollowToggle={handleFollowToggle}
            isPremiumUser={isPremiumUser}
            onTogglePremium={() => setIsPremiumUser(prev => !prev)}
          />
        )}

      </div>

      {/* Floating Global Compose Modal */}
      {isComposeOpen && (
        <div className="fixed inset-0 bg-transparent/20 bg-opacity-30 backdrop-blur-sm flex items-start justify-center pt-20 z-[100] px-4 animate-fade-in select-none">
          <div className="bg-black border border-zinc-800 rounded-2xl w-full max-w-[550px] overflow-hidden shadow-2xl flex flex-col p-4">
            <header className="flex justify-between items-center mb-4 pb-2 border-b border-zinc-900">
              <button 
                onClick={() => {
                  setIsComposeOpen(false);
                  setComposeText("");
                }}
                className="text-zinc-400 hover:text-white font-bold text-lg p-1 px-3 hover:bg-zinc-900 rounded-full cursor-pointer transition"
              >
                ×
              </button>
              <h3 className="font-bold text-[#eff3f4]">Compose Post</h3>
              <div />
            </header>

            <div className="flex gap-3 items-start text-left">
              <img 
                src={profile.avatar} 
                alt={profile.name} 
                className="h-10 w-10 rounded-full object-cover border border-zinc-850 shrink-0" 
              />
              <div className="flex-1 flex flex-col gap-3">
                <textarea
                  value={composeText}
                  onChange={(e) => setComposeText(e.target.value)}
                  placeholder="What is happening?!"
                  rows={4}
                  className="w-full bg-transparent text-white text-[19px] placeholder-zinc-500 focus:outline-none resize-none"
                  maxLength={350}
                  autoFocus
                />
                
                <div className="flex items-center justify-between border-t border-zinc-900 pt-3">
                  <span className="text-xs text-zinc-500 font-medium">
                    {composeText.length} / 280 characters
                  </span>
                  <button
                    onClick={() => handlePostCreated(composeText)}
                    disabled={!composeText.trim() || composeText.length > 280}
                    className="bg-[#1d9bf0] hover:bg-sky-600 disabled:opacity-50 text-white font-bold py-2 px-6 rounded-full text-sm cursor-pointer transition transform active:scale-95"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
