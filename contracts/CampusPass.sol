// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title CampusPass
 * @notice Gasless NFT Achievement Badge Platform
 * @dev ERC721 with EIP-2771 meta-transaction support for gasless minting via UGF
 *      Deployed on Base Sepolia Testnet
 */
contract CampusPass is ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;

    /* ─── State ──────────────────────────────── */
    Counters.Counter private _tokenIdCounter;

    // Trusted forwarder for EIP-2771 gasless transactions (UGF Relayer)
    address public trustedForwarder;

    // Badge metadata mapping
    struct BadgeData {
        string recipientName;
        string eventName;
        string achievementTitle;
        uint256 mintedAt;
        address mintedTo;
    }

    mapping(uint256 => BadgeData) public badgeData;
    mapping(address => uint256[]) private _userTokens;

    /* ─── Events ─────────────────────────────── */
    event BadgeMinted(
        uint256 indexed tokenId,
        address indexed recipient,
        string recipientName,
        string eventName,
        string achievementTitle
    );

    event ForwarderUpdated(address indexed newForwarder);

    /* ─── Constructor ────────────────────────── */
    constructor(address _trustedForwarder)
        ERC721("CampusPass Achievement Badge", "CPAB")
        Ownable(msg.sender)
    {
        trustedForwarder = _trustedForwarder;
    }

    /* ─── EIP-2771 Context ───────────────────── */
    function isTrustedForwarder(address forwarder) public view returns (bool) {
        return forwarder == trustedForwarder;
    }

    function _msgSender() internal view override returns (address sender) {
        if (isTrustedForwarder(msg.sender) && msg.data.length >= 20) {
            // Extract original sender from calldata (appended by forwarder)
            assembly {
                sender := shr(96, calldataload(sub(calldatasize(), 20)))
            }
        } else {
            sender = msg.sender;
        }
    }

    /* ─── Core Functions ─────────────────────── */

    /**
     * @notice Mint a new achievement badge NFT
     * @dev Can be called directly OR via UGF trusted forwarder (gasless)
     * @param to Recipient wallet address
     * @param tokenURI_ IPFS URI containing badge metadata JSON
     * @param recipientName Full name of the achievement recipient
     * @param eventName Name of the event/course/hackathon
     * @param achievementTitle Specific achievement earned
     */
    function mintBadge(
        address to,
        string calldata tokenURI_,
        string calldata recipientName,
        string calldata eventName,
        string calldata achievementTitle
    ) external returns (uint256) {
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI_);

        badgeData[tokenId] = BadgeData({
            recipientName: recipientName,
            eventName: eventName,
            achievementTitle: achievementTitle,
            mintedAt: block.timestamp,
            mintedTo: to
        });

        _userTokens[to].push(tokenId);

        emit BadgeMinted(tokenId, to, recipientName, eventName, achievementTitle);

        return tokenId;
    }

    /**
     * @notice Get all token IDs owned by a user
     * @param user Wallet address to query
     */
    function getTokensByOwner(address user) external view returns (uint256[] memory) {
        return _userTokens[user];
    }

    /**
     * @notice Get badge metadata for a token
     * @param tokenId The NFT token ID
     */
    function getBadgeData(uint256 tokenId) external view returns (BadgeData memory) {
        require(_ownerOf(tokenId) != address(0), "CampusPass: Token does not exist");
        return badgeData[tokenId];
    }

    /**
     * @notice Total supply of minted badges
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIdCounter.current();
    }

    /* ─── Admin Functions ─────────────────────── */

    /**
     * @notice Update the trusted UGF forwarder address
     * @param _newForwarder New forwarder contract address
     */
    function setTrustedForwarder(address _newForwarder) external onlyOwner {
        trustedForwarder = _newForwarder;
        emit ForwarderUpdated(_newForwarder);
    }
}
