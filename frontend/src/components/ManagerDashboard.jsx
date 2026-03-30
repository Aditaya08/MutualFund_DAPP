import React, { useState } from 'react';

function ManagerDashboard() {
  const [distributeAmount, setDistributeAmount] = useState("");
  const [isDistributing, setIsDistributing] = useState(false);

  return (
    <div className="dashboard manager-dashboard">
      <h2>Manager Dashboard (Owner)</h2>
      
      <div className="summary-cards">
        <div className="card">
          <h3>Total Fund Size (Shares)</h3>
          <p className="value">50,000 Shares</p>
        </div>
        <div className="card">
          <h3>Total Unclaimed Rewards</h3>
          <p className="value">3,400 FND</p>
        </div>
      </div>

      <div className="action-panel warning-theme">
        <h3>Distribute Yields</h3>
        <p className="warning-text">You must have this balance of Fund Tokens (FND) in your wallet to distribute.</p>
        
        <div className="input-group">
          <input 
            type="number" 
            placeholder="Amount of profits to distribute" 
            value={distributeAmount}
            onChange={(e) => setDistributeAmount(e.target.value)}
          />
        </div>

        <button className="btn-primary full-width" disabled={isDistributing}>
          {isDistributing ? "Distributing..." : "Distribute Funds"}
        </button>
      </div>
    </div>
  );
}

export default ManagerDashboard;
