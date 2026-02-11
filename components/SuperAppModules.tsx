
import React, { useState } from 'react';
import { Transaction, CommerceItem } from '../types';
import { X, QrCode, CreditCard, Apple, Smartphone, ShieldCheck, ShoppingCart, TrendingUp, Package, Trash2, ChevronRight } from 'lucide-react';

export const PaymentHub: React.FC<{ onClose: () => void, transactions: Transaction[] }> = ({ onClose, transactions }) => {
  const [view, setView] = useState<'scan' | 'dashboard'>('dashboard');

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
      <div className="bg-royalBlue w-full max-w-2xl h-[80vh] rounded-3xl border border-deepOrange/30 shadow-2xl flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-royal-gradient">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-deepOrange text-royalBlue rounded-lg"><Smartphone size={20}/></div>
             <h2 className="text-xl font-black italic text-white uppercase tracking-tighter">Royal Payment Hub</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white/60"><X size={24}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex gap-2 mb-8">
             <button onClick={() => setView('dashboard')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${view === 'dashboard' ? 'bg-deepOrange text-royalBlue' : 'bg-white/5 text-white/40 border border-white/10'}`}>Billing Dashboard</button>
             <button onClick={() => setView('scan')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${view === 'scan' ? 'bg-deepOrange text-royalBlue' : 'bg-white/5 text-white/40 border border-white/10'}`}>Scan & Pay</button>
          </div>

          {view === 'dashboard' ? (
            <div className="space-y-6">
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                     <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-1">Total Spent</p>
                     <p className="text-2xl font-black text-white">$1,240.50</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                     <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-1">Active Bids</p>
                     <p className="text-2xl font-black text-deepOrange">3</p>
                  </div>
               </div>

               <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-deepOrange">Recent Transactions</h3>
                  {transactions.map(t => (
                    <div key={t.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 group hover:border-deepOrange transition-all">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-royalBlue rounded-xl border border-white/10 flex items-center justify-center text-white/60 group-hover:text-deepOrange">
                             <Package size={20}/>
                          </div>
                          <div>
                             <p className="text-sm font-bold text-white">{t.title}</p>
                             <p className="text-[10px] text-white/40 uppercase font-bold">{t.platform} • {t.date}</p>
                          </div>
                       </div>
                       <p className="text-sm font-black text-white">${t.amount}</p>
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
               <div className="w-64 h-64 bg-black/40 rounded-3xl border-2 border-deepOrange border-dashed flex items-center justify-center mb-8 relative overflow-hidden group">
                  <QrCode size={120} className="text-deepOrange/20 group-hover:scale-110 transition-all"/>
                  <div className="absolute top-0 left-0 w-full h-1 bg-deepOrange animate-[neural-flux_1.5s_infinite]"></div>
                  <p className="absolute bottom-4 text-[8px] font-black uppercase text-deepOrange tracking-widest">Scanning QR Context...</p>
               </div>
               <p className="text-center text-white/60 text-sm max-w-xs mb-8">Position the merchant QR code within the frame to initiate a Royal Instant Transfer.</p>
               <div className="flex gap-4">
                  <button className="flex items-center gap-2 bg-white text-royalBlue px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest"><Apple size={16}/> Pay</button>
                  <button className="flex items-center gap-2 bg-deepOrange text-royalBlue px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest"><Smartphone size={16}/> UPI</button>
               </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-black/40 border-t border-white/10 flex items-center justify-center gap-2 text-[10px] font-bold text-green-500/60 uppercase tracking-widest">
           <ShieldCheck size={14}/> Secure 256-bit Royal Encrypted Gateways
        </div>
      </div>
    </div>
  );
};

export const UnifiedBasket: React.FC<{ items: CommerceItem[], onRemove: (id: string) => void, onCheckout: () => void }> = ({ items, onRemove, onCheckout }) => {
  const total = items.reduce((acc, curr) => acc + curr.price, 0);

  if (items.length === 0) return null;

  return (
    <div className="bg-royalBlue/80 backdrop-blur-xl border border-deepOrange/30 rounded-3xl overflow-hidden shadow-2xl mb-4">
      <div className="p-4 bg-royal-gradient flex justify-between items-center border-b border-white/10">
         <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-deepOrange"/>
            <span className="text-sm font-black italic text-white uppercase">Your Royal Basket</span>
         </div>
         <span className="text-xs font-black text-white bg-deepOrange/20 px-2 py-0.5 rounded-full border border-deepOrange/30">{items.length} items</span>
      </div>
      <div className="max-h-60 overflow-y-auto p-4 space-y-3">
         {items.map(item => (
           <div key={item.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-deepOrange overflow-hidden">
                    {item.imageUrl ? <img src={item.imageUrl} className="w-full h-full object-cover"/> : <Package size={18}/>}
                 </div>
                 <div>
                    <p className="text-xs font-bold text-white leading-none mb-1">{item.name}</p>
                    <p className="text-[10px] text-white/40 uppercase font-black">{item.platform}</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-xs font-black text-white">${item.price}</span>
                 <button onClick={() => onRemove(item.id)} className="text-white/20 hover:text-red-500 transition-colors"><Trash2 size={14}/></button>
              </div>
           </div>
         ))}
      </div>
      <div className="p-4 bg-black/40 flex items-center justify-between">
         <div className="flex flex-col">
            <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">Aggregated Total</span>
            <span className="text-lg font-black text-white">${total.toFixed(2)}</span>
         </div>
         <button 
          onClick={onCheckout}
          className="bg-deepOrange text-royalBlue px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
         >
           Checkout <ChevronRight size={14}/>
         </button>
      </div>
    </div>
  );
};
