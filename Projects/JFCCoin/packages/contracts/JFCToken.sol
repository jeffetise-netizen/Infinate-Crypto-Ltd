// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title JFCToken (JFC Coin V2)
 * @author Infinate Crypto Ltd
 * @notice Capped, burnable, pausable ERC-20 token with 10M initial supply and 100M max supply.
 */
contract JFCToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable {
    uint256 public constant INITIAL_SUPPLY = 10_000_000 * 10 ** 18;
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10 ** 18;

    constructor(address initialOwner)
        ERC20("JFC Coin", "JFC")
        Ownable(initialOwner)
    {
        require(initialOwner != address(0), "JFC: Invalid owner");
        _mint(initialOwner, INITIAL_SUPPLY);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Exceeds JFC MAX_SUPPLY");
        _mint(to, amount);
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
}
