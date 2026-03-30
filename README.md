# Kinetic Funds

> Decentralized mutual fund distribution on Sepolia. Infinitely scalable, gas-efficient, and built with real-time dashboards for both investors and fund managers.

## 🚀 Get Started

```bash
cd MutualFund_DAPP/frontend/frontend
npm install
npm run dev
```

Open browser to `http://localhost:5173` and connect your MetaMask wallet to Sepolia.

## 📊 Live Dashboard

### Investor Console

![Investor Console Dashboard](image1.png)

Monitor your investments, purchase shares, and claim rewards in real-time.

### Manager Control Center  

![Fund Control Center](image2.png)

Distribute yields and manage the fund with owner-exclusive controls.

---

## 💻 Contracts

- **FundToken**: `0xCc8e7d66e54c6ED3733DD693Ef923b4935625Dfd`
- **MutualFundDistribution**: `0x111Eff97aA646203fF9dA70EbbbE43932bD29515`

## 📁 Project Layout

```
blockchain_lab/lab_7/
├── contracts/              # Solidity smart contracts
│   ├── FundToken.sol
│   └── MutualFundDistribution.sol
└── frontend/               # React + Vite interface
    └── src/components/     # Investor & Manager dashboards
```

## 🤔 What Makes This Different?

**Pull-over-Push Pattern**: Instead of pushing rewards to thousands of investors (expensive), each investor pulls their own rewards individually. Gas cost? O(1), always. No matter how many investors exist.

## ✨ Features

- Share-based investment model
- Automated yield distribution
- Owner-only fund management
- Real-time balance updates  
- Gas-optimized smart contracts

## For Developers

**Investor Flow**: Connect wallet → Buy shares → Track yield → Claim rewards

**Manager Flow**: Owner access → Distribute funds → View history




