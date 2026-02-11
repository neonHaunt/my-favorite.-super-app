
import React, { useState, useRef, useEffect } from 'react';
import { User, Message, VenueEvent, MediaEmbed, CommerceItem, Transaction } from '../types';
import { getConciergeResponse } from '../services/geminiService';
import { COLORS } from '../constants';
import { Send, Music, Film, Utensils, Ticket, Sparkles, MapPin, ExternalLink, Globe, Cpu, ShoppingBag, CreditCard, TrendingUp, Search, CheckCircle2, Circle, Check } from 'lucide-react';
import BookingModule from './BookingModule';
import { PaymentHub, UnifiedBasket } from './SuperAppModules';

interface ChatInterfaceProps {
  user: User;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Greetings, ${user.name}. The My Favorite Super-App is now LIVE. Your global commerce, entertainment, and bidding ecosystem is synchronized. How shall we proceed?`,
      timestamp: Date.now(),
      suggestedActions: ["Crawl Dinner Prices", "Sync eBay Watchlist", "Find Live Shows"]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<VenueEvent | null>(null);
  const [basket, setBasket] = useState<CommerceItem[]>([]);
  const [showPaymentHub, setShowPaymentHub] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, basket]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const history = messages.slice(-10).map(m => ({ role: m.role, content: m.content }));
    const aiResponse = await getConciergeResponse(text, history);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse.content,
      timestamp: Date.now(),
      type: aiResponse.type,
      metadata: aiResponse.metadata,
      suggestedActions: aiResponse.suggestedActions
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const renderQuestionUI = (msg: Message) => {
    if (msg.type !== 'question' || !msg.metadata) return null;

    const isBoolean = msg.metadata.questionType === 'boolean';
    
    return (
      <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-deepOrange/20 backdrop-blur-sm">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-deepOrange mb-3">User Input Required</p>
        <div className="flex flex-col gap-2">
          {isBoolean ? (
            <div className="flex gap-3">
              <button 
                onClick={() => handleSend("Yes")} 
                className="flex-1 bg-deepOrange text-royalBlue font-black py-3 rounded-xl flex items-center justify-center gap-2 uppercase text-xs tracking-widest hover:brightness-110 shadow-lg active:scale-95 transition-all"
              >
                <CheckCircle2 size={16}/> Confirm (Yes)
              </button>
              <button 
                onClick={() => handleSend("No")} 
                className="flex-1 bg-royalBlue/60 border border-white/10 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 uppercase text-xs tracking-widest hover:bg-white/10 transition-all active:scale-95"
              >
                <Circle size={16}/> Decline (No)
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {msg.metadata.options?.map((opt, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleSend(opt)} 
                  className="group w-full bg-white/5 hover:bg-deepOrange/20 border border-white/10 hover:border-deepOrange/50 p-4 rounded-xl text-left transition-all flex items-center justify-between"
                >
                  <span className="text-white font-bold text-xs uppercase tracking-widest group-hover:text-deepOrange">{opt}</span>
                  <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center group-hover:border-deepOrange group-hover:bg-deepOrange transition-all">
                    <Check size={12} className="text-royalBlue scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderMediaEmbed = (embed: MediaEmbed, index: number) => (
    <div key={index} className="mt-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
      <iframe 
        src={embed.url} 
        width="100%" 
        height={embed.type === 'youtube' ? '200' : '150'} 
        frameBorder="0" 
        allow="autoplay; clipboard-write; encrypted-media; fullscreen" 
        loading="lazy" 
        className="w-full"
      ></iframe>
    </div>
  );

  return (
    <div className={`flex flex-col h-full bg-deepPurple/20 backdrop-blur-sm rounded-3xl overflow-hidden border transition-all duration-500 shadow-2xl relative ${isTyping ? 'container-glow-active border-deepOrange/60' : 'border-deepOrange/20'}`}>
      
      {showPaymentHub && <PaymentHub onClose={() => setShowPaymentHub(false)} transactions={[]} />}
      {selectedEvent && <BookingModule event={selectedEvent} onClose={() => setSelectedEvent(null)} onConfirm={() => setSelectedEvent(null)} />}

      {/* Header */}
      <div className={`p-4 border-b flex items-center justify-between transition-colors ${isTyping ? 'bg-royalBlue/95 border-deepOrange/50' : 'bg-royalBlue/80 border-deepOrange/30'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full bg-deepOrange flex items-center justify-center text-royalBlue transition-all ${isTyping ? 'glow-active' : 'glow-subtle'}`}>
            <Globe size={28} className={isTyping ? 'animate-spin-slow' : ''} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-white uppercase italic text-lg leading-none">My Favorite AI</h3>
              <div className="bg-green-500 w-2 h-2 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-deepOrange opacity-60">Full-Stack Production Live</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <button onClick={() => setShowPaymentHub(true)} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white/60 hover:text-deepOrange transition-all shadow-lg border border-white/5">
              <CreditCard size={20}/>
           </button>
           <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-deepOrange/30" alt="User" />
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-fixed">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`inline-block p-5 rounded-3xl transition-all relative ${m.role === 'user' ? 'bg-deepOrange text-royalBlue font-bold shadow-lg rounded-tr-none' : 'bg-royalBlue/70 text-white border border-white/10 shadow-2xl rounded-tl-none backdrop-blur-lg'}`}>
                <div className="text-sm leading-relaxed">{m.content}</div>
                
                {m.metadata?.embeds?.map((embed, idx) => renderMediaEmbed(embed, idx))}
                {renderQuestionUI(m)}

                {/* Grounding Metadata Links */}
                {m.metadata?.groundingMetadata?.groundingChunks && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-deepOrange opacity-60 flex items-center gap-1">
                      <Globe size={10}/> Data Citations
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {m.metadata.groundingMetadata.groundingChunks.map((chunk: any, i: number) => (
                        chunk.web && (
                          <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-[9px] bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-1 rounded flex items-center gap-1 text-white/60 hover:text-white transition-all">
                            <ExternalLink size={8}/> {chunk.web.title || 'Live Source'}
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                )}

                {m.metadata?.items && (
                  <div className="grid grid-cols-1 gap-4 mt-6">
                    {m.metadata.items.map(item => (
                      <div key={item.id} className="bg-royal-gradient p-5 rounded-2xl border border-white/10 shadow-xl flex flex-col gap-4 group hover:border-deepOrange transition-all hover:scale-[1.01]">
                         <div className="flex justify-between items-start">
                            <div className="flex gap-3">
                               <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-deepOrange overflow-hidden">
                                  {item.imageUrl ? <img src={item.imageUrl} className="w-full h-full object-cover"/> : <ShoppingBag size={24}/>}
                               </div>
                               <div>
                                  <h4 className="text-md font-black italic tracking-tighter text-white uppercase leading-none mb-1">{item.name}</h4>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] text-white/60 font-black uppercase tracking-widest">{item.platform}</span>
                                    {item.status && <span className="text-[8px] bg-deepOrange/20 text-deepOrange px-1.5 py-0.5 rounded font-black uppercase animate-pulse">{item.status}</span>}
                                  </div>
                               </div>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-black text-white leading-none">${item.price}</p>
                              {item.deliveryTime && <p className="text-[9px] text-green-500 font-bold mt-1 uppercase">{item.deliveryTime}</p>}
                            </div>
                         </div>
                         <div className="flex gap-2">
                            <button onClick={() => setBasket(prev => [...prev, item])} className="flex-1 bg-white/10 hover:bg-white/20 text-white font-black py-2.5 rounded-xl transition-all uppercase text-[10px] tracking-widest border border-white/5">Sync to Basket</button>
                            <a href={item.deepLink} className="bg-deepOrange text-royalBlue font-black py-2.5 px-4 rounded-xl transition-all uppercase text-[10px] tracking-widest flex items-center gap-2"><ExternalLink size={14}/> Checkout</a>
                         </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {m.suggestedActions && (
                <div className="flex flex-wrap gap-2 mt-4 justify-start">
                  {m.suggestedActions.map((action, idx) => (
                    <button key={idx} onClick={() => handleSend(action)} className="text-[10px] px-4 py-2 rounded-full border border-deepOrange/40 text-deepOrange hover:bg-deepOrange hover:text-royalBlue transition-all font-black uppercase tracking-widest bg-royalBlue/40 backdrop-blur-md">
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-royalBlue/40 p-5 rounded-3xl rounded-tl-none border border-deepOrange/30 glow-active text-white text-sm font-bold italic flex flex-col gap-4">
               <div className="flex items-center gap-3">
                 <Search size={20} className="text-deepOrange animate-pulse" />
                 <span className="text-[10px] text-deepOrange font-black uppercase tracking-widest">Real-Time Portal Crawling...</span>
               </div>
            </div>
          </div>
        )}
      </div>

      {/* Basket Overlay */}
      <div className="px-6 absolute bottom-24 left-0 w-full pointer-events-none">
         <div className="pointer-events-auto">
            <UnifiedBasket items={basket} onRemove={(id) => setBasket(b => b.filter(i => i.id !== id))} onCheckout={() => setShowPaymentHub(true)} />
         </div>
      </div>

      {/* Input */}
      <div className={`p-5 transition-all border-t ${isTyping ? 'bg-royalBlue/95 border-deepOrange/60' : 'bg-royalBlue/80 border-deepOrange/30'}`}>
        <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex gap-4 items-center">
          <div className="flex-1 relative">
            <input 
              type="text" value={input} disabled={isTyping} onChange={(e) => setInput(e.target.value)}
              placeholder={isTyping ? "Universal Engine sourcing live data..." : "Order food, track eBay, or find shows..."}
              className={`w-full bg-black/40 border-2 rounded-2xl py-4 px-6 text-white font-bold focus:outline-none focus:ring-4 focus:ring-deepOrange/20 transition-all ${isTyping ? 'border-transparent opacity-50 cursor-not-allowed shadow-none' : 'border-deepOrange/20'}`}
            />
          </div>
          <button type="submit" disabled={isTyping || !input.trim()} className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isTyping || !input.trim() ? 'bg-gray-700' : 'bg-deepOrange text-royalBlue hover:scale-105 active:scale-95'}`}>
            <Send size={24} />
          </button>
        </form>
        <div className="flex justify-center gap-8 mt-6 opacity-40">
           <button onClick={() => handleSend("Crawl food prices.")} className="hover:text-deepOrange transition-all flex flex-col items-center gap-1"><Utensils size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Food</span></button>
           <button onClick={() => handleSend("Sync eBay bids.")} className="hover:text-deepOrange transition-all flex flex-col items-center gap-1"><TrendingUp size={20}/><span className="text-[8px] font-black uppercase tracking-widest">eBay</span></button>
           <button onClick={() => handleSend("Compare groceries.")} className="hover:text-deepOrange transition-all flex flex-col items-center gap-1"><ShoppingBag size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Grocery</span></button>
           <button onClick={() => handleSend("Nearby movie tickets.")} className="hover:text-deepOrange transition-all flex flex-col items-center gap-1"><Film size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Movies</span></button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
