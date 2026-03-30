import React, { useState } from 'react';

function InvestorConsole({ web3 }) {
  const { balances, approveContract, purchaseShares, claimRewards } = web3;
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState("");

  const handleApprove = async () => {
    try {
      setLoading("Approving...");
      await approveContract(amount || "0");
      setLoading("");
    } catch (e) {
      console.error(e);
      alert("Approval Failed: " + e.message);
      setLoading("");
    }
  };

  const handlePurchase = async () => {
    try {
      setLoading("Purchasing...");
      await purchaseShares(amount || "0");
      setLoading("");
    } catch (e) {
      console.error(e);
      alert("Purchase Failed: " + e.message);
      setLoading("");
    }
  };

  const handleClaim = async () => {
    try {
      setLoading("Claiming...");
      await claimRewards();
      setLoading("");
    } catch (e) {
      console.error(e);
      alert("Claim Failed: " + e.message);
      setLoading("");
    }
  };

  return (
    <>
      <header className="mb-12">
        <h1 className="font-headline text-[3.5rem] font-extrabold tracking-[-0.04em] leading-none text-white">
            Main Console<span className="text-primary backlit-text">.</span>
        </h1>
        <p className="text-zinc-500 mt-2 text-sm max-w-lg">
            Real-time liquidity management and automated yield distribution interface.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="neo-glass-panel p-6 rounded-2xl group flex flex-col justify-between h-[180px]">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-xl bg-surface flex justify-center items-center shadow-[inset_0_0_0_1px_rgba(255,92,0,0.2)] text-primary">
              <span className="material-symbols-outlined text-[20px]" data-icon="hexagon">hexagon</span>
            </div>
            <span className="font-label text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Active Yield</span>
          </div>
          <div>
            <span className="font-label text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">My Total Shares</span>
            <div className="font-headline text-3xl font-black text-white">{balances.myShares}</div>
          </div>
        </div>

        <div className="neo-glass-panel active-glow p-6 rounded-2xl group flex flex-col justify-between h-[180px]">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-xl bg-surface flex justify-center items-center shadow-[inset_0_0_0_1px_rgba(255,92,0,0.2)] text-primary">
              <span className="material-symbols-outlined text-[20px]" data-icon="card_giftcard">card_giftcard</span>
            </div>
            <button 
              onClick={handleClaim} 
              disabled={loading !== "" || Number(balances.pendingRewards) === 0}
              className="neo-btn-primary px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white disabled:opacity-50"
            >
              {loading === "Claiming..." ? "⏳" : "Claim"}
            </button>
          </div>
          <div>
            <span className="font-label text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">Pending Rewards</span>
            <div className="font-headline text-3xl font-black text-primary backlit-text">{balances.pendingRewards} <span className="text-sm font-bold">FND</span></div>
          </div>
        </div>

        <div className="neo-glass-panel p-6 rounded-2xl group flex flex-col justify-between h-[180px]">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-xl bg-surface flex justify-center items-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] text-zinc-400">
              <span className="material-symbols-outlined text-[20px]" data-icon="account_balance_wallet">account_balance_wallet</span>
            </div>
            <div className="w-6 h-6 rounded-full border border-zinc-700 flex justify-center items-center text-xs text-zinc-500">i</div>
          </div>
          <div>
            <span className="font-label text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">Wallet FND Tokens</span>
            <div className="font-headline text-3xl font-black text-white">{balances.walletFND} <span className="text-sm">FND</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 neo-glass-panel p-8 rounded-3xl space-y-8 bg-black/40">
          <div>
            <h3 className="font-headline text-2xl font-bold mb-2 text-white">Investment Portal</h3>
            <p className="text-zinc-500 text-sm">Deploy FND tokens into the Mutual Fund pool to generate automated yield.</p>
          </div>

          <div className="space-y-4">
            <label className="block font-label text-[10px] uppercase tracking-widest text-zinc-600 ml-1">Asset Amount (FND)</label>
            <div className="relative group">
              <input 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full neo-glass-inset bg-black/80 rounded-xl py-6 px-6 font-headline text-2xl font-bold text-white focus:ring-2 focus:ring-primary/20 border-none transition-all duration-500 placeholder:text-zinc-800" 
                placeholder="0.00" 
                type="number" 
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
                <button onClick={() => setAmount(balances.walletFND)} className="text-[10px] font-bold uppercase tracking-widest bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 px-3 py-1 rounded transition-colors">Max</button>
                <span className="text-zinc-500 font-bold">FND</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleApprove}
              disabled={loading !== ""}
              className="flex-1 py-5 rounded-xl font-headline text-[11px] font-extrabold uppercase tracking-widest neo-btn-secondary text-zinc-400 hover:text-white border border-white/5 disabled:opacity-50"
            >
              {loading === "Approving..." ? "Approving..." : "Approve Contract"}
            </button>
            <button 
              onClick={handlePurchase}
              disabled={loading !== ""}
              className="flex-1 py-5 rounded-xl font-headline text-[11px] font-extrabold uppercase tracking-widest neo-btn-primary text-white disabled:opacity-50"
            >
              {loading === "Purchasing..." ? "Purchasing..." : "Purchase Shares"}
            </button>
          </div>

          <div className="neo-glass-inset p-5 rounded-xl border border-primary/5 flex items-center gap-4">
             <div className="text-primary text-xl material-symbols-outlined shrink-0" data-icon="lock">lock</div>
             <p className="text-[11px] text-zinc-500 leading-relaxed font-body">
                Transactions secured via Kinetic V2 smart contracts. Be sure to Approve before Purchasing!
             </p>
          </div>
        </section>

        <section className="lg:col-span-4 neo-glass-panel rounded-3xl p-6 h-full flex flex-col">
          <h3 className="font-label text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-6 mt-1">Live Protocol Log</h3>
          <div className="space-y-6 flex-1 relative">
            <div className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-white/5 z-0"></div>

            <div className="flex gap-4 relative z-10">
              <div className="w-6 h-6 rounded-full border border-blue-500 bg-surface flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.2)] shrink-0 self-start mt-1">
                 <span className="material-symbols-outlined text-[12px] text-blue-500" data-icon="inventory_2">inventory_2</span>
              </div>
              <div>
                <h4 className="font-headline text-sm font-bold text-white">System Ready</h4>
                <p className="text-[10px] text-zinc-500 mt-1 mb-2">Connect wallet to begin.</p>
              </div>
            </div>

            {loading && (
              <div className="flex gap-4 relative z-10">
                <div className="w-6 h-6 rounded-full border border-primary bg-surface flex items-center justify-center shadow-[0_0_12px_rgba(255,92,0,0.2)] shrink-0 self-start mt-1">
                   <span className="material-symbols-outlined text-[12px] text-primary animate-pulse" data-icon="more_horiz">more_horiz</span>
                </div>
                <div>
                  <h4 className="font-headline text-sm font-bold text-white">Transaction Pending</h4>
                  <p className="text-[10px] text-zinc-500 mt-1 mb-2">Waiting for network sync...</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default InvestorConsole;
