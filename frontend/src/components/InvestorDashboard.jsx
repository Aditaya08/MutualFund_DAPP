import React, { useState } from 'react';

function InvestorDashboard() {
  // Mock States
  const [investAmount, setInvestAmount] = useState("");
  const [isApproving, setIsApproving] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);

  return (
    <div className="dashboard investor-dashboard">
      <h2>Investor Dashboard</h2>
      
      <div className="summary-cards">
        <div className="card">
          <h3>My Fund Balance</h3>
          <p className="value">1,500 Shares</p>
        </div>
        <div className="card highlight-card">
          <h3>Pending Rewards</h3>
          <p className="value text-green">120 FND</p>
          <button className="btn-primary claim-btn" disabled={isClaiming}>
            {isClaiming ? "Claiming..." : "Claim Rewards"}
          </button>
        </div>
        <div className="card">
          <h3>Wallet Token Balance</h3>
          <p className="value">4,000 FND</p>
        </div>
      </div>

      <div className="action-panel">
        <h3>Invest in Mutual Fund</h3>
        <p>Purchase shares to start earning yields.</p>
        
        <div className="input-group">
          <input 
            type="number" 
            placeholder="Amount to Invest" 
            value={investAmount}
            onChange={(e) => setInvestAmount(e.target.value)}
          />
          <button className="text-btn">Max</button>
        </div>

        <div className="button-group">
          <button className="btn-secondary" disabled={isApproving}>
            {isApproving ? "Approving..." : "1. Approve Token"}
          </button>
          <button className="btn-primary" disabled={isBuying}>
            {isBuying ? "Purchasing..." : "2. Purchase Shares"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvestorDashboard;
