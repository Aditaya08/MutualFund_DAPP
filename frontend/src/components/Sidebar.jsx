import React from 'react';

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface/80 backdrop-blur-[64px] border-r border-white/5 hidden xl:flex flex-col pt-24 pb-8 px-6 gap-2">
      <div className="mb-8 px-4">
        <h2 className="font-headline text-xs font-bold uppercase tracking-[0.1em] text-primary backlit-text">The Atelier</h2>
        <p className="text-[10px] text-zinc-600 uppercase tracking-widest mt-1">Sepolia Network</p>
      </div>

      <nav className="flex flex-col gap-2">
        <a className="flex items-center gap-3 px-4 py-3 text-primary bg-primary/10 rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.05),4px_4px_10px_rgba(0,0,0,0.4)] ring-1 ring-primary/20 backdrop-blur-3xl transition-all duration-500" href="#">
          <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
          <span className="font-headline text-xs font-bold uppercase tracking-[0.1em]">Dashboard</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white transition-all duration-500 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined" data-icon="pie_chart">pie_chart</span>
          <span className="font-headline text-xs font-bold uppercase tracking-[0.1em]">Portfolio</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white transition-all duration-500 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined" data-icon="insights">insights</span>
          <span className="font-headline text-xs font-bold uppercase tracking-[0.1em]">Analytics</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white transition-all duration-500 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined" data-icon="gavel">gavel</span>
          <span className="font-headline text-xs font-bold uppercase tracking-[0.1em]">Governance</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-white transition-all duration-500 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
          <span className="font-headline text-xs font-bold uppercase tracking-[0.1em]">Settings</span>
        </a>
      </nav>

      <div className="mt-auto px-2">
        <button className="w-full py-4 rounded-xl font-headline text-xs font-bold uppercase tracking-widest neo-btn-primary text-white">
          Invest Now
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
