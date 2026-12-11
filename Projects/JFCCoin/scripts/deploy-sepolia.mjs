import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { JsonRpcProvider, Wallet, ContractFactory, formatUnits, formatEther } from 'ethers';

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

const RPC_URL = process.env.ETHEREUM_SEPOLIA_RPC_URL;
const KEYSTORE_PATH = process.env.KEYSTORE_PATH;
const EXPECTED_CHAIN_ID = 11155111n;

if (!RPC_URL) throw new Error('Missing ETHEREUM_SEPOLIA_RPC_URL in .env');
if (!KEYSTORE_PATH || !fs.existsSync(KEYSTORE_PATH)) {
  throw new Error('Keystore not found. Run: node scripts/create-wallet.mjs');
}

const artifactPath = path.resolve('artifacts', 'JFCCoin.json');
if (!fs.existsSync(artifactPath)) {
  throw new Error('Artifact not found. Run: node scripts/compile.mjs');
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question('Enter your keystore password to deploy JFCCoin to Sepolia: ');
rl.close();

console.log('Decrypting wallet...');
const keystoreJson = fs.readFileSync(KEYSTORE_PATH, 'utf8');
const unlockedWallet = await Wallet.fromEncryptedJson(keystoreJson, password);

const provider = new JsonRpcProvider(RPC_URL);
const network = await provider.getNetwork();
if (network.chainId !== EXPECTED_CHAIN_ID) {
  throw new Error(`Wrong network. Expected Sepolia (11155111), got ${network.chainId}`);
}

const signer = unlockedWallet.connect(provider);
const balance = await provider.getBalance(signer.address);
console.log(`Deployer: ${signer.address}`);
console.log(`Sepolia ETH Balance: ${formatEther(balance)} ETH`);

if (balance === 0n) {
  throw new Error('Zero Sepolia ETH balance. Fund your address from a Sepolia faucet first.');
}

const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
const factory = new ContractFactory(artifact.abi, artifact.bytecode, signer);

console.log('Deploying JFC Coin to Ethereum Sepolia...');
const token = await factory.deploy("0x234CE19a5d5c1981a667370fa95103481BA618Ee");
const deployTx = token.deploymentTransaction();
console.log(`Tx Hash: ${deployTx.hash}`);

await token.waitForDeployment();
const contractAddress = await token.getAddress();
const receipt = await deployTx.wait();

const name = await token.name();
const symbol = await token.symbol();
const decimals = Number(await token.decimals());
const totalSupply = await token.totalSupply();

fs.mkdirSync('deployments', { recursive: true });
const deploymentRecord = {
  project: 'Infinate Crypto Ltd',
  contract: 'JFCCoin',
  tokenName: name,
  tokenSymbol: symbol,
  decimals,
  totalSupply: totalSupply.toString(),
  chainId: 11155111,
  network: 'Ethereum Sepolia Testnet',
  contractAddress,
  deployer: signer.address,
  transactionHash: deployTx.hash,
  deploymentBlock: receipt.blockNumber,
  deployedAt: new Date().toISOString(),
  explorerUrl: `https://sepolia.etherscan.io/address/${contractAddress}`
};

const outPath = path.resolve('deployments', 'sepolia-11155111.json');
fs.writeFileSync(outPath, JSON.stringify(deploymentRecord, null, 2), 'utf8');

console.log('\n========================================');
console.log('SEPOLIA DEPLOYMENT COMPLETE');
console.log('========================================');
console.log(`Contract: ${contractAddress}`);
console.log(`Supply:   ${formatUnits(totalSupply, decimals)} ${symbol}`);
console.log(`Explorer: ${deploymentRecord.explorerUrl}`);
console.log(`Saved:    ${outPath}`);
