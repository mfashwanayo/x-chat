export interface Post {
  id: string;
  name: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
  timestampDisplay?: string;
  likes: number;
  reposts: number;
  repliesCount: number;
  views: number;
  likedByMe: boolean;
  repostedByMe: boolean;
  bookmarkedByMe: boolean;
  isVerified?: boolean;
  isPremium?: boolean;
  image?: string;
  parentId?: string; // Links reply posts back to parent ids
}

export interface DMMessage {
  id: string;
  sender: "me" | "them";
  content: string;
  timestamp: string;
}

export interface ChatPartner {
  name: string;
  username: string;
  avatar: string;
  isVerified: boolean;
  bio: string;
}

export interface DMConversation {
  id: string; // matches the target username
  partner: ChatPartner;
  messages: DMMessage[];
  unreadCount: number;
}

export interface UserProfile {
  name: string;
  username: string;
  avatar: string;
  banner: string;
  bio: string;
  location: string;
  website: string;
  joinedDate: string;
  followingCount: number;
  followersCount: number;
}

export interface GrokMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  image?: string;
}

export type ActiveTab = "home" | "explore" | "notifications" | "messages" | "bookmarks" | "grok" | "profile" | "post-detail";
