import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { Wallet } from 'ethers';

// Read current KEYSTORE_PATH from .env
const envText = fs.readFileSync('.env', 'utf8');
const match = envText.match(/^KEYSTORE_PATH=(.+)$/m);
if (!match) throw new Error('KEYSTORE_PATH not found in .env');

const oldPath = match[1].trim().replace(/^"|"$/g, '');
if (!fs.existsSync(oldPath)) throw new Error(`Keystore file not found at: ${oldPath}`);

const dir = path.dirname(oldPath);
const newPath = path.join(dir, 'sepolia-deployer-0x8b76f19c87851c0aee5c88472fa37db4063f16f5-rotated.json');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const oldPass = await rl.question('Enter CURRENT keystore password: ');
const newPass = await rl.question('Enter NEW strong keystore password: ');
rl.close();

const json = fs.readFileSync(oldPath, 'utf8');
const wallet = await Wallet.fromEncryptedJson(json, oldPass);
const newJson = await wallet.encrypt(newPass);

fs.writeFileSync(newPath, newJson, 'utf8');
const updatedEnv = envText.replace(/^KEYSTORE_PATH=.+$/m, `KEYSTORE_PATH=${newPath}`);
fs.writeFileSync('.env', updatedEnv, 'utf8');
fs.unlinkSync(oldPath);

console.log('Keystore rotated and .env updated successfully!');
console.log('Verified public address:', wallet.address);
console.log('New keystore path:', newPath);
