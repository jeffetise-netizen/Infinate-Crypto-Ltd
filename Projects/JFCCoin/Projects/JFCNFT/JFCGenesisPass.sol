// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title JFCGenesisPass
 * @notice Ecosystem NFT pass subproject contract (mirrors packages/contracts/JFCGenesisPass.sol).
 */
contract JFCGenesisPass is ERC721, Ownable {
    uint256 public constant MAX_PASSES = 1000;
    uint256 private _nextTokenId = 1;

    constructor(address initialOwner)
        ERC721("JFC Genesis Pass", "JFCPASS")
        Ownable(initialOwner)
    {}

    function mintPass(address to) external onlyOwner returns (uint256 tokenId) {
        require(_nextTokenId <= MAX_PASSES, "Max passes minted");
        tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
    }
}
