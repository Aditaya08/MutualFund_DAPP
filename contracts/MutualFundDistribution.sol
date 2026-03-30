// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

// This contract leverages a Pull over Push pattern to efficiently and securely distribute funds.
// This ensures that the gas cost remains constant O(1) regardless of the number of customers.
contract MutualFundDistribution is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public fundToken; // Address of the mutual fund token
    uint256 public distributionInterval; // Interval in seconds for distribution
    uint256 public lastDistributionTime;

    uint256 public totalShares;
    uint256 public totalUnclaimedRewards;
    uint256 public rewardPerShare;

    mapping(address => uint256) public shares; // Customer address => shares held
    mapping(address => uint256) public rewardDebt; // Mathematical tracker for claims
    mapping(address => uint256) public lastClaimTime; // Customer address => last claim time

    address[] public customers;
    mapping(address => bool) public isCustomer;

    event Distribution(uint256 amount);
    event SharePurchase(address indexed customer, uint256 amount);
    event Claimed(address indexed customer, uint256 amount);

    constructor(address _fundToken, uint256 _distributionInterval) Ownable(msg.sender) {
        require(_fundToken != address(0), "Invalid token address");
        fundToken = IERC20(_fundToken);
        distributionInterval = _distributionInterval;
        lastDistributionTime = block.timestamp;
    }

    // Allows customers to purchase shares using the ERC20 token
    function purchaseShares(uint256 _amount) external nonReentrant {
        require(_amount > 0, "Amount must be greater than 0");

        // Before updating shares, claim any pending rewards to ensure debt calculation strictly applies to new shares
        _claimRewards(msg.sender);

        fundToken.safeTransferFrom(msg.sender, address(this), _amount);

        if (!isCustomer[msg.sender]) {
            customers.push(msg.sender);
            isCustomer[msg.sender] = true;
        }

        shares[msg.sender] += _amount;
        totalShares += _amount;

        // Update reward debt after adding new shares
        rewardDebt[msg.sender] = (shares[msg.sender] * rewardPerShare) / 1e18;

        emit SharePurchase(msg.sender, _amount);
    }

    // Distributes funds proportionally to share holdings
    // Uses Pull over Push: safely registers new yields without out-of-gas vulnerability
    function distributeFunds() external onlyOwner {
        require(block.timestamp >= lastDistributionTime + distributionInterval, "Distribution interval not reached");
        require(totalShares > 0, "No shares held");

        uint256 contractBalance = fundToken.balanceOf(address(this));
        
        // Safety check to ensure we only distribute yields, not principal shares or already allocated rewards
        uint256 allocatedFunds = totalShares + totalUnclaimedRewards;
        require(contractBalance > allocatedFunds, "No new funds to distribute");
        
        uint256 distributionAmount = contractBalance - allocatedFunds;
        
        // Update global accumulators safely
        rewardPerShare += (distributionAmount * 1e18) / totalShares;
        totalUnclaimedRewards += distributionAmount;
        lastDistributionTime = block.timestamp;

        emit Distribution(distributionAmount);
    }

    function _claimRewards(address account) internal {
        if (shares[account] == 0) return;

        uint256 pending = ((shares[account] * rewardPerShare) / 1e18) - rewardDebt[account];
        if (pending > 0) {
            rewardDebt[account] = (shares[account] * rewardPerShare) / 1e18;
            totalUnclaimedRewards -= pending;
            lastClaimTime[account] = block.timestamp;
            
            fundToken.safeTransfer(account, pending);
            emit Claimed(account, pending);
        }
    }

    // Allows for individual claim of rewards after the distribution interval has elapsed
    function claimRewards() external nonReentrant {
        require(shares[msg.sender] > 0, "No shares held");
        require(block.timestamp >= lastClaimTime[msg.sender] + distributionInterval, "Claim interval not reached");
        
        uint256 pending = ((shares[msg.sender] * rewardPerShare) / 1e18) - rewardDebt[msg.sender];
        require(pending > 0, "No rewards to distribute");

        _claimRewards(msg.sender);
    }

    function getTotalShares() external view returns (uint256) {
        return totalShares;
    }

    // Retrieves a list of all customers who hold shares
    function getCustomers() external view returns (address[] memory) {
        return customers;
    }

    function setDistributionInterval(uint256 _interval) external onlyOwner {
        distributionInterval = _interval;
    }

    function setFundToken(address _tokenAddress) external onlyOwner {
        require(_tokenAddress != address(0), "Invalid token address");
        fundToken = IERC20(_tokenAddress);
    }
}
