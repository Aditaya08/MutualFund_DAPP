import React from 'react';

function Header({ web3 }) {
  const { account, connectWallet, networkOk, isOwner } = web3;

  const displayAccount = account ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}` : "Connect Wallet";

  return (
    <header className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-[48px] border-b border-white/5">
      <div className="flex justify-between items-center px-8 xl:px-12 py-4 w-full">
        <div className="text-2xl font-black tracking-tighter text-white cursor-pointer uppercase">
            KINETIC_FUNDS
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
            <a className="text-primary font-extrabold font-headline text-sm tracking-tight backlit-text" href="#">Dashboard</a>
            <a className="text-zinc-500 hover:text-white transition-colors font-headline text-sm tracking-tight" href="#">Portfolio</a>
            <a className="text-zinc-500 hover:text-white transition-colors font-headline text-sm tracking-tight" href="#">Analytics</a>
        </nav>
        
        <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-full ring-1 ring-emerald-500/30 backdrop-blur-3xl shadow-[inset_2px_2px_6px_rgba(0,0,0,0.5),inset_-1px_-1px_3px_rgba(255,255,255,0.05)]"
            >
                <span className={`w-2 h-2 rounded-full animate-pulse ${networkOk ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]' : 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)]'}`}></span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${networkOk ? 'text-emerald-500/90' : 'text-red-500'}`}>
                    {networkOk ? (isOwner ? 'Operational/Owner' : 'Sepolia Network') : 'Wrong Network'}
                </span>
            </div>
            
            <button 
                onClick={!account ? connectWallet : web3.switchAccount}
                className="px-4 py-2 rounded-full border border-primary/20 text-primary font-bold text-xs uppercase hover:bg-primary/10 transition-colors"
                title={account ? "Click to switch account" : "Click to connect MM"}
            >
                {displayAccount}
            </button>
            <button className="p-2 text-zinc-500 hover:text-primary transition-all duration-500">
                <span className="material-symbols-outlined" data-icon="sensors">sensors</span>
            </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
