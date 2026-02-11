
import React, { useState, useMemo } from 'react';
// Corrected import: BookingState does not exist in types
import { VenueEvent } from '../types';
import { X, ShieldCheck, Apple, CreditCard, Smartphone } from 'lucide-react';

interface BookingModuleProps {
  event: VenueEvent;
  onClose: () => void;
  onConfirm: () => void;
}

const BookingModule: React.FC<BookingModuleProps> = ({ event, onClose, onConfirm }) => {
  const [step, setStep] = useState<'seating' | 'payment'>('seating');
  const [quantity, setQuantity] = useState(2);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Generate a 10x15 grid
  const rows = 10;
  const cols = 15;
  const bookedSeats = useMemo(() => {
    return Array.from({ length: 30 }, () => `${Math.floor(Math.random() * rows)}-${Math.floor(Math.random() * cols)}`);
  }, []);

  const toggleSeat = (id: string) => {
    if (bookedSeats.includes(id)) return;
    setSelectedSeats(prev => {
      if (prev.includes(id)) return prev.filter(s => s !== id);
      if (prev.length >= quantity) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const totalPrice = selectedSeats.length * event.pricePerSeat;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-royalBlue w-full max-w-4xl h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-3xl sm:rounded-3xl border-t sm:border border-deepOrange/30 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-royal-gradient">
          <div>
            <h2 className="text-2xl font-black italic text-white leading-tight">{event.title}</h2>
            <p className="text-deepOrange text-sm font-bold uppercase tracking-widest">{event.venue} • {event.distance}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white/60">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'seating' ? (
            <div className="flex flex-col items-center">
              {/* Quantity Selector */}
              <div className="mb-8 flex items-center gap-6 bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-white font-bold uppercase tracking-wider text-xs">Number of People</span>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-full border border-deepOrange text-deepOrange flex items-center justify-center font-bold">-</button>
                  <span className="text-2xl font-black text-white w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="w-8 h-8 rounded-full border border-deepOrange text-deepOrange flex items-center justify-center font-bold">+</button>
                </div>
              </div>

              {/* Screen Indicator */}
              <div className="w-full max-w-md h-2 bg-gradient-to-r from-transparent via-deepOrange/40 to-transparent rounded-full mb-12 relative">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-white/40 uppercase font-black tracking-[0.3em]">Screen</div>
              </div>

              {/* Seat Grid */}
              <div className="grid grid-cols-15 gap-1.5 sm:gap-2 mb-8">
                {Array.from({ length: rows }).map((_, r) => (
                  Array.from({ length: cols }).map((_, c) => {
                    const id = `${r}-${c}`;
                    const isBooked = bookedSeats.includes(id);
                    const isSelected = selectedSeats.includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => toggleSeat(id)}
                        disabled={isBooked}
                        className={`w-4 h-4 sm:w-6 sm:h-6 rounded-sm transition-all duration-200 ${
                          isBooked ? 'bg-royalBlue border border-white/10 opacity-20 cursor-not-allowed' :
                          isSelected ? 'bg-deepOrange shadow-[0_0_10px_#FF8C00] scale-110' :
                          'bg-gray-500 hover:bg-white/40'
                        }`}
                      />
                    );
                  })
                ))}
              </div>

              {/* Legend */}
              <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-white/60 mb-8">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-500 rounded-sm"></div> Available</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-deepOrange rounded-sm"></div> Selected</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-royalBlue border border-white/20 rounded-sm"></div> Booked</div>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto py-4">
              <h3 className="text-xl font-bold text-white mb-6 italic text-center">Secure Checkout</h3>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-black rounded-xl border border-white/10 hover:border-deepOrange transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg text-black"><Apple size={20} fill="currentColor" /></div>
                    <span className="text-white font-bold">Apple Pay</span>
                  </div>
                  <div className="text-white/40 group-hover:text-deepOrange">Pay Now</div>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:border-deepOrange transition-all group">
                  <div className="flex items-center gap-3 text-white">
                    <div className="p-2 bg-royalBlue rounded-lg text-deepOrange"><Smartphone size={20} /></div>
                    <span className="font-bold">UPI (Paytm / GPay)</span>
                  </div>
                </button>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mt-8">
                   <div className="flex items-center gap-2 mb-4 text-deepOrange">
                      <CreditCard size={18} />
                      <span className="text-xs font-black uppercase tracking-widest">Card Details</span>
                   </div>
                   <input placeholder="Card Number" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white mb-3 focus:outline-none focus:border-deepOrange" />
                   <div className="flex gap-3">
                      <input placeholder="MM/YY" className="w-1/2 bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-deepOrange" />
                      <input placeholder="CVC" className="w-1/2 bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-deepOrange" />
                   </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-green-500/60 uppercase text-[10px] font-bold tracking-[0.2em]">
                <ShieldCheck size={14} />
                Secure 256-bit Encrypted
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="p-6 border-t border-white/10 bg-royalBlue/80 flex items-center justify-between">
          <div>
            <span className="block text-[10px] text-white/40 uppercase font-bold tracking-widest">Total Price</span>
            <span className="text-2xl font-black text-white">${totalPrice}</span>
          </div>
          {step === 'seating' ? (
            <button 
              onClick={() => setStep('payment')}
              disabled={selectedSeats.length !== quantity}
              className={`px-8 py-3 rounded-xl font-black uppercase tracking-widest text-sm transition-all ${
                selectedSeats.length === quantity ? 'bg-deepOrange text-royalBlue shadow-[0_0_20px_rgba(255,140,0,0.4)]' : 'bg-white/10 text-white/20 cursor-not-allowed'
              }`}
            >
              Confirm Seats
            </button>
          ) : (
            <button 
              onClick={onConfirm}
              className="px-8 py-3 rounded-xl bg-deepOrange text-royalBlue font-black uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(255,140,0,0.4)] hover:scale-105 active:scale-95 transition-all"
            >
              Confirm Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModule;
