
import React, { useState } from 'react';
import { ITINERARY, HOTELS, Icons } from './constants';
import Checklist from './components/Checklist';
import HotelCard from './components/HotelCard';
import ItineraryCard from './components/ItineraryCard';
import Journal from './components/Journal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'journal'>('itinerary');

  return (
    <div className="min-h-screen pb-20 bg-[#fdfbf7]">
      {/* Hero Section */}
      <header className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000" 
          alt="Hawaii Tropical Beach" 
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#fdfbf7]"></div>
        
        <div className="relative text-center px-4 animate-fade-in-up">
          <div className="inline-block bg-white/30 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-bold tracking-[0.2em] mb-4 border border-white/40 uppercase shadow-lg">
            Hawaii 2025-2026
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] mb-2">
            夏威夷跨年亲子之旅
          </h1>
          
          <p className="text-lg text-white font-medium max-w-xl mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed">
            {activeTab === 'itinerary' ? '从威基基到大岛，开启一场热带亲子探索之旅。' : '捕捉每一个值得珍藏的夏威夷时刻。'}
          </p>
        </div>
      </header>

      {/* View Switcher Tabs */}
      <div className="flex justify-center -mt-6 relative z-30 mb-8">
        <div className="bg-white p-1.5 rounded-full shadow-2xl flex items-center border border-sky-100">
          <button 
            onClick={() => setActiveTab('itinerary')}
            className={`px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 ${activeTab === 'itinerary' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Icons.Map /> 行程规划
          </button>
          <button 
            onClick={() => setActiveTab('journal')}
            className={`px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 ${activeTab === 'journal' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Icons.Palm /> 旅行日志
          </button>
        </div>
      </div>

      {activeTab === 'itinerary' ? (
        <>
          {/* Hotel Highlights */}
          <section className="px-4 relative z-20 max-w-6xl mx-auto mb-12">
            <div className="bg-white/80 backdrop-blur-lg p-6 rounded-[2.5rem] shadow-2xl border border-white/50">
              <h2 className="text-slate-800 font-bold mb-4 flex items-center gap-2 px-2">
                <span className="p-1.5 bg-sky-500 rounded-lg text-white"><Icons.Hotel /></span>
                酒店下榻计划
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HOTELS.map((hotel, idx) => (
                  <HotelCard key={idx} hotel={hotel} />
                ))}
              </div>
            </div>
          </section>

          {/* Checklist */}
          <Checklist />

          {/* Itinerary Title */}
          <div className="text-center py-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-2">每日详细行程</h2>
            <div className="w-24 h-1 bg-sky-500 mx-auto rounded-full"></div>
          </div>

          {/* Itinerary Feed */}
          <section id="itinerary" className="px-4 max-w-4xl mx-auto">
            {ITINERARY.map((day) => (
              <ItineraryCard key={day.day} day={day} />
            ))}
          </section>
        </>
      ) : (
        <Journal />
      )}

      {/* Footer */}
      <footer className="mt-20 py-16 bg-slate-900 text-center text-slate-400">
        <div className="flex justify-center mb-6 text-sky-400">
          <Icons.Palm />
        </div>
        <p className="font-serif text-white text-xl mb-2">Aloha Hawaii</p>
        <div className="mb-8 space-y-1">
          <p className="text-sm">让我们拥有一个难忘的 2026 跨年亲子假期！</p>
        </div>
        
        {/* Travel Journal Link */}
        <div className="flex justify-center">
          <a 
            href="#" 
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white px-6 py-3 rounded-full transition-all duration-300 border border-white/10 hover:border-white/20 text-sm font-semibold tracking-wide"
          >
            <Icons.Link />
            查看完整回忆相册
          </a>
        </div>
      </footer>

      {/* Mobile Sticky Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-6 py-3 flex items-center gap-8 z-50 md:hidden">
        <button onClick={() => setActiveTab('itinerary')} className={`flex flex-col items-center ${activeTab === 'itinerary' ? 'text-sky-600' : 'text-slate-400'}`}>
          <Icons.Map />
          <span className="text-[10px] font-bold mt-1">行程</span>
        </button>
        <button onClick={() => setActiveTab('journal')} className={`flex flex-col items-center ${activeTab === 'journal' ? 'text-sky-600' : 'text-slate-400'}`}>
          <Icons.Palm />
          <span className="text-[10px] font-bold mt-1">日志</span>
        </button>
        <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex flex-col items-center text-slate-400">
          <span className="rotate-180"><Icons.Palm /></span>
          <span className="text-[10px] font-bold mt-1">回顶</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
