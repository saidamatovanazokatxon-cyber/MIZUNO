import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, User, RefreshCw, MessageSquare } from 'lucide-react';
import { Message } from '../types';

export default function AIConsultant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Salom! Men Mizuno Runbird AI aqlli maslahatchisiman. Sizga sport turingiz, oyoq tuzilishingiz yoki o'lchamingizga mos keladigan mukammal Mizuno krossovkasini tanlashda yordam beraman! Bizning do'konda Yugurish, Voleybol, Futbol va Tennis uchun original Mizuno modellari mavjud.\n\nQanday savolingiz bor?",
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions in Uzbek
  const PRESETS = [
    "Yugurish uchun qaysi model eng yaxshi?",
    "Voleybol poyabzali qanday barqarorlik beradi?",
    "Futbol butsasi (Morelia Neo IV) materiallari qanday?",
    "Mizuno Wave texnologiyasi nima?",
    "Kortda o'ynash uchun qaysi poyabzal mos keladi?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(7),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Gather conversation context to send to API
      const conversationContext = [...messages, userMsg];

      const res = await fetch('/api/consultant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: conversationContext })
      });

      if (!res.ok) {
        throw new Error('API server xatoligi yuz berdi');
      }

      const data = await res.json();

      const assistantMsg: Message = {
        id: Math.random().toString(36).substring(7),
        sender: 'assistant',
        text: data.text || 'Kechirasiz, javob olishda muammo yuz berdi. Iltimos, qaytadan urinib ko\'ring.',
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = {
        id: Math.random().toString(36).substring(7),
        sender: 'assistant',
        text: 'Aloqada uzilish yuz berdi. Iltimos, internet aloqasini tekshiring va yana xabar yuborib ko\'ring.',
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-consultant-container" className="max-w-4xl mx-auto px-4 py-8 animate-fade-in text-slate-800 h-[calc(100vh-14rem)] min-h-[500px] flex flex-col">
      {/* Header section of the chat */}
      <div className="bg-white border border-slate-100 rounded-t-3xl p-5 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3.5">
          <div className="bg-blue-600 p-2.5 rounded-2xl shadow-sm animate-pulse">
            <Sparkles className="w-5 h-5 text-white stroke-[2]" />
          </div>
          <div>
            <h2 className="font-black text-mizuno-navy text-base">Mizuno Runbird AI</h2>
            <p className="text-[10px] text-emerald-600 font-bold tracking-wider uppercase flex items-center mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block mr-1.5 animate-ping" />
              Aqlli Maslahatchi • Online
            </p>
          </div>
        </div>

        {/* Clear/Reset button */}
        <button
          onClick={() => {
            if (confirm('Suhbatni tozalashni xohlaysizmi?')) {
              setMessages([
                {
                  id: 'welcome',
                  sender: 'assistant',
                  text: "Suhbat muvaffaqiyatli yangilandi! Mizuno krossovkalari bo'yicha qanday maslahat bera olaman?",
                  timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
                }
              ]);
            }
          }}
          className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-100 hover:border-slate-200 rounded-xl transition-all active:scale-95 cursor-pointer"
          title="Suhbatni tozalash"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main chat messages scrolling view */}
      <div className="bg-slate-50/50 border-x border-b border-slate-100 flex-grow overflow-y-auto p-5 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start max-w-[85%] space-x-3 ${
              msg.sender === 'user' ? 'ml-auto space-x-reverse flex-row-reverse' : ''
            }`}
          >
            {/* Avatar icon */}
            <div className={`p-2 rounded-xl shrink-0 border ${
              msg.sender === 'user' 
                ? 'bg-blue-50 border-blue-100 text-blue-600' 
                : 'bg-indigo-50 border-indigo-100 text-indigo-600'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            </div>

            {/* Message bubble */}
            <div className="flex flex-col">
              <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none font-bold shadow-xs'
                  : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-xs'
              }`}>
                {msg.text}
              </div>
              <span className={`text-[10px] text-slate-400 font-bold mt-1 ${
                msg.sender === 'user' ? 'text-right' : 'text-left'
              }`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Loading typing bubble */}
        {isLoading && (
          <div className="flex items-start max-w-[80%] space-x-3">
            <div className="bg-indigo-50 border border-indigo-100 text-indigo-600 p-2 rounded-xl">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center space-x-1.5 shadow-xs">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested question presets / bottom input action */}
      <div className="bg-white border-x border-b border-slate-100 rounded-b-3xl p-4 sm:p-5 shadow-xs space-y-4">
        {/* Preset suggestions list */}
        {messages.length === 1 && (
          <div className="space-y-2 animate-fade-in">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-blue-500" />
              Tezkor savollar:
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(preset)}
                  disabled={isLoading}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold transition-all text-left truncate max-w-full cursor-pointer shadow-xs"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center space-x-3"
        >
          <input
            type="text"
            placeholder="Mizuno krossovkalari bo'yicha savolingizni yozing..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-grow bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 py-3.5 px-4.5 rounded-2xl text-sm placeholder-slate-400 text-slate-800 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className={`p-3.5 rounded-2xl flex items-center justify-center transition-all ${
              inputValue.trim() && !isLoading
                ? 'bg-mizuno-navy hover:bg-blue-900 text-white shadow-sm active:scale-95 cursor-pointer'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
