import { useState, useEffect, useCallback } from 'react';
import { BrowserProvider, Contract, formatUnits, parseUnits } from 'ethers';

// PLACEHOLDERS: Replace these with your actual deployed Remix contract addresses
export const CONTRACT_ADDRESSES = {
	FUND_TOKEN: "0xCc8e7d66e54c6ED3733DD693Ef923b4935625Dfd",
	MUTUAL_FUND: "0x111Eff97aA646203fF9dA70EbbbE43932bD29515"
};

const FUND_TOKEN_ABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "approve",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "allowance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			}
		],
		"name": "ERC20InsufficientAllowance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "balance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			}
		],
		"name": "ERC20InsufficientBalance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "approver",
				"type": "address"
			}
		],
		"name": "ERC20InvalidApprover",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			}
		],
		"name": "ERC20InvalidReceiver",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "ERC20InvalidSender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			}
		],
		"name": "ERC20InvalidSpender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "mint",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "Approval",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "transfer",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "Transfer",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "transferFrom",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			}
		],
		"name": "allowance",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "balanceOf",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "decimals",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "name",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "symbol",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalSupply",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

const MUTUAL_FUND_ABI = [
	{
		"inputs": [],
		"name": "claimRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "distributeFunds",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"name": "purchaseShares",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_fundToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_distributionInterval",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ReentrancyGuardReentrantCall",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "SafeERC20FailedOperation",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "customer",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "Claimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "Distribution",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_interval",
				"type": "uint256"
			}
		],
		"name": "setDistributionInterval",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_tokenAddress",
				"type": "address"
			}
		],
		"name": "setFundToken",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "customer",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "SharePurchase",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "customers",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "distributionInterval",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "fundToken",
		"outputs": [
			{
				"internalType": "contract IERC20",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getCustomers",
		"outputs": [
			{
				"internalType": "address[]",
				"name": "",
				"type": "address[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getTotalShares",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isCustomer",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "lastClaimTime",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "lastDistributionTime",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "rewardDebt",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "rewardPerShare",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "shares",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalShares",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalUnclaimedRewards",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

export function useWeb3() {
	const [provider, setProvider] = useState(null);
	const [signer, setSigner] = useState(null);
	const [account, setAccount] = useState("");
	const [isOwner, setIsOwner] = useState(false);
	const [networkOk, setNetworkOk] = useState(false);

	// States
	const [balances, setBalances] = useState({
		walletFND: "0",
		myShares: "0",
		pendingRewards: "0",
		totalShares: "0",
		totalUnclaimed: "0"
	});

	const checkNetwork = async (prov) => {
		const network = await prov.getNetwork();
		// Sepolia is 11155111
		setNetworkOk(network.chainId === 11155111n);
	};

	const connectWallet = async () => {
		if (!window.ethereum) throw new Error("Please install MetaMask");
		try {
			const prov = new BrowserProvider(window.ethereum);
			await prov.send("eth_requestAccounts", []);
			const sig = await prov.getSigner();
			const acc = await sig.getAddress();

			setProvider(prov);
			setSigner(sig);
			setAccount(acc);
			await checkNetwork(prov);
		} catch (error) {
			console.error("Wallet connection failed:", error);
		}
	};

	const switchAccount = async () => {
		if (!window.ethereum) throw new Error("Please install MetaMask");
		try {
			await window.ethereum.request({
				method: "wallet_requestPermissions",
				params: [{ eth_accounts: {} }]
			});
		} catch (error) {
			console.error("Switch account failed:", error);
		}
	};

	const loadData = useCallback(async () => {
		if (!signer || CONTRACT_ADDRESSES.FUND_TOKEN === "0x0000000000000000000000000000000000000000") return;

		try {
			const fundToken = new Contract(CONTRACT_ADDRESSES.FUND_TOKEN, FUND_TOKEN_ABI, signer);
			const mutualFund = new Contract(CONTRACT_ADDRESSES.MUTUAL_FUND, MUTUAL_FUND_ABI, signer);

			const ownerObj = await mutualFund.owner().catch(() => null);
			if (ownerObj) setIsOwner(ownerObj.toLowerCase() === account.toLowerCase());



			const [fndBal, sharesHeld, rewardPerShareVal, rewardDebtVal, totalSh, totalUnc] = await Promise.all([
				fundToken.balanceOf(account).catch(() => 0n),
				mutualFund.shares(account).catch(() => 0n),
				mutualFund.rewardPerShare().catch(() => 0n),
				mutualFund.rewardDebt(account).catch(() => 0n),
				mutualFund.totalShares().catch(() => 0n),
				mutualFund.totalUnclaimedRewards().catch(() => 0n)
			]);

			// Calculate pendingRewards manually: (shares * rewardPerShare) / 1e18 - rewardDebt
			const pending = (sharesHeld * rewardPerShareVal) / BigInt(1e18) - rewardDebtVal;

			setBalances({
				walletFND: formatUnits(fndBal, 18),
				myShares: formatUnits(sharesHeld, 18),
				pendingRewards: formatUnits(pending >= 0n ? pending : 0n, 18),
				totalShares: formatUnits(totalSh, 18),
				totalUnclaimed: formatUnits(totalUnc, 18)
			});
		} catch (err) {
			console.error("Data load error (likely wrong contract addresses)", err);
		}
	}, [signer, account]);

	useEffect(() => {
		loadData();
		const interval = setInterval(loadData, 10000); // Poll every 10s

		const handleAccountsChanged = (accounts) => {
			if (accounts.length > 0) {
				window.location.reload(); // Hard reload context to reset perfectly for the new account
			} else {
				setAccount("");
				setSigner(null);
			}
		};

		if (window.ethereum) {
			window.ethereum.on('accountsChanged', handleAccountsChanged);
			window.ethereum.on('chainChanged', () => window.location.reload());
		}

		return () => {
			clearInterval(interval);
			if (window.ethereum) {
				window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
			}
		};
	}, [loadData]);


	const approveContract = async (amount) => {
		if (!signer) throw new Error("Please connect wallet first");
		if (!amount || Number(amount) <= 0) throw new Error("Please enter a valid amount");

		const fundToken = new Contract(CONTRACT_ADDRESSES.FUND_TOKEN, FUND_TOKEN_ABI, signer);
		try {
			// Approve with maximum uint256 to avoid needing multiple approvals
			const maxUint256 = "115792089237316195423570985008687907853269984665640564039457584007913129639935";
			const tx = await fundToken.approve(CONTRACT_ADDRESSES.MUTUAL_FUND, maxUint256);
			await tx.wait();
			await loadData();
		} catch (error) {
			console.error("Approval Error Details:", error);
			throw error;
		}
	};

	const purchaseShares = async (amount) => {
		if (!signer) throw new Error("Please connect wallet first");
		if (!amount || Number(amount) <= 0) throw new Error("Please enter a valid amount");

		const fundToken = new Contract(CONTRACT_ADDRESSES.FUND_TOKEN, FUND_TOKEN_ABI, signer);
		const mutualFund = new Contract(CONTRACT_ADDRESSES.MUTUAL_FUND, MUTUAL_FUND_ABI, signer);
		
		try {
			const actualWalletBal = await fundToken.balanceOf(account);
			if (actualWalletBal < parseUnits(amount, 18)) {
				throw new Error(`Insufficient FND balance. Your wallet only has ${formatUnits(actualWalletBal, 18)} FND, but you are trying to purchase shares worth ${amount} FND. Please check if CONTRACT_ADDRESSES.FUND_TOKEN points to the token you actually minted.`);
			}

			const tx = await mutualFund.purchaseShares(parseUnits(amount, 18));
			await tx.wait();
			await loadData();
		} catch (error) {
			console.error("Purchase Error Details:", error);
			throw error;
		}
	};

	const claimRewards = async () => {
		if (!signer) throw new Error("Please connect wallet first");
		if (Number(balances.pendingRewards) === 0) throw new Error("No pending rewards to claim");

		const mutualFund = new Contract(CONTRACT_ADDRESSES.MUTUAL_FUND, MUTUAL_FUND_ABI, signer);
		try {
			const tx = await mutualFund.claimRewards();
			await tx.wait();
			await loadData();
		} catch (error) {
			console.error("Claim Error Details:", error);
			throw error;
		}
	};

	const distributeFunds = async (amount) => {
		if (!signer) throw new Error("Please connect wallet first");
		if (!isOwner) throw new Error("Only owner can distribute funds");
		if (!amount || Number(amount) <= 0) throw new Error("Please enter a valid amount");

		const fundToken = new Contract(CONTRACT_ADDRESSES.FUND_TOKEN, FUND_TOKEN_ABI, signer);
		const mutualFund = new Contract(CONTRACT_ADDRESSES.MUTUAL_FUND, MUTUAL_FUND_ABI, signer);

		try {
			// Calculate how many pending unregistered FND tokens are already in the contract
			const contractBalance = await fundToken.balanceOf(CONTRACT_ADDRESSES.MUTUAL_FUND);
			const totalShares = await mutualFund.totalShares();
			const totalUnclaimedRewards = await mutualFund.totalUnclaimedRewards();
			
			const allocatedFunds = totalShares + totalUnclaimedRewards;
			const unallocatedFunds = contractBalance > allocatedFunds ? (contractBalance - allocatedFunds) : 0n;
			const requiredAmount = parseUnits(amount, 18);

			// If the contract does not already hold enough unallocated funds, transfer the difference
			if (requiredAmount > unallocatedFunds) {
				const amountToTransfer = requiredAmount - unallocatedFunds;
				
				// Fetch fresh balance to prevent stale React state from falsely blocking the transaction
				const actualWalletBal = await fundToken.balanceOf(account);
				if (actualWalletBal < amountToTransfer) {
					throw new Error(`Insufficient FND balance. Your wallet has ${formatUnits(actualWalletBal, 18)} FND. You are trying to distribute ${amount} FND. (The contract currently holds ${formatUnits(unallocatedFunds, 18)} unallocated FND, so you still need to transfer ${formatUnits(amountToTransfer, 18)} FND from your wallet). Please check if your CONTRACT_ADDRESSES in useWeb3.js point to the token you actually minted.`);
				}

				// Auto-approve the mutual fund to take the distribution amount if not enough allowance
				const allowance = await fundToken.allowance(account, CONTRACT_ADDRESSES.MUTUAL_FUND);
				if (allowance < amountToTransfer) {
					const maxUint256 = "115792089237316195423570985008687907853269984665640564039457584007913129639935";
					const txApp = await fundToken.approve(CONTRACT_ADDRESSES.MUTUAL_FUND, maxUint256);
					await txApp.wait();
				}

				// First, transfer the tokens to the contract
				const txTransfer = await fundToken.transfer(CONTRACT_ADDRESSES.MUTUAL_FUND, amountToTransfer);
				await txTransfer.wait();
			}

			// Then, call distributeFunds to process the transferred tokens
			const txDistribute = await mutualFund.distributeFunds();
			await txDistribute.wait();

			await loadData();
		} catch (error) {
			console.error("Distribution Error Details:", error);
			throw error;
		}
	};

	return {
		account,
		isOwner,
		networkOk,
		connectWallet,
		switchAccount,
		balances,
		approveContract,
		purchaseShares,
		claimRewards,
		distributeFunds
	};
}
