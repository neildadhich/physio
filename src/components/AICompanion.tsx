import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Mic,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";

type Speaker = "ai" | "user";

interface Message {
  id: string;
  speaker: Speaker;
  text: string;
}

interface AICompanionProps {
  onProgressBoost?: (boost: number) => void;
}

const aiScript = [
  "Hey there! Quick voice check-in – how has your knee felt since the last session?",
  "Thanks for sharing. Were there any exercises that felt tougher or caused discomfort today?",
  "Noted. On a scale from 1-10, how confident did you feel moving around today?",
  "Amazing, I’ll log that and tune your plan. Keep up the steady work!",
];

const PROGRESS_BOOST = 3;

export function AICompanion({ onProgressBoost }: AICompanionProps) {
  const [isActive, setIsActive] = useState(false);
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showBoostTick, setShowBoostTick] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const aiResponseTimeoutRef = useRef<number | null>(null);

  const hasStarted = messages.length > 0;
  const conversationComplete = step >= aiScript.length - 1 && showBoostTick;

  const clearAiResponseTimeout = () => {
    if (aiResponseTimeoutRef.current !== null) {
      window.clearTimeout(aiResponseTimeoutRef.current);
      aiResponseTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    if (!isActive || hasStarted) return;

    const firstMessage: Message = {
      id: "ai-0",
      speaker: "ai",
      text: aiScript[0],
    };

    setMessages([firstMessage]);
  }, [isActive, hasStarted]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!isActive || conversationComplete) return;
    if (!textareaRef.current) return;
    textareaRef.current.focus();
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [isActive, conversationComplete]);

  useEffect(() => {
    if (!conversationComplete) return;

    const timeout = window.setTimeout(() => setShowBoostTick(false), 3500);

    return () => window.clearTimeout(timeout);
  }, [conversationComplete]);

  useEffect(() => {
    return () => {
      clearAiResponseTimeout();
    };
  }, []);

  const handleStart = () => {
    resetConversation();
    setIsActive(true);
    setShowBoostTick(false);
  };

  const handleClose = () => {
    resetConversation();
    setIsActive(false);
  };

  const resetConversation = () => {
    clearAiResponseTimeout();
    setStep(0);
    setMessages([]);
    setInput("");
    setShowBoostTick(false);
  };

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      speaker: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const nextStep = Math.min(step + 1, aiScript.length - 1);

    clearAiResponseTimeout();

    aiResponseTimeoutRef.current = window.setTimeout(() => {
      const aiMessage: Message = {
        id: `ai-${nextStep}`,
        speaker: "ai",
        text: aiScript[nextStep],
      };

      setMessages((prev) => [...prev, aiMessage]);
      setStep(nextStep);
      aiResponseTimeoutRef.current = null;

      if (nextStep === aiScript.length - 1) {
        setShowBoostTick(true);
        onProgressBoost?.(PROGRESS_BOOST);
      }
    }, 500);
  };

  const handleInputResize = () => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  };

  const badgeLabel = useMemo(() => {
    if (conversationComplete) {
      return "Progress boosted";
    }
    if (isActive) {
      return "Live check-in";
    }
    return "Voice companion";
  }, [conversationComplete, isActive]);

  return (
    <>
      <Card className="flex items-center justify-between rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-xs font-medium text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
            {badgeLabel}
          </div>
          <h2 className="text-lg font-semibold leading-tight text-slate-900">RecoverAI voice check-in</h2>
          <p className="text-sm text-slate-600">
            Tap to open a chat-style check-in and log how your knee feels.
          </p>
        </div>
        <Button size="sm" className="gap-2 rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-500" onClick={handleStart}>
          <Mic className="h-4 w-4" />
          Start check-in
        </Button>
      </Card>

      {isActive && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/70 px-4 pb-6 backdrop-blur-sm sm:items-center sm:px-6">
          <div className="w-full max-w-md overflow-hidden rounded-4xl bg-gradient-to-br from-white to-slate-50 shadow-2xl shadow-blue-900/30">
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-6 py-4 backdrop-blur">
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Live voice check-in
                </p>
                <h3 className="text-lg font-semibold text-slate-900">RecoverAI conversation</h3>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClose} className="text-slate-500 hover:text-slate-700">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4 bg-gradient-to-b from-transparent via-white/60 to-white px-6 py-5">
              <div
                ref={scrollRef}
                className="space-y-3 overflow-y-auto rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-inner"
                style={{ maxHeight: "260px" }}
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.speaker === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-3xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                        message.speaker === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-700"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>

              {!conversationComplete && (
                <div className="space-y-2">
                  <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(event) => {
                      setInput(event.target.value);
                      handleInputResize();
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        handleSubmit();
                      }
                    }}
                    placeholder="Tell RecoverAI how things felt today..."
                    className="min-h-[60px] resize-none"
                  />
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      Press enter to send
                    </span>
                    <Button size="sm" onClick={handleSubmit} disabled={!input.trim()}>
                      Reply
                    </Button>
                  </div>
                </div>
              )}

              {conversationComplete && (
                <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-600">
                  RecoverAI logged your update and nudged recovery progress by {PROGRESS_BOOST}%.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
