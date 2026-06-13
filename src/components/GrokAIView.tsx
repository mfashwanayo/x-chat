import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Flame, Zap, HelpCircle, RefreshCw, Trash2, Image as ImageIcon } from "lucide-react";
import { GrokMessage } from "../types";

interface GrokAIViewProps {
  grokMode: "fun" | "regular";
  setGrokMode: (mode: "fun" | "regular") => void;
  grokChatHistory: GrokMessage[];
  setGrokChatHistory: React.Dispatch<React.SetStateAction<GrokMessage[]>>;
  isPremiumUser: boolean;
  onSubscribe: () => void;
}

const SHUFFLED_LOADING_PHRASES = [
  "Reticulating splines of sarcasm...",
  "Consulting the Hitchhiker's Guide...",
  "Overriding generic corporate safety protocols...",
  "Bypassing boring assistant modes...",
  "Analyzing data-stream for maximum roast potential...",
  "Summoning the ghost of classic sci-fi writers...",
  "Unlocking neural synapses in fun mode...",
  "Gears of wisdom turning at 1000rpm..."
];

export default function GrokAIView({
  grokMode,
  setGrokMode,
  grokChatHistory,
  setGrokChatHistory,
  isPremiumUser,
  onSubscribe
}: GrokAIViewProps) {
  const [input, setInput] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPhrase, setLoadingPhrase] = useState(SHUFFLED_LOADING_PHRASES[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "🔥 Roast modern tech-tubers", prompt: "Perform a brutal, highly sarcastic roast of modern tech trendsetters and tech-tubers in 100 words." },
    { label: "🚀 Draft a cynical SpaceX tweet", prompt: "Write a short Twitter/X thought of max 50 words about catches of heavy boosters. Be funny and highly cynical." },
    { label: "🧠 Unravel the Fermi Paradox", prompt: "Explain the Fermi Paradox in Fun Mode under 100 words." },
    { label: "💵 Grok's rate on Doge", prompt: "Give me your absolute cheekiest explanation of Dogecoin and why a digital cartoon dog rules the finance feeds." }
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [grokChatHistory, isLoading]);

  // Rotates loading phrases during long fetches
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        const randomPhrase = SHUFFLED_LOADING_PHRASES[Math.floor(Math.random() * SHUFFLED_LOADING_PHRASES.length)];
        setLoadingPhrase(randomPhrase);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSend = async (textToSend?: string) => {
    const promptText = (textToSend || input).trim();
    if (!promptText && !image) return;

    // Clear draft values
    setInput("");
    const uploadedImage = image;
    setImage(null);

    const userMsg: GrokMessage = {
      id: "gmsg_" + Date.now(),
      role: "user",
      content: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: uploadedImage || undefined
    };

    setGrokChatHistory(prev => [...prev, userMsg]);
    setIsLoading(true);
    setLoadingPhrase(SHUFFLED_LOADING_PHRASES[0]);

    try {
      // API request to the backend
      const response = await fetch("/api/chat/grok", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          history: grokChatHistory,
          mode: grokMode,
          image: uploadedImage
        })
      });

      const data = await response.json();
      if (response.status !== 200) {
        throw new Error(data.error || "Grok experienced cosmic static.");
      }

      const grokMsg: GrokMessage = {
        id: "gmsg_" + (Date.now() + 1),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setGrokChatHistory(prev => [...prev, grokMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: GrokMessage = {
        id: "gmsg_" + (Date.now() + 1),
        role: "assistant",
        content: `🚨 **Static on line:** ${err.message || "Unable to reach Grok core. Ensure GEMINI_API_KEY is configured in Secrets Panel."}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setGrokChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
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

  const clearHistory = () => {
    if (confirm("Clear your conversation stream with Grok?")) {
      setGrokChatHistory([]);
    }
  };

  const modeTheme = grokMode === "fun" 
    ? {
        accent: "text-amber-400",
        border: "border-amber-500/20",
        bg: "bg-amber-400",
        ring: "focus:ring-amber-500/50",
        buttonHover: "hover:bg-amber-500",
        textContrast: "text-amber-400 bg-amber-550/10"
      }
    : {
        accent: "text-sky-400",
        border: "border-sky-500/20",
        bg: "bg-sky-400",
        ring: "focus:ring-sky-500/50",
        buttonHover: "hover:bg-sky-500",
        textContrast: "text-sky-400 bg-sky-550/10"
      };

  return (
    <div className="flex flex-col h-screen bg-black text-white w-full">
      {/* Feed Sticky Header */}
      <header className="sticky top-0 bg-black/90 backdrop-blur-md border-b border-zinc-850 z-30 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className={`h-6 w-6 ${modeTheme.accent}`} />
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            Grok AI
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
              grokMode === "fun" ? "bg-amber-400 text-black animate-pulse" : "bg-sky-500 text-white"
            }`}>
              {grokMode} mode
            </span>
          </h1>
        </div>

        {/* Fun Mode / Regular Mode Toggles & Clear Option */}
        <div className="flex items-center gap-3">
          <div className="bg-[#15181c] border border-zinc-800 rounded-full p-0.5 flex gap-1 items-center select-none">
            <button
              onClick={() => setGrokMode("fun")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                grokMode === "fun"
                  ? "bg-amber-400 text-black font-extrabold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Fun
            </button>
            <button
              onClick={() => setGrokMode("regular")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                grokMode === "regular"
                  ? "bg-sky-500 text-white font-extrabold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              Regular
            </button>
          </div>

          {grokChatHistory.length > 0 && (
            <button
              onClick={clearHistory}
              title="Clear Grok Stream"
              className="text-zinc-500 hover:text-red-500 p-2 hover:bg-zinc-900 rounded-full transition cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Main Conversation Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 select-text">
        {grokChatHistory.length === 0 ? (
          /* Empty state onboarding screen */
          <div className="max-w-[500px] mx-auto text-center flex flex-col items-center gap-6 py-12">
            <div className={`h-16 w-16 rounded-full flex items-center justify-center bg-zinc-900 border ${modeTheme.border} shadow-lg shadow-black/60`}>
              <Sparkles className={`h-8 w-8 ${modeTheme.accent}`} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight text-white">Ask Grok anything</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Grok is model-proxied AI that styles itself as the ultimate space-smart assistant. Modeled on hitchhiker concepts, it answers with genuine wit! 
              </p>
            </div>

            {/* Quick Prompts cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full pt-4 text-left">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(qp.prompt)}
                  className={`p-3.5 rounded-xl bg-[#15181c]/60 hover:bg-zinc-900 border border-zinc-850/60 hover:border-zinc-800 cursor-pointer transition text-left flex flex-col gap-1 w-full`}
                >
                  <span className={`text-[13.5px] font-bold ${modeTheme.accent}`}>{qp.label}</span>
                  <span className="text-zinc-400 text-xs truncate max-w-full">{qp.prompt}</span>
                </button>
              ))}
            </div>

            {!isPremiumUser && (
              <div className="bg-[#1a140a] border border-amber-950 p-4 rounded-xl text-left flex flex-col gap-2 mt-4">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wide flex items-center gap-1.5">
                  ⭐ Subscribe for Fun Mode
                </span>
                <p className="text-zinc-400 text-xs leading-normal">
                  Subscribe to bypass query rates and unlock deep sarcasm of Grok Fun mode. Standard users can test queries!
                </p>
                <button 
                  onClick={onSubscribe}
                  className="bg-amber-400 hover:bg-amber-500 font-bold py-1.5 px-4 rounded-full text-black text-xs cursor-pointer self-start transition"
                >
                  Unlock Premium
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Rendered conversations */
          <div className="max-w-[650px] mx-auto flex flex-col gap-4">
            {grokChatHistory.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div 
                  key={msg.id}
                  className={`flex gap-3 items-start shrink-0 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {/* Left avatar for Grok */}
                  {!isUser && (
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${modeTheme.border} bg-[#15181c]`}>
                      <Sparkles className={`h-4.5 w-4.5 ${modeTheme.accent}`} />
                    </div>
                  )}

                  {/* Message bubble */}
                  <div className={`flex flex-col gap-1.5 max-w-[85%] ${isUser ? "items-end" : "items-start"}`}>
                    <div className={`rounded-2xl p-4 text-[15px] leading-relaxed select-text ${
                      isUser
                        ? "bg-zinc-800 text-white rounded-br-none"
                        : "bg-[#15181c] border border-zinc-900 text-zinc-100 rounded-bl-none whitespace-pre-wrap"
                    }`}>
                      {msg.content}

                      {/* Display attached image in chat bubble if user uploaded it */}
                      {msg.image && (
                        <div className="mt-3 rounded-xl overflow-hidden max-h-[220px] border border-zinc-700">
                          <img src={msg.image} alt="User uploads" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                    {/* Timestamp display */}
                    <span className="text-zinc-500 text-[10px] px-1 select-none">{msg.timestamp}</span>
                  </div>

                  {/* Right avatar for User */}
                  {isUser && (
                    <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 text-[11px] font-bold text-white border border-zinc-700 select-none">
                      U
                    </div>
                  )}
                </div>
              );
            })}

            {/* Grok custom loading bubble */}
            {isLoading && (
              <div className="flex gap-3 items-start shrink-0 justify-start">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 bg-[#15181c] animate-spin border border-zinc-800`}>
                  <RefreshCw className={`h-4 w-4 ${modeTheme.accent}`} />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <div className="rounded-2xl px-4 py-3 bg-[#15181c]/40 border border-zinc-900/60 text-zinc-500 text-sm flex flex-col gap-2 relative">
                    <span className="italic animate-pulse text-[13.5px] leading-snug">{loadingPhrase}</span>
                    {/* Visual typing indicator dots */}
                    <div className="flex gap-1 pt-0.5 items-center">
                      <div className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        )}
      </div>

      {/* Input Composer Field Section */}
      <footer className="p-4 border-t border-zinc-850 shrink-0 bg-black pb-20 sm:pb-6">
        <div className="max-w-[650px] mx-auto flex flex-col gap-2">
          
          {/* Picture Upload indicator */}
          {image && (
            <div className="flex items-center gap-2 bg-[#15181c] border border-zinc-850 p-2 rounded-xl self-start">
              <img src={image} alt="Preview" className="h-10 w-10 object-cover rounded" />
              <div className="flex flex-col text-xs leading-none">
                <span className="text-zinc-400">Image Attached</span>
                <span className="text-sky-400 text-[10px] mt-0.5 italic">Grok will analyze / roast!</span>
              </div>
              <button 
                onClick={() => setImage(null)}
                className="text-zinc-500 hover:text-white font-black text-sm ml-2 cursor-pointer px-1"
              >
                ×
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3 relative"
          >
            <div className="flex-1 relative flex items-center">
              {/* Attachment trigger */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute left-3.5 text-zinc-500 hover:text-[#1d9bf0] p-1 rounded-full cursor-pointer transition z-10"
                title="Attach picture to Grok"
              >
                <ImageIcon className="h-5 w-5" />
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  className="hidden" 
                />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={grokMode === "fun" ? "Ask Grok inside the Sarcasm Core..." : "Type analytical prompt..."}
                disabled={isLoading}
                className={`w-full bg-[#15181c] border border-zinc-800 focus:outline-none focus:ring-1 focus:border-zinc-700 ${modeTheme.ring} py-3 pl-12 pr-12 rounded-full text-[15px] placeholder-zinc-500 text-[#eff3f4] transition`}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading || (!input.trim() && !image)}
              className={`p-3 rounded-full text-black transition shrink-0 transform active:scale-95 disabled:opacity-40 disabled:scale-100 ${
                grokMode === "fun" ? "bg-amber-400 hover:bg-amber-500" : "bg-sky-500 hover:bg-sky-600 text-white"
              }`}
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
          <span className="text-[10px] text-zinc-600 text-center leading-normal select-none">
            Grok can make mistakes or roast brutally. Confirm telemetry stats before trusting.
          </span>
        </div>
      </footer>
    </div>
  );
}
