import React, { useState, useRef, useEffect } from "react";
import { Send, ArrowLeft, Mail, CheckCheck, RefreshCw, MessageSquarePlus } from "lucide-react";
import { DMConversation, DMMessage, UserProfile } from "../types";

interface MessagesProps {
  conversations: DMConversation[];
  setConversations: React.Dispatch<React.SetStateAction<DMConversation[]>>;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  profile: UserProfile;
}

export default function MessagesView({
  conversations,
  setConversations,
  activeChatId,
  setActiveChatId,
  profile
}: MessagesProps) {
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeChatId);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages, isTyping]);

  // Mark unread messages as read when active chat changes
  useEffect(() => {
    if (activeChatId) {
      setConversations(prev =>
        prev.map(c => (c.id === activeChatId ? { ...c, unreadCount: 0 } : c))
      );
    }
  }, [activeChatId, setConversations]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChatId || !activeConv) return;

    const text = inputText.trim();
    setInputText("");

    // 1. Add User message
    const userMsg: DMMessage = {
      id: "msg_" + Date.now(),
      sender: "me",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prev =>
      prev.map(c =>
        c.id === activeChatId
          ? {
              ...c,
              messages: [...c.messages, userMsg],
            }
          : c
      )
    );

    setIsTyping(true);

    try {
      // 2. Query DM Simulator API
      const response = await fetch("/api/chat/dm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          history: activeConv.messages.map(m => ({
            role: m.sender === "me" ? "user" : "assistant",
            content: m.content
          })),
          userProfile: activeConv.partner
        })
      });

      const data = await response.json();
      if (response.status !== 200) {
        throw new Error(data.error || "Simulation error");
      }

      // 3. Add AI Simulated Response
      const aiResponse: DMMessage = {
        id: "msg_ai_" + (Date.now() + 1),
        sender: "them",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setConversations(prev =>
        prev.map(c =>
          c.id === activeChatId
            ? {
                ...c,
                messages: [...c.messages, aiResponse],
              }
            : c
        )
      );

    } catch (err: any) {
      console.error(err);
      const errorResponse: DMMessage = {
        id: "msg_err_" + (Date.now() + 1),
        sender: "them",
        content: `🔧 *Simulation connection failed: ${err.message || "Ensure key config is correct."}*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConversations(prev =>
        prev.map(c =>
          c.id === activeChatId ? { ...c, messages: [...c.messages, errorResponse] } : c
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-1 h-screen bg-black text-white w-full select-none overflow-hidden">
      
      {/* Container - Left pane (Inbox) */}
      <div className={`flex flex-col border-r border-zinc-850 h-full ${
        activeChatId ? "hidden md:flex md:w-[360px]" : "w-full md:w-[360px]"
      } shrink-0 bg-black`}>
        <header className="p-4 border-b border-zinc-850 sticky top-0 bg-black z-10 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-[#eff3f4]">Messages</h1>
          <button className="text-sky-500 p-2 hover:bg-zinc-900 rounded-full cursor-pointer transition">
            <MessageSquarePlus className="h-5 w-5" />
          </button>
        </header>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-900">
          {conversations.length === 0 ? (
            <div className="p-8 text-center text-zinc-500">
              No conversations yet. Compose a new direct message.
            </div>
          ) : (
            conversations.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isSelected = activeChatId === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveChatId(conv.id)}
                  className={`p-4 flex gap-3 items-center cursor-pointer transition duration-150 text-left relative ${
                    isSelected ? "bg-zinc-900/50 hover:bg-zinc-900/60" : "hover:bg-zinc-950"
                  }`}
                >
                  {/* Selected Indicator Rail */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-sky-500" />
                  )}

                  <img
                    src={conv.partner.avatar}
                    alt={conv.partner.name}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-full object-cover border border-zinc-900 shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#eff3f4] truncate flex items-center gap-1">
                        {conv.partner.name}
                        {conv.partner.isVerified && (
                          <span className="text-sky-400">
                            <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-3.5 w-3.5">
                              <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                            </svg>
                          </span>
                        )}
                      </span>
                      {lastMsg && (
                        <span className="text-zinc-500 text-xs">{lastMsg.timestamp}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-zinc-500 text-xs truncate">@{conv.partner.username}</span>
                      <span className="text-zinc-650 text-[10px]">·</span>
                      <p className={`text-xs truncate flex-1 leading-normal ${conv.unreadCount > 0 ? "font-bold text-white" : "text-zinc-400"}`}>
                        {lastMsg ? lastMsg.content : "No messages yet."}
                      </p>
                    </div>
                  </div>

                  {/* Unread Counter Badge */}
                  {conv.unreadCount > 0 && (
                    <span className="h-5.5 w-5.5 bg-sky-500 rounded-full border-2 border-black flex items-center justify-center text-[10px] text-white font-bold shrink-0 animate-bounce">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Container - Right pane (Active Chat Screen) */}
      <div className={`flex flex-col h-full flex-1 ${
        activeChatId ? "flex" : "hidden md:flex"
      } bg-black`}>
        {activeConv ? (
          <>
            {/* Header / Top title */}
            <header className="p-4 border-b border-zinc-850 flex items-center gap-3 bg-black shrink-0">
              <button
                onClick={() => setActiveChatId(null)}
                className="md:hidden text-zinc-300 hover:text-white p-1 rounded-full hover:bg-zinc-900 transition mr-1 cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              
              <img
                src={activeConv.partner.avatar}
                alt={activeConv.partner.name}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover border border-zinc-900"
              />
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm text-[#eff3f4] hover:underline flex items-center gap-1">
                  {activeConv.partner.name}
                  {activeConv.partner.isVerified && (
                    <span className="text-sky-400">
                      <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4 w-4">
                        <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                      </svg>
                    </span>
                  )}
                </span>
                <span className="text-zinc-500 text-xs leading-none">@{activeConv.partner.username}</span>
              </div>
            </header>

            {/* Conversation Background Profile info card */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="text-center py-6 px-4 border-b border-zinc-900 flex flex-col items-center gap-2 max-w-[400px] mx-auto select-none">
                <img src={activeConv.partner.avatar} alt={activeConv.partner.name} referrerPolicy="no-referrer" className="h-[64px] w-[64px] rounded-full object-cover border-2 border-zinc-800" />
                <div className="flex flex-col">
                  <span className="font-extrabold text-[#eff3f4] text-lg hover:underline flex items-center gap-1 justify-center leading-normal">
                    {activeConv.partner.name}
                    {activeConv.partner.isVerified && (
                      <span className="text-sky-400">
                        <svg viewBox="0 0 24 24" aria-label="Verified account" className="fill-current h-4.5 w-4.5">
                          <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.407-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.407.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.5 3.5l-3.5-3.5 1.41-1.415 2.09 2.085 4.59-4.59 1.41 1.42-6 6z"></path></g>
                        </svg>
                      </span>
                    )}
                  </span>
                  <span className="text-zinc-500 text-xs">@{activeConv.partner.username}</span>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed mt-1">{activeConv.partner.bio}</p>
                <div className="flex gap-2.5 text-xs text-zinc-500 mt-2">
                  <span><b className="text-zinc-300">10</b> Following</span>
                  <span><b className="text-zinc-300">3.4M</b> Followers</span>
                </div>
              </div>

              {/* Message Balloons list */}
              <div className="flex flex-col gap-3 select-text">
                {activeConv.messages.map((m) => {
                  const isMe = m.sender === "me";
                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col max-w-[70%] ${isMe ? "self-end items-end" : "self-start items-start"}`}
                    >
                      <div className={`p-3.5 text-sm rounded-2xl leading-normal select-text ${
                        isMe 
                          ? "bg-[#1d9bf0] text-white rounded-br-none" 
                          : "bg-zinc-900 text-white rounded-bl-none"
                      }`}>
                        {m.content}
                      </div>
                      <div className="flex items-center gap-1.5 px-1 mt-1 text-[10px] text-zinc-500 select-none">
                        <span>{m.timestamp}</span>
                        {isMe && <CheckCheck className="h-3 w-3 text-sky-400" />}
                      </div>
                    </div>
                  );
                })}

                {/* Simulated AI Typing bubble */}
                {isTyping && (
                  <div className="self-start flex flex-col items-start gap-1">
                    <div className="px-4 py-3 bg-zinc-900 border border-zinc-850/60 text-zinc-500 text-sm rounded-2xl rounded-bl-none flex items-center justify-center gap-2">
                      <span className="italic text-xs animate-pulse opacity-80 select-none">@{activeConv.partner.username} thinking...</span>
                      <div className="flex gap-0.5 pt-0.5 select-none shrink-0">
                        <div className="h-1 w-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="h-1 w-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="h-1 w-1 bg-zinc-500 rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t border-zinc-850 shrink-0 bg-black flex gap-3 pb-20 sm:pb-4 items-center"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Start a new message"
                disabled={isTyping}
                className="flex-1 bg-[#15181c] border border-zinc-800 focus:outline-none focus:ring-1 focus:ring-sky-500 py-2.5 px-4 rounded-full text-sm placeholder-zinc-500 text-white transition"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="bg-[#1d9bf0] hover:bg-sky-600 disabled:opacity-40 p-2.5 rounded-full text-white cursor-pointer transition shrink-0 transform active:scale-95 disabled:scale-100"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </>
        ) : (
          /* Empty state when no DM is selected in desktop mode */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 select-none">
            <div className="h-16 w-16 rounded-full bg-zinc-950 border border-zinc-850 flex items-center justify-center text-zinc-400 mb-4 shadow-sm">
              <Mail className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">Select a message</h2>
            <p className="text-zinc-500 text-xs max-w-[340px] mt-1.5 leading-relaxed">
              Choose from your existing chats on the left, or initiate simulated direct messaging with iconic tech personalities!
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
