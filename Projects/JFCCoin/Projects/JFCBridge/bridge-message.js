/**
 * JFCBridge deterministic cross-chain message builder & validator (off-chain relayer scaffold).
 */
import { keccak256, solidityPacked } from 'ethers';

export function buildBridgeTransferMessage({
  sourceChainId,
  targetChainId,
  tokenAddress,
  sender,
  recipient,
  amountWei,
  nonce,
}) {
  const payloadHash = keccak256(
    solidityPacked(
      ['uint256', 'uint256', 'address', 'address', 'address', 'uint256', 'uint256'],
      [sourceChainId, targetChainId, tokenAddress, sender, recipient, BigInt(amountWei), BigInt(nonce)],
    ),
  );
  return {
    sourceChainId,
    targetChainId,
    tokenAddress,
    sender,
    recipient,
    amountWei: BigInt(amountWei).toString(),
    nonce: BigInt(nonce).toString(),
    payloadHash,
  };
}
