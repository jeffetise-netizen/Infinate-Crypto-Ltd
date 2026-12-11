import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { Wallet } from 'ethers';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const pass = await rl.question('Create a NEW strong password for your Mainnet deployer keystore: ');
rl.close();

if (!pass || pass.length < 10) {
  throw new Error('Password must be at least 10 characters.');
}

const wallet = Wallet.createRandom();
const walletsDir = path.join(process.env.USERPROFILE, 'InfinateCrypto', 'Wallets');
fs.mkdirSync(walletsDir, { recursive: true });

const filename = `mainnet-deployer-${wallet.address.toLowerCase()}.json`;
const fullPath = path.join(walletsDir, filename);

console.log('Encrypting new Mainnet deployer keystore (takes a few seconds)...');
const encrypted = await wallet.encrypt(pass);
fs.writeFileSync(fullPath, encrypted, 'utf8');

console.log('--------------------------------------------------');
console.log('NEW MAINNET DEPLOYER ADDRESS:', wallet.address);
console.log('SAVED KEYSTORE FILE:', fullPath);
console.log('IMPORTANT: Back up this JSON file and your password offline!');
