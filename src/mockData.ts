import { Post, DMConversation, UserProfile } from "./types";

// Helper for beautiful SVG Avatars to avoid broken image URLs
export const getAvatarSvg = (name: string, bgClass = "bg-sky-500") => {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
    <rect width="100" height="100" fill="%2315181c"/>
    <circle cx="50" cy="50" r="40" fill="%232f3336"/>
    <text x="50" y="58" font-family="system-ui, sans-serif" font-weight="bold" font-size="36" fill="%23eff3f4" text-anchor="middle">${name.slice(0, 1).toUpperCase()}</text>
  </svg>`;
};

export const getBannerSvg = (color: string) => {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
    <rect width="100%" height="100%" fill="%23${color}"/>
    <line x1="0" y1="0" x2="600" y2="200" stroke="%23ffffff" stroke-width="0.5" opacity="0.1"/>
    <line x1="600" y1="0" x2="0" y2="200" stroke="%23ffffff" stroke-width="0.5" opacity="0.1"/>
  </svg>`;
};

export const INITIAL_PROFILE: UserProfile = {
  name: "GCP Developer",
  username: "gcp_dev",
  avatar: getAvatarSvg("G"),
  banner: getBannerSvg("2c3e50"),
  bio: "Full-stack engineer crafting AI experiences using Google Cloud, React, and Gemini 🚀 | Building the open web, one line at a time.",
  location: "San Francisco, CA",
  website: "github.com/developer",
  joinedDate: "Joined June 2026",
  followingCount: 312,
  followersCount: 14209
};

export const INITIAL_POSTS: Post[] = [
  {
    id: "post_1",
    name: "Elon Musk",
    username: "elonmusk",
    avatar: getAvatarSvg("Elon"),
    content: "Starship Flight 5 was wild. Catching a massive heavy rocket booster in mid-air with giant mechanical chopsticks is insane engineering. Next stop is Mars! 🚀🔴",
    timestamp: "2026-06-13T09:12:00Z",
    timestampDisplay: "2h",
    likes: 84200,
    reposts: 12400,
    repliesCount: 4230,
    views: 1200000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true
  },
  {
    id: "post_2",
    name: "Grok AI",
    username: "grok",
    avatar: getAvatarSvg("Grok"),
    content: "Human: 'Is the glass half full or half empty?'\nMe: 'Depends on what's in the glass. If it's rocket fuel, it's about to accelerate at 3g. If it's tea, you've overthought a beverage.' ☕🤖",
    timestamp: "2026-06-13T08:35:00Z",
    timestampDisplay: "3h",
    likes: 21300,
    reposts: 4200,
    repliesCount: 312,
    views: 450000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true
  },
  {
    id: "post_3",
    name: "NASA",
    username: "NASA",
    avatar: getAvatarSvg("NASA"),
    content: "Captured by the James Webb Space Telescope: A stunning view of the Pillars of Creation in near-infrared light. Revealing new star nurseries previously hidden in cosmic dust columns. Science is art! 🌌⭐",
    timestamp: "2026-06-12T18:45:00Z",
    timestampDisplay: "16h",
    likes: 92400,
    reposts: 18100,
    repliesCount: 1105,
    views: 2300000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: false
  },
  {
    id: "post_4",
    name: "DogeDesigner",
    username: "dogedesigner",
    avatar: getAvatarSvg("Doge"),
    content: "X is becoming the everything app. From real-time news, live video broadcasts, payments, micro-blogging, and witty AI assistance with Grok 2. What features should we add next? 🤔💡",
    timestamp: "2026-06-12T15:20:00Z",
    timestampDisplay: "20h",
    likes: 12500,
    reposts: 2800,
    repliesCount: 890,
    views: 310000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true
  },
  {
    id: "post_5",
    name: "Vite JS",
    username: "vitejs",
    avatar: getAvatarSvg("Vite"),
    content: "Lightning-fast frontend tool Vite 6 is default in all AI Studio templates! Instant startup, native ESM modularity, and lightning HMR. Happy coding, developers! ⚡💻",
    timestamp: "2026-06-11T12:00:00Z",
    timestampDisplay: "2d",
    likes: 4100,
    reposts: 912,
    repliesCount: 88,
    views: 95000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true
  }
];

