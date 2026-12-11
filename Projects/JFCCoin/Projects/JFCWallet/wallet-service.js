/**
 * Read-only JFC Wallet balance lookup service using ethers JsonRpcProvider.
 */
import { Contract, JsonRpcProvider, formatEther, formatUnits, isAddress } from 'ethers';

const ABI = ['function balanceOf(address) view returns (uint256)'];

export async function readWalletSummary({ rpcUrl, tokenAddress, holderAddress }) {
  if (!isAddress(tokenAddress) || !isAddress(holderAddress)) {
    throw new Error('Invalid token or holder address.');
  }
  const provider = new JsonRpcProvider(rpcUrl);
  try {
    const token = new Contract(tokenAddress, ABI, provider);
    const [ethBalance, jfcBalance] = await Promise.all([
      provider.getBalance(holderAddress),
      token.balanceOf(holderAddress),
    ]);
    return {
      address: holderAddress,
      ethFormatted: formatEther(ethBalance),
      jfcFormatted: formatUnits(jfcBalance, 18),
    };
  } finally {
    await provider.destroy();
  }
}
