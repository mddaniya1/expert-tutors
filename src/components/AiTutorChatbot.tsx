import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/tutoringData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AiTutorChatbotProps {
  onBookDemo: () => void;
  context?: {
    level?: string;
    subject?: string;
    mode?: 'home' | 'online';
  };
}

const STARTER_PROMPTS = [
  'How does the free demo class work?',
  'Which Karachi areas do you cover?',
  'Explain O Level quadratic equations',
  'Tips for A Level Physics past papers',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Assalam-o-Alaikum! I am the Expert Tutors Karachi AI Study & Tuition Assistant. Ask me a study question (O/A Level, IGCSE, Matric, Inter, ACCA, IELTS) or ask about our home and online tutors in Karachi.',
};

export function AiTutorChatbot({ onBookDemo, context }: AiTutorChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    setErrorMsg('');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/tutor-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          context,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(
          data.error || 'Unable to reach the AI tutor right now. Please try again.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the AI tutor right now. Please try again.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setErrorMsg('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat Drawer Panel */}
      {isOpen && (
        <section
          aria-label="AI Tutors Chatbot"
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[74vh] bg-[#FAF6EC] border-2 border-[#17213F] rounded-2xl shadow-ink-md flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#17213F] text-[#FAF6EC] px-4 py-3 flex items-center justify-between gap-3 border-b-2 border-[#121A33]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FFE45C] text-[#17213F] border border-[#FAF6EC] shrink-0">
                <BookOpen className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-serif text-base leading-tight truncate">
                  AI Study &amp; Tuition Tutor
                </div>
                <div className="font-mono text-[11px] text-[#A8B0C8] truncate">
                  Expert Tutors Karachi
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Start new chat"
                aria-label="Start new chat"
                className="w-8 h-8 rounded-lg border border-[#FAF6EC]/25 bg-[#1C2647] text-[#FAF6EC] hover:border-[#FFE45C] hover:text-[#FFE45C] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close AI tutor chat"
                aria-label="Close AI tutor chat"
                className="w-8 h-8 rounded-lg border border-[#FAF6EC]/25 bg-[#1C2647] text-[#FAF6EC] hover:border-[#FFE45C] hover:text-[#FFE45C] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Ruled Paper Message Feed */}
          <div
            ref={scrollRef}
            className="paper-ruled flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#17213F] text-[#FAF6EC] border-2 border-[#17213F]'
                        : 'bg-white text-[#17213F] border-2 border-[#17213F] shadow-[0_2px_0_0_#17213F]'
                    }`}
                  >
                    {!isUser && (
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#2D55D1] mb-1">
                        AI Tutor
                      </div>
                    )}
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* Starter Suggestions (shown before first user question) */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5372]">
                  Try asking:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-xs font-medium px-3 py-1.5 rounded-xl bg-[#FFF3B0] text-[#17213F] border border-[#17213F] hover:bg-[#FFE45C] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-[#17213F] rounded-2xl px-3.5 py-2.5 text-xs font-mono text-[#4A5372] shadow-[0_2px_0_0_#17213F]">
                  Writing answer...
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="bg-[#F3B6AE]/40 border border-[#C43A28] rounded-xl px-3.5 py-2.5 text-xs text-[#17213F]"
              >
                {errorMsg}
              </div>
            )}
          </div>

          {/* Footer Input + Book Free Demo Shortcut */}
          <div className="bg-white border-t-2 border-[#17213F] p-3 space-y-2">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a subject or tuition question..."
                disabled={loading}
                aria-label="Ask the AI tutor a question"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FAF6EC] border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFE45C] text-[#17213F] border-2 border-[#17213F] shadow-[0_2px_0_0_#17213F] hover:bg-[#FFF3B0] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[11px] font-mono text-[#4A5372] px-0.5">
              <span>Want a live 1-to-1 teacher?</span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onBookDemo();
                }}
                className="text-[#2D55D1] font-semibold hover:underline cursor-pointer"
              >
                Book free demo →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Bottom-Right Floating Action Dock (AI Tutor + WhatsApp) */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close AI Tutor Chat' : 'Open AI Tutors Chatbot'}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FFE45C] text-[#17213F] border-2 border-[#17213F] shadow-ink-sm hover:bg-[#FFF3B0] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
        >
          <BookOpen className="w-4 h-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
          <span>{isOpen ? 'Close AI Tutor' : 'AI Tutor'}</span>
        </button>

        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with Expert Tutors Karachi on WhatsApp (${CONTACT_INFO.phoneDisplay})`}
          title={`WhatsApp ${CONTACT_INFO.phoneDisplay}`}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#CFE7D6] text-[#17213F] border-2 border-[#17213F] shadow-ink-sm hover:bg-[#FFE45C] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 font-semibold text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
        >
          <MessageCircle className="w-5 h-5 shrink-0 stroke-[2.2]" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
