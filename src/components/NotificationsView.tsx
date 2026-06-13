import React, { useState } from "react";
import { Heart, UserPlus, Repeat, Sparkles, MessageSquare } from "lucide-react";
import { UserProfile } from "../types";

interface NotificationsViewProps {
  profile: UserProfile;
}

export default function NotificationsView({ profile }: NotificationsViewProps) {
  const [tab, setTab] = useState<"all" | "mentions">("all");

  const notifications = [
    {
      id: "n_1",
      type: "like",
      icon: Heart,
      iconColor: "text-pink-500 fill-pink-500",
      user: "Elon Musk",
      userHandle: "@elonmusk",
      avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='100%' height='100%' fill='%2315181c'/><circle cx='20' cy='20' r='16' fill='%232f3336'/><text x='20' y='24' font-family='sans-serif' font-weight='bold' font-size='15' fill='white' text-anchor='middle'>E</text></svg>",
      text: "liked your post: 'Building the open web, one line at a time.'",
      timestamp: "10m"
    },
    {
      id: "n_2",
      type: "follow",
      icon: UserPlus,
      iconColor: "text-sky-500",
      user: "DogeDesigner",
      userHandle: "@dogedesigner",
      avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='100%' height='100%' fill='%2315181c'/><circle cx='20' cy='20' r='16' fill='%232f3336'/><text x='20' y='24' font-family='sans-serif' font-weight='bold' font-size='15' fill='white' text-anchor='middle'>D</text></svg>",
      text: "followed you. Say hi or follow back!",
      timestamp: "1h"
    },
    {
      id: "n_3",
      type: "repost",
      icon: Repeat,
      iconColor: "text-green-500",
      user: "NASA",
      userHandle: "@NASA",
      avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='100%' height='100%' fill='%2315181c'/><circle cx='20' cy='20' r='16' fill='%232f3336'/><text x='20' y='24' font-family='sans-serif' font-weight='bold' font-size='15' fill='white' text-anchor='middle'>N</text></svg>",
      text: "reposted your photo update on telescope parameters.",
      timestamp: "5h"
    },
    {
      id: "n_4",
      type: "mention",
      icon: Sparkles,
      iconColor: "text-amber-400",
      user: "Grok AI",
      userHandle: "@grok",
      avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='100%' height='100%' fill='%2315181c'/><circle cx='20' cy='20' r='16' fill='%232f3336'/><text x='20' y='24' font-family='sans-serif' font-weight='bold' font-size='15' fill='white' text-anchor='middle'>G</text></svg>",
      text: "mentioned you: '@gcp_dev is trying to program full-stack chat apps using simple nodes. Not bad for a biological developer! 🧠🤖'",
      timestamp: "1d",
      isMention: true
    }
  ];

  const filteredNotifications = tab === "mentions" 
    ? notifications.filter(n => n.isMention) 
    : notifications;

  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full select-none">
      
      {/* Notifications Header */}
      <header className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-zinc-850 z-30 shrink-0">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold tracking-tight text-[#eff3f4]">Notifications</h1>
        </div>
        
        {/* Switch toggles */}
        <div className="flex border-t border-zinc-900">
          <button 
            onClick={() => setTab("all")}
            className="flex-1 py-3.5 hover:bg-zinc-900 transition relative font-bold text-sm cursor-pointer"
          >
            <span className={tab === "all" ? "text-white" : "text-zinc-500"}>All</span>
            {tab === "all" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-12 bg-sky-500 rounded-full" />
            )}
          </button>
          <button 
            onClick={() => setTab("mentions")}
            className="flex-1 py-3.5 hover:bg-zinc-900 transition relative font-bold text-sm cursor-pointer"
          >
            <span className={tab === "mentions" ? "text-white" : "text-zinc-500"}>Mentions</span>
            {tab === "mentions" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-12 bg-sky-500 rounded-full" />
            )}
          </button>
        </div>
      </header>

      {/* Notifications Stream */}
      <div className="flex flex-col divide-y divide-zinc-900 pb-24">
        {filteredNotifications.length === 0 ? (
          <div className="text-center p-12 text-zinc-500 flex flex-col items-center gap-1">
            <span className="font-semibold text-lg text-zinc-400">Nothing here</span>
            <span className="text-sm text-zinc-600">No alert history corresponding to this filter.</span>
          </div>
        ) : (
          filteredNotifications.map((notif) => {
            const Icon = notif.icon;
            return (
              <div 
                key={notif.id}
                className="p-4 flex gap-4 hover:bg-zinc-950/20 transition text-left"
              >
                {/* Visual Icon type indicator */}
                <div className="pt-1.5 shrink-0 select-none">
                  <Icon className={`h-6 w-6 ${notif.iconColor}`} />
                </div>

                {/* Notification body details */}
                <div className="flex flex-col gap-1.5">
                  <img 
                    src={notif.avatar} 
                    alt={notif.user} 
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full border border-zinc-850 object-cover"
                  />
                  <div className="text-sm text-zinc-400 leading-normal">
                    <span className="font-bold text-white hover:underline">{notif.user}</span>{" "}
                    <span className="text-zinc-500 text-xs">{notif.userHandle}</span>{" "}
                    <span className="text-zinc-500 text-xs">· {notif.timestamp}</span>
                    <p className="text-zinc-200 mt-1 select-text font-normal">{notif.text}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
