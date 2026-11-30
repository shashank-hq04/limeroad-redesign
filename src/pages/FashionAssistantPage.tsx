import React, { useState } from 'react';
import { Bot, Sparkles, Send, ArrowRight, ShoppingBag, Music2, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';
import { Product } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  recommendedProducts?: Product[];
}

export const FashionAssistantPage: React.FC = () => {
  const { products } = useShop();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-01',
      sender: 'assistant',
      text: "Hello! I'm **LimeStylist**, your personal AI fashion assistant. Tell me what event you're dressing for, your preferred budget, or the vibe you want to pull off. (For example: *'Wedding guest outfit under ₹2,500'* or *'Casual Friday college fits'*)."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'Wedding guest outfit under ₹2,500',
    'College casual fits with sneakers under ₹1,500',
    'Minimalist boardroom workwear',
    'Festive kurta with bite-free juttis'
  ];

  const handleQuery = (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const q = queryText.toLowerCase();

      // Extract budget ceiling if stated
      let maxBudget = 10000;
      const budgetMatch = q.match(/under\s*₹?\s*(\d+)/i) || q.match(/₹?\s*(\d+)/i);
      if (budgetMatch && parseInt(budgetMatch[1]) > 500) {
        maxBudget = parseInt(budgetMatch[1]);
      }

      // Filter catalog
      let matched = products.filter((p) => p.price <= maxBudget);

      let advice = '';

      if (q.includes('wedding') || q.includes('sangeet') || q.includes('reception')) {
        matched = matched.filter(
          (p) =>
            p.occasion === 'wedding' ||
            p.occasion === 'festive' ||
            p.category === 'ethnic' ||
            p.category === 'accessories'
        );
        advice = `For a regal wedding celebration under ₹${maxBudget}, I recommend pairing hand-block silk or mirror-work georgette with artisan Kundan chandbalis and memory-foam padded juttis. Here are the perfect coordinates from our collection:`;
      } else if (q.includes('college') || q.includes('campus') || q.includes('street')) {
        matched = matched.filter(
          (p) =>
            p.occasion === 'college' ||
            p.category === 'footwear' ||
            p.tags.includes('Streetwear') ||
            p.subcategory.includes('Shirts')
        );
        advice = `For campus comfort with streetwear edge under ₹${maxBudget}, here are relaxed slub cotton shirts, vintage wide-leg denims, and chunky walking sneakers that stay stylish all day:`;
      } else if (q.includes('work') || q.includes('boardroom') || q.includes('minimal')) {
        matched = matched.filter(
          (p) =>
            p.occasion === 'work' ||
            p.stylePersona.includes('Minimalist') ||
            p.subcategory.includes('Blazers') ||
            p.subcategory.includes('Trousers')
        );
        advice = `For effortless quiet luxury and boardroom presence, tailored European linen blazers paired with high-waist pleated trousers and a vegan crescent tote provide architectural polish:`;
      } else {
        // Generic smart match
        matched = matched.slice(0, 4);
        advice = `Here are curated stylist picks matching your aesthetic under ₹${maxBudget}:`;
      }

      const assistantMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: advice,
        recommendedProducts: matched.slice(0, 4)
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="bg-linear-to-r from-emerald-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-6 sm:p-10 border border-zinc-800 shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Bot className="w-4 h-4" />
            <span>AI Stylist Engine</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold">LimeStylist Personal Copilot</h1>
          <p className="text-zinc-300 text-xs sm:text-sm font-light">
            Ask any styling, occasion, or budget question. Get instant coordinates from our verified
            catalog.
          </p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
          Try Asking:
        </span>
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleQuery(prompt)}
              className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 font-medium transition-colors shadow-2xs"
            >
              "{prompt}"
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Log */}
      <div className="space-y-6 min-h-[400px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0 text-xs font-bold shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`space-y-4 max-w-2xl ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <div
                className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-zinc-900 dark:bg-emerald-600 text-white rounded-tr-xs'
                    : 'bg-white dark:bg-zinc-850 text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-zinc-700/80 rounded-tl-xs'
                }`}
              >
                {msg.text}
              </div>

              {/* Recommended products attached to assistant message */}
              {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {msg.recommendedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 items-center text-xs text-zinc-400">
            <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 bg-white dark:bg-zinc-850 rounded-2xl border border-zinc-200 dark:border-zinc-700 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce delay-100" />
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce delay-200" />
            </div>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="sticky bottom-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl flex gap-2">
        <input
          type="text"
          placeholder="e.g. Sangeet outfit under ₹2,000 with matching footwear..."
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleQuery(inputQuery);
          }}
          className="flex-1 px-4 py-2 text-xs sm:text-sm focus:outline-none bg-transparent text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500"
        />
        <button
          onClick={() => handleQuery(inputQuery)}
          className="px-5 py-2.5 bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <span>Ask</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
