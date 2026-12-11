import { useState } from 'react';
import { PHONE, WHATSAPP } from './data/data';

export default function FloatingButtons() {
  const [modal, setModal] = useState(null); // 'whatsapp' | 'call' | null

  return (
    <>
      <div className="fixed bottom-[30px] right-[30px] z-[1000] flex flex-col gap-4">
        <button onClick={() => setModal('whatsapp')} aria-label="WhatsApp"
          className="w-[60px] h-[60px] rounded-full bg-[#25D366] hover:bg-[#128C7E] flex items-center justify-center shadow-lg transition">
          <iconify-icon icon="simple-icons:whatsapp" className="text-white text-3xl"></iconify-icon>
        </button>
        <button onClick={() => setModal('call')} aria-label="Call"
          className="w-[60px] h-[60px] rounded-full bg-[#3b82f6] hover:bg-[#2563eb] flex items-center justify-center shadow-lg transition">
          <iconify-icon icon="solar:phone-calling-bold" className="text-white text-2xl"></iconify-icon>
        </button>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur z-[2000] flex items-center justify-center p-4"
             onClick={() => setModal(null)}>
          <div onClick={(e) => e.stopPropagation()}
               className="bg-[#1a1a1f] border border-yellow-400/25 rounded-[2rem] p-8 max-w-[420px] w-full relative">
            <button onClick={() => setModal(null)} className="absolute top-5 right-6 text-slate-400 hover:text-yellow-400">
              <iconify-icon icon="solar:close-circle-linear" className="text-2xl"></iconify-icon>
            </button>
            <h3 className="font-dm-sans text-2xl font-light text-white mb-1">
              {modal === 'whatsapp' ? 'Chat on WhatsApp' : 'Request a Call Back'}
            </h3>
            <p className="text-slate-400 text-sm mb-6">We'll reach out shortly</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const msg = `Hello! I'm ${data.get('name')}. Phone: ${data.get('phone')}. Email: ${data.get('email')}.`;
              if (modal === 'whatsapp') {
                window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
              } else {
                window.location.href = `tel:${PHONE}`;
              }
              setModal(null);
            }}>
              <input required name="name" placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm mb-3 focus:border-yellow-400 outline-none" />
              <input required name="phone" placeholder="Phone Number"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm mb-3 focus:border-yellow-400 outline-none" />
              <input required type="email" name="email" placeholder="Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm mb-4 focus:border-yellow-400 outline-none" />
              <button type="submit" className="w-full bg-yellow-400 text-neutral-900 font-semibold py-3 rounded-full hover:bg-yellow-300">
                Submit &amp; Connect
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}