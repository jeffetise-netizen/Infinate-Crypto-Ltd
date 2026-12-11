
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title JFC Coin
 * @author Infinate Crypto Ltd
 * @notice Fixed-supply ERC-20 token.
 * Initial supply is allocated to the nominated company recipient.
 */
contract JFCCoin is ERC20 {

    uint256 public constant INITIAL_SUPPLY = 1_000_000 * 10 ** 18;

    address public immutable initialRecipient;

    constructor(address initialRecipient_)
        ERC20("JFC Coin", "JFC")
    {
        require(
            initialRecipient_ != address(0),
            "JFC: Invalid recipient"
        );

        initialRecipient = initialRecipient_;

        _mint(initialRecipient_, INITIAL_SUPPLY);
    }
}
