import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  RotateCcw,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { AppContent, SheetRow, ChatMessage } from '../types';
import { getSupportReply } from '../services/supportChatService';

interface AIChatProps {
  data: SheetRow[];
  content?: AppContent;
}

interface PageChatMessage extends ChatMessage {
  isError?: boolean;
}

const STARTER_QUESTIONS = [
  'Our services',
  'Office location',
  'Request a quote',
  'Business hours',
];

const INITIAL_GREETING = 'Hello! How can we help you today?';

const AIChat: React.FC<AIChatProps> = ({ data, content }) => {
  const [messages, setMessages] = useState<PageChatMessage[]>([
    { role: 'model', text: INITIAL_GREETING },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    if (!textToSend) setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setIsLoading(true);

    setTimeout(() => {
      const reply = getSupportReply(query, content, data);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
      setIsLoading(false);
    }, 220);
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: INITIAL_GREETING }]);
    setInput('');
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');

  return (
    <div className="max-w-3xl mx-auto page-enter">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-[calc(100dvh-10.5rem)] min-h-[420px] max-h-[680px] overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
              <MessageSquare size={16} />
            </div>
            <h1 className="text-sm sm:text-base font-bold truncate">
              Nkaisosela Support
            </h1>
          </div>
          <button
            type="button"
            onClick={clearChat}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors shrink-0"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-3 bg-slate-50 overscroll-contain"
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-xl text-sm leading-relaxed break-words ${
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
            <div className="flex flex-wrap gap-2 pt-1">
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

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 sm:p-4 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-base sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-500 transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="h-10 px-4 bg-indigo-600 text-white rounded-lg font-semibold text-sm hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1.5 shrink-0"
          >
            <Send size={16} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChat;
