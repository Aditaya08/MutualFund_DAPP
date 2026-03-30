// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

// A mock ERC20 token for the mutual fund distributions to allow local/Sepolia testing.
contract FundToken is ERC20, Ownable {
    constructor() ERC20("Fund Token", "FND") Ownable(msg.sender) {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    // Allows owner to mint more tokens for test users
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
