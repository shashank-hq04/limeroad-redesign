import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  PhoneCall, 
  Mail, 
  Building, 
  CheckCircle2, 
  FileQuestion, 
  Truck, 
  RotateCcw, 
  CreditCard, 
  ShieldCheck,
  Send
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';
import { FAQItem } from '../types';

export const HelpCenterPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-01');

  // Contact form state
  const [contactSubject, setContactSubject] = useState('');
  const [contactOrderId, setContactOrderId] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState<string | null>(null);

  const categories = ['All', 'Orders', 'Delivery', 'Returns', 'Payments', 'Sizes', 'Playlists', 'V-Mart'];

  const filteredFaqs = FAQ_ITEMS.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesQuery = !searchQuery.trim() || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const fakeTicket = `LR-TCK-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketSubmitted(fakeTicket);
    setContactSubject('');
    setContactOrderId('');
    setContactMessage('');
  };

  return (
    <div className="min-vh-screen bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-zinc-100 py-10 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-stone-500 dark:text-zinc-400 mb-6 space-x-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-stone-900 dark:text-zinc-200 font-medium">Customer Support & FAQs</span>
        </nav>

        {/* Hero Banner */}
        <div className="bg-gradient-to-br from-rose-600 via-rose-500 to-amber-600 dark:from-zinc-900 dark:to-zinc-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-10 relative overflow-hidden">
          <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md mb-4 text-white">
              <HelpCircle className="w-3.5 h-3.5" />
              24/7 Dedicated Fashion Support
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-white mb-3">
              How can we assist you today?
            </h1>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
              Search answers for shipping, easy 7-day returns, sizing advice, scrapbook playlists, or V-Mart retail click & collect.
            </p>

            {/* Quick Search Bar */}
            <div className="relative">
              <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Ask a question (e.g., How do returns work? Size guide?)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-stone-900 text-sm placeholder-stone-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-stone-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary dark:text-rose-400 flex items-center justify-center flex-shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900 dark:text-white">Customer Helpline</h4>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">+91 124 6683700</p>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">9 AM – 8 PM (Mon-Sat)</span>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-stone-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900 dark:text-white">WhatsApp Care</h4>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">Instant live chat response</p>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Average reply &lt; 2 min</span>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-stone-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900 dark:text-white">V-Mart Store Hubs</h4>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">In-person returns & trial</p>
              <Link to="/stores" className="text-[10px] text-primary dark:text-rose-400 font-semibold hover:underline">
                Find Nearest Store →
              </Link>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-100 dark:border-zinc-800 gap-4">
            <div>
              <h2 className="text-xl font-display font-semibold text-stone-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                Clear guidelines on orders, delivery, sizing, and V-Mart retail benefits.
              </p>
            </div>

            {/* Category pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-400 hover:text-stone-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion list */}
          <div className="divide-y divide-stone-100 dark:divide-zinc-800 pt-2">
            {filteredFaqs.length === 0 ? (
              <div className="py-12 text-center">
                <FileQuestion className="w-10 h-10 mx-auto text-stone-300 dark:text-zinc-600 mb-2" />
                <p className="text-sm font-semibold text-stone-700 dark:text-zinc-300">No matching questions found</p>
                <p className="text-xs text-stone-500 mt-1">Try searching for keywords like "return", "size", or "delivery".</p>
              </div>
            ) : (
              filteredFaqs.map(faq => {
                const isOpen = expandedFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4">
                    <button
                      onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between text-left gap-4 group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 dark:bg-zinc-800 text-stone-500 dark:text-zinc-400">
                          {faq.category}
                        </span>
                        <span className="text-sm font-semibold text-stone-800 dark:text-zinc-100 group-hover:text-primary transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <div className="text-stone-400 group-hover:text-stone-700 dark:group-hover:text-zinc-200 flex-shrink-0">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>
                    {isOpen && (
                      <div className="mt-3 pl-12 text-xs leading-relaxed text-stone-600 dark:text-zinc-300 transition-all">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Support Inquiry Form */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm">
          <div className="max-w-2xl">
            <h3 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-2">
              Send an Inquiry to LimeRoad Concierge
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400 mb-6">
              Our fashion specialists respond to all tickets within 2 business hours.
            </p>

            {ticketSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  Ticket Submitted Successfully!
                </h4>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1">
                  Your reference ID is <span className="font-mono font-bold">{ticketSubmitted}</span>. A confirmation has been logged.
                </p>
                <button
                  onClick={() => setTicketSubmitted(null)}
                  className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1">
                      Subject / Topic *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Size exchange inquiry"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1">
                      Related Order ID (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., LR-84920"
                      value={contactOrderId}
                      onChange={(e) => setContactOrderId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1">
                    Describe your question or issue *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details about your query..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-all flex items-center gap-2 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
