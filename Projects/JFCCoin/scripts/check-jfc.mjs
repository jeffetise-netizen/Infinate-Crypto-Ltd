import fs from 'node:fs';
import path from 'node:path';
import { JsonRpcProvider, Contract, formatUnits, formatEther } from 'ethers';

for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const idx = trimmed.indexOf('=');
  if (idx > 0 && !process.env[trimmed.slice(0, idx).trim()]) {
    process.env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
  }
}

const deployment = JSON.parse(fs.readFileSync(path.resolve('deployments', 'sepolia-11155111.json'), 'utf8'));
const artifact = JSON.parse(fs.readFileSync(path.resolve('artifacts', 'JFCCoin.json'), 'utf8'));
const provider = new JsonRpcProvider(process.env.ETHEREUM_SEPOLIA_RPC_URL);
const token = new Contract(deployment.contractAddress, artifact.abi, provider);

const addresses = process.argv.slice(2).length > 0
  ? process.argv.slice(2)
  : [deployment.deployer, '0x3B920164B40723034917575541A281CC639a19AE'];

console.log('========================================');
console.log('JFC COIN LIVE ON-CHAIN BALANCES (Sepolia)');
console.log(`Contract: ${deployment.contractAddress}`);
console.log('========================================');

for (const addr of addresses) {
  const [jfcBal, ethBal] = await Promise.all([
    token.balanceOf(addr),
    provider.getBalance(addr)
  ]);
  console.log(`Address: ${addr}`);
  console.log(`  JFC Balance: ${formatUnits(jfcBal, 18)} JFC`);
  console.log(`  ETH Balance: ${formatEther(ethBal)} SepoliaETH\n`);
}
