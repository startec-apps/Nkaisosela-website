import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Maximize2,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppContent, ChatMessage } from '../types';
import { getSupportReply } from '../services/supportChatService';

interface ChatWidgetProps {
  content: AppContent;
}

interface WidgetMessage extends ChatMessage {
  isError?: boolean;
}

const STARTER_QUESTIONS = [
  'Our services',
  'Office location',
  'Request a quote',
];

const INITIAL_GREETING = 'Hello! How can we help you today?';

const ChatWidget: React.FC<ChatWidgetProps> = ({ content }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<WidgetMessage[]>([
    { role: 'model', text: INITIAL_GREETING },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hiddenRoutes = ['/chat'];
  const shouldHide = hiddenRoutes.some(
    (route) => location.pathname === route || location.pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (shouldHide) return null;

  const sendMessage = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    if (!textToSend) setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setIsLoading(true);

    setTimeout(() => {
      const reply = getSupportReply(query, content);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
      setIsLoading(false);
    }, 220);
  };

  const resetChat = () => {
    setMessages([{ role: 'model', text: INITIAL_GREETING }]);
    setInput('');
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');

  return (
    <>
      {/* Responsive Chat Panel: full-screen on mobile, compact floating drawer on tablet/desktop */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Customer Support Chat"
          className="fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-5 z-[1200] w-full h-[100dvh] sm:w-[370px] md:w-[390px] sm:h-[min(500px,calc(100dvh-6.5rem))] bg-white sm:border sm:border-slate-200 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in sm:slide-in-from-bottom-4 duration-200"
        >
          {/* Compact Header */}
          <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
                <MessageSquare size={16} />
              </div>
              <h3 className="text-sm font-bold truncate">Nkaisosela Support</h3>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                aria-label="New conversation"
                title="Reset"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <RotateCcw size={15} />
              </button>
              <Link
                to="/chat"
                onClick={() => setIsOpen(false)}
                aria-label="Open full-page chat"
                title="Expand"
                className="hidden sm:inline-flex p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Maximize2 size={15} />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 sm:p-4 space-y-3 bg-slate-50 overscroll-contain"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed break-words ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : msg.isError
                      ? 'bg-rose-50 text-rose-800 border border-rose-200 rounded-bl-sm flex items-start gap-2'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {msg.isError && (
                    <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1.5 min-w-0">
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {!hasUserMessages && !isLoading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-xs font-medium px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:border-indigo-400 hover:text-indigo-700 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 px-3.5 py-2.5 rounded-xl rounded-bl-sm shadow-xs">
                  <div className="flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Compact Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 sm:p-3 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-base sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="h-10 w-10 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button (hidden on mobile while chat is fullscreen) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
        className={`${
          isOpen ? 'hidden sm:flex' : 'flex'
        } fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[950] h-11 sm:h-12 px-4 bg-slate-900 hover:bg-indigo-600 text-white rounded-full shadow-xl border border-white/10 transition-all duration-200 items-center gap-2 active:scale-95`}
      >
        {isOpen ? (
          <>
            <X size={18} />
            <span className="text-sm font-semibold">Close</span>
          </>
        ) : (
          <>
            <MessageSquare size={18} />
            <span className="text-sm font-semibold">Chat</span>
          </>
        )}
      </button>
    </>
  );
};

export default ChatWidget;
