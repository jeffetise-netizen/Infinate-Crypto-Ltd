// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title JFCGenesisPass
 * @author Infinate Crypto Ltd
 * @notice Capped ERC-721 membership pass for the Infinate Crypto ecosystem.
 */
contract JFCGenesisPass is ERC721, Ownable {
    uint256 public constant MAX_PASSES = 1000;
    uint256 private _nextTokenId = 1;
    string private _baseTokenUri;

    constructor(address initialOwner, string memory baseUri_)
        ERC721("JFC Genesis Pass", "JFCPASS")
        Ownable(initialOwner)
    {
        _baseTokenUri = baseUri_;
    }

    function totalMinted() external view returns (uint256) {
        return _nextTokenId - 1;
    }

    function mintPass(address to) external onlyOwner returns (uint256 tokenId) {
        require(_nextTokenId <= MAX_PASSES, "JFCGenesisPass: Cap reached");
        tokenId = _nextTokenId;
        _nextTokenId += 1;
        _safeMint(to, tokenId);
    }

    function _baseURI() internal view override returns (string memory) {
        return _baseTokenUri;
    }
}
