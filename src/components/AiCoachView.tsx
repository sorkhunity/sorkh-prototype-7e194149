import React, { useState } from 'react';
import { Sparkles, Send, Bot, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';

interface AiCoachViewProps {
  onEarnXp: (amount: number) => void;
}

export const AiCoachView: React.FC<AiCoachViewProps> = ({ onEarnXp }) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: 'سلام ارشیا جان! من مربی هوشمند اسکیت هستم. هر سوالی درباره تعادل، ترمز T-Stop یا حرکات نمایشی داری ازم بپرس! 🛹'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'چطور بدون زمین خوردن ترمز کنم؟',
    'چرا مچ پالم موقع اسکیت کردن درد میگیره؟',
    'چطوری تعادل تک‌پا رو بهتر کنم؟'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = query.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = 'نکته عالی‌ای پرسیدی! برای این کار حتماً زانوها رو خم کن و نگاهت به جلو باشه.';
      if (userMsg.includes('ترمز')) {
        reply = 'برای ترمز T-Stop پای عقب رو عمود بر پای جلو روی زمین بکش و وزن رو روی پای جلو بنداز. حتماً تمرین رو روی چمن یا سطح صاف شروع کن!';
      } else if (userMsg.includes('درد')) {
        reply = 'احتمالاً بندهای اسکیت رو خیلی سفت بستی یا قوزک پات ضعیفه. بین تمرین ۵ دقیقه استراحت کن و مچ‌بند رو چک کن.';
      } else if (userMsg.includes('تعادل')) {
        reply = 'برای تعادل تک‌پا، دست‌ها رو مثل بال هواپیما باز کن و روی پای تکیه گاه کاملاً متمرکز شو.';
      }

      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
      setIsTyping(false);
      onEarnXp?.(20);
    }, 900);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-[#00B4D8] flex items-center justify-center font-bold text-xl">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">مربی هوشمند اسکیت (AI)</h1>
            <p className="text-slate-600 text-sm">پاسخگویی آنی به تمام سوالات تمرینی و تکنیکی شما با جایزه XP</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> هر سوال = ۲۰ امتیاز XP
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[520px]">
        {/* Chat message area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse text-start' : 'text-start'}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-[#1E293B] text-white' : 'bg-[#00B4D8] text-white'
                }`}
              >
                {msg.role === 'user' ? 'ار' : <Bot className="w-5 h-5" />}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#1E293B] text-white rounded-tl-none'
                    : 'bg-slate-100 text-slate-800 rounded-tr-none border border-slate-200/60'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-2 text-slate-600 text-sm italic">
              <Bot className="w-4 h-4 animate-bounce text-[#00B4D8]" /> مربی هوشمند در حال تایپ پاسخ...
            </div>
          )}
        </div>

        {/* Quick prompts */}
        <div className="px-6 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> پیشنهاد سوال:
          </span>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-xs bg-white text-slate-700 border border-slate-200 hover:border-[#00B4D8] hover:text-[#00B4D8] px-3 py-1 rounded-full transition shadow-xs"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input form */}
        <div className="p-4 border-t border-slate-200 bg-white rounded-b-2xl">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3"
          >
            <div className="flex-1 relative">
              <label htmlFor="ai-chat-input" className="sr-only">
                سوال خود را از مربی اسکیت بپرسید
              </label>
              <input
                id="ai-chat-input"
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="سوال خود را درباره ترمز، تعادل یا حرکات نمایشی بپرسید..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-500 focus:outline-none focus:border-[#00B4D8] focus:bg-white transition"
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim()}
              className="bg-[#1E293B] hover:bg-slate-800 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-medium text-sm flex items-center gap-2 transition shrink-0"
              aria-label="ارسال پیام"
            >
              <span>ارسال</span>
              <Send className="w-4 h-4 rotate-180" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