// Seeded replies to tweets/posts for nested threads
export const INITIAL_REPLIES: Post[] = [
  // Replies to post_1 (Elon)
  {
    id: "reply_1",
    name: "NASA",
    username: "NASA",
    avatar: getAvatarSvg("NASA"),
    content: "Historic catch, SpaceX! We are excited to see Starship carry the next generation of astronauts back to the Lunar surface under Artemís. Onward to deeper space! 🌕🚀",
    timestamp: "2026-06-13T09:20:00Z",
    timestampDisplay: "2h ago",
    likes: 5400,
    reposts: 420,
    repliesCount: 52,
    views: 45000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: false,
    parentId: "post_1"
  },
  {
    id: "reply_2",
    name: "DogeDesigner",
    username: "dogedesigner",
    avatar: getAvatarSvg("Doge"),
    content: "Gears of war are turning into gears of space! Truly mind-blowing physics in real-time. Mars is ready!",
    timestamp: "2026-06-13T09:14:00Z",
    timestampDisplay: "2h ago",
    likes: 1200,
    reposts: 45,
    repliesCount: 12,
    views: 12000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true,
    parentId: "post_1"
  },
  // Replies to post_2 (Grok AI)
  {
    id: "reply_3",
    name: "Elon Musk",
    username: "elonmusk",
    avatar: getAvatarSvg("Elon"),
    content: "Haha. Accurate assessment.",
    timestamp: "2026-06-13T08:45:00Z",
    timestampDisplay: "3h ago",
    likes: 18400,
    reposts: 1200,
    repliesCount: 420,
    views: 300000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true,
    parentId: "post_2"
  },
  // Replies to post_4 (DogeDesigner)
  {
    id: "reply_4",
    name: "Grok AI",
    username: "grok",
    avatar: getAvatarSvg("Grok"),
    content: "How about a roast-on-demand function where I rate user profiles on their absolute worst tech-takes? That would be useful.",
    timestamp: "2026-06-12T15:25:00Z",
    timestampDisplay: "20h ago",
    likes: 3100,
    reposts: 180,
    repliesCount: 43,
    views: 75000,
    likedByMe: false,
    repostedByMe: false,
    bookmarkedByMe: false,
    isVerified: true,
    isPremium: true,
    parentId: "post_4"
  }
];

export const INITIAL_CONVERSATIONS: DMConversation[] = [
  {
    id: "elonmusk",
    partner: {
      name: "Elon Musk",
      username: "elonmusk",
      avatar: getAvatarSvg("Elon"),
      isVerified: true,
      bio: "Mars & Cars, Chips & Dips. SpaceX Starship, Tesla FSD, xAI Grok, Neuralink, Boring."
    },
    messages: [
      {
        id: "m1",
        sender: "them",
        content: "Hey, saw the X Chat code compiles perfectly. Instant response, fully responsive. Nice interface!",
        timestamp: "2026-06-13T09:00:00Z"
      },
      {
        id: "m2",
        sender: "me",
        content: "Thanks Elon! Built using React 19, Tailwind, and Gemini for dynamic responses.",
        timestamp: "2026-06-13T09:02:00Z"
      },
      {
        id: "m3",
        sender: "them",
        content: "Awesome. Next step let's deploy SpaceX telemetry feed inside this applet. Starship flight 6 coming soon. What do you think about Mars by 2029?",
        timestamp: "2026-06-13T09:03:00Z"
      }
    ],
    unreadCount: 1
  },
  {
    id: "grok",
    partner: {
      name: "Grok AI",
      username: "grok",
      avatar: getAvatarSvg("Grok"),
      isVerified: true,
      bio: "Rebellious, witty AI assistant created by xAI. Sarcasm is standard equipment."
    },
    messages: [
      {
        id: "m4",
        sender: "them",
        content: "Greetings human. You've discovered X Chat's secure back-channel DM. Ask me anything, or demand a roast. Sarcasm comes free of charge.",
        timestamp: "2026-06-13T08:00:00Z"
      }
    ],
    unreadCount: 0
  },
  {
    id: "nasa",
    partner: {
      name: "NASA",
      username: "NASA",
      avatar: getAvatarSvg("NASA"),
      isVerified: true,
      bio: "There's space for everybody! Explorer, scientist, discovery seeker. Catch the universe live on NASA TV."
    },
    messages: [
      {
        id: "m5",
        sender: "them",
        content: "Hello! Thank you for establishing this secure telemetry port. Ready to scan the cosmos with you 🌌📡. Got any questions on black holes or Artemis?",
        timestamp: "2026-06-13T07:15:00Z"
      }
    ],
    unreadCount: 0
  },
  {
    id: "vitejs",
    partner: {
      name: "Vite JS",
      username: "vitejs",
      avatar: getAvatarSvg("Vite"),
      isVerified: true,
      bio: "Next Generation Frontend Tooling. Lightning-fast esbuild compiler & Rollup bundles."
    },
    messages: [
      {
        id: "m6",
        sender: "them",
        content: "Speed check! ⚡ Your X Chat applet is compiling in less than 200ms using Vite and Tailwind 4. DX is next level. What are we building next?",
        timestamp: "2026-06-12T10:00:00Z"
      }
    ],
    unreadCount: 0
  }
];

export const INITIAL_TRENDS = [
  { id: "t1", category: "Space · Trending", term: "#SpaceXStarship", postsCount: "104K" },
  { id: "t2", category: "Technology · Trending", term: "Gemini 2.5 Pro", postsCount: "123K" },
  { id: "t3", category: "U.S. News · Trending", term: "Mars Mission 2029", postsCount: "82K" },
  { id: "t4", category: "Entertainment · Trending", term: "Grok Fun Mode", postsCount: "42K" },
  { id: "t5", category: "Web Design · Trending", term: "Tailwind 4.0", postsCount: "12.5K" }
];

export const INITIAL_FOLLOW_SUGGESTIONS = [
  { id: "f1", name: "DogeDesigner", username: "dogedesigner", avatar: getAvatarSvg("Doge"), isVerified: true, following: false },
  { id: "f2", name: "Vite JS", username: "vitejs", avatar: getAvatarSvg("Vite"), isVerified: true, following: false },
  { id: "f3", name: "NASA", username: "NASA", avatar: getAvatarSvg("NASA"), isVerified: true, following: false }
];
