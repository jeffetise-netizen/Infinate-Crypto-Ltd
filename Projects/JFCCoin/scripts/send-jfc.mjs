import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { JsonRpcProvider, Wallet, Contract, parseUnits, formatUnits, isAddress } from 'ethers';

function loadEnv(envFile = '.env') {
  if (!fs.existsSync(envFile)) return;
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

loadEnv();

const [recipient, amountStr] = process.argv.slice(2);
if (!recipient || !amountStr || !isAddress(recipient)) {
  console.error('Usage: node scripts/send-jfc.mjs <recipientAddress> <amount>');
  process.exit(1);
}

const deploymentPath = path.resolve('deployments', 'sepolia-11155111.json');
const artifactPath = path.resolve('artifacts', 'JFCCoin.json');

if (!fs.existsSync(deploymentPath)) throw new Error('Sepolia deployment not found. Run deploy-sepolia.mjs first.');
if (!fs.existsSync(artifactPath)) throw new Error('Artifact not found. Run compile.mjs first.');

const deployment = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question('Enter your keystore password to sign the JFC transfer: ');
rl.close();

const keystoreJson = fs.readFileSync(process.env.KEYSTORE_PATH, 'utf8');
const unlockedWallet = await Wallet.fromEncryptedJson(keystoreJson, password);

const provider = new JsonRpcProvider(process.env.ETHEREUM_SEPOLIA_RPC_URL);
const signer = unlockedWallet.connect(provider);
const token = new Contract(deployment.contractAddress, artifact.abi, signer);

const amount = parseUnits(amountStr, 18);
console.log(`Sending ${amountStr} JFC from ${signer.address} to ${recipient}...`);

const tx = await token.transfer(recipient, amount);
console.log(`Transaction submitted: https://sepolia.etherscan.io/tx/${tx.hash}`);

const receipt = await tx.wait();
const newBalance = await token.balanceOf(signer.address);

console.log(`Confirmed in block ${receipt.blockNumber}!`);
console.log(`Remaining deployer balance: ${formatUnits(newBalance, 18)} JFC`);
