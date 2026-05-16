// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MockUSD
 * @notice A mock stablecoin for the CampusPass achievement platform.
 * @dev Used to pay for gasless NFT mints via UGF.
 */
contract MockUSD is ERC20, Ownable {
    constructor() ERC20("Mock USD", "mUSD") Ownable(msg.sender) {
        // Mint 1 million mUSD to the deployer for distribution
        _mint(msg.sender, 1000000 * 10**decimals());
    }

    /**
     * @notice Faucet function for users to get test tokens
     * @param to Recipient address
     * @param amount Amount to mint (18 decimals)
     */
    function faucet(address to, uint256 amount) external {
        _mint(to, amount);
    }

    /**
     * @notice Decimals match standard stablecoins
     */
    function decimals() public view virtual override returns (uint8) {
        return 18;
    }
}
