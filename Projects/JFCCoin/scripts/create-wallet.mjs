import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { Wallet } from 'ethers';

const walletsDir = 'C:\\InfinateCrypto\\Wallets';
fs.mkdirSync(walletsDir, { recursive: true });

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question('Enter a password (min 8 chars) to encrypt your Sepolia wallet: ');
rl.close();

if (!password || password.length < 8) {
  throw new Error('Password must be at least 8 characters.');
}

const wallet = Wallet.createRandom();
console.log('Encrypting keystore...');
const keystoreJson = await wallet.encrypt(password);

const fileName = `sepolia-deployer-${wallet.address.toLowerCase()}.json`;
const fullPath = path.join(walletsDir, fileName);
fs.writeFileSync(fullPath, keystoreJson, 'utf8');

const envPath = path.resolve('.env');
let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : 'ETHEREUM_SEPOLIA_RPC_URL=https://publicnode.com\n';
if (/^KEYSTORE_PATH=/m.test(envContent)) {
  envContent = envContent.replace(/^KEYSTORE_PATH=.*/m, `KEYSTORE_PATH=${fullPath}`);
} else {
  envContent += `\nKEYSTORE_PATH=${fullPath}\n`;
}
fs.writeFileSync(envPath, envContent, 'utf8');

console.log('\n========================================');
console.log('SEPOLIA WALLET CREATED');
console.log('========================================');
console.log(`Address:  ${wallet.address}`);
console.log(`Keystore: ${fullPath}`);
console.log('Saved KEYSTORE_PATH to .env');
console.log('Next: Fund this address with free Sepolia ETH for gas.');
