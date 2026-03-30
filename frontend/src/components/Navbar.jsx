import React from 'react';

function Navbar({ isConnected, setIsConnected, userAddress, isOwner, setIsOwner }) {
  return (
    <header className="navbar">
      <div className="logo">
        <span className="logo-icon">📈</span> MutualFund
      </div>
      
      {/* Network indicator - static for design purposes */}
      <div className="network-status">
        <span className="dot sep-dot"></span> Sepolia
      </div>

      <div className="nav-actions">
        {isConnected && (
            <label className="toggle-role">
              <input type="checkbox" checked={isOwner} onChange={(e) => setIsOwner(e.target.checked)} />
              Design: Toggle Manager View
            </label>
        )}
        
        {isConnected ? (
          <button className="btn-secondary disconnect-btn" onClick={() => setIsConnected(false)}>
            {userAddress} (Disconnect)
          </button>
        ) : (
          <button className="btn-primary" onClick={() => setIsConnected(true)}>
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
}

export default Navbar;
