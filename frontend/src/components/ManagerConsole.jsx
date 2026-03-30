import React, { useState } from 'react';

function ManagerConsole({ web3 }) {
  const { balances, distributeFunds } = web3;
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDistribute = async () => {
    try {
      setLoading(true);
      await distributeFunds(amount || "0");
      setLoading(false);
      setAmount("");
      alert("Successfully distributed yields!");
    } catch (e) {
      console.error(e);
      alert("Distribution failed: " + e.message);
      setLoading(false);
    }
  };

  return (
    <>
      <header className="mb-12">
        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-primary font-bold backlit-text">Owner Access Only</span>
        <h1 className="font-headline text-[3.5rem] font-extrabold tracking-[-0.04em] leading-none mt-2 text-white">
            Fund <span className="text-primary backlit-text">Control</span> Center
        </h1>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="neo-glass-panel p-8 rounded-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <span className="font-label text-[10px] uppercase tracking-widest text-zinc-500 block mb-4">Total Shares in Fund</span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-5xl font-black text-white">{balances.totalShares}</span>
              <span className="font-headline text-xl text-zinc-600 font-bold">SHARES</span>
            </div>
          </div>
          <div className="absolute right-[-10%] bottom-[-10%] text-primary/5 group-hover:text-primary/10 transition-colors duration-700">
            <span className="material-symbols-outlined text-[140px]" data-icon="account_balance">account_balance</span>
          </div>
        </div>
        
        <div className="neo-glass-panel active-glow p-8 rounded-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <span className="font-label text-[10px] uppercase tracking-widest text-primary/70 font-bold block mb-4">Unclaimed Rewards Contract</span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-5xl font-black text-white">{balances.totalUnclaimed}</span>
              <span className="font-headline text-xl text-primary font-bold backlit-text">FND</span>
            </div>
          </div>
          <div className="absolute right-[-10%] bottom-[-10%] text-primary/10 group-hover:text-primary/20 transition-colors duration-700">
            <span className="material-symbols-outlined text-[140px]" data-icon="token">token</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-4 neo-glass-panel p-8 rounded-3xl space-y-8">
          <div>
            <h3 className="font-headline text-xl font-bold mb-2 text-white">Distribute Yields</h3>
            <p className="text-zinc-500 text-sm">Allocate collected protocol yields across all eligible fund participants instantly.</p>
          </div>
          
          <div className="space-y-4">
            <label className="block font-label text-[10px] uppercase tracking-widest text-zinc-600 ml-1">Distribution Amount (FND)</label>
            <div className="relative group">
              <input 
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
                 className="w-full neo-glass-inset bg-transparent rounded-xl py-6 px-6 font-headline text-2xl font-bold text-white focus:ring-2 focus:ring-primary/20 border-none transition-all duration-500 placeholder:text-zinc-800" 
                 placeholder="0.00" 
                 type="number" 
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-600 font-bold">FND</div>
            </div>
            
            <div className="flex justify-between px-1">
              <button 
                onClick={() => setAmount(balances.walletFND)}
                className="text-[10px] font-bold uppercase tracking-widest text-primary backlit-text"
              >Max from Wallet</button>
            </div>
          </div>
          
          <button 
            onClick={handleDistribute}
            disabled={loading}
            className="w-full py-6 rounded-2xl font-headline text-sm font-extrabold uppercase tracking-widest neo-btn-primary text-white flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <span className="material-symbols-outlined" data-icon="send">send</span>
            <span>{loading ? "Distributing..." : "Distribute Funds"}</span>
          </button>
          
          <div className="neo-glass-inset p-4 rounded-xl border border-primary/10">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary text-sm" data-icon="info">info</span>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Yield distribution is an immutable on-chain event. Please verify amounts before execution.
              </p>
            </div>
          </div>
        </section>
        
        <section className="lg:col-span-8 neo-glass-panel rounded-3xl overflow-hidden">
          <div className="px-8 py-6 flex justify-between items-center border-b border-white/5 bg-white/5">
            <h3 className="font-headline text-lg font-bold text-white">Distribution History</h3>
          </div>
          
          <div className="px-8 py-10 text-center">
             <p className="text-zinc-500 text-sm">Waiting for blockchain event logs... (Implement ethers.js event parsing to display here)</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default ManagerConsole;
