import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JsonRpcProvider, Contract, parseUnits } from 'ethers';

const deployment = JSON.parse(fs.readFileSync(path.resolve('deployments', 'sepolia-11155111.json'), 'utf8'));
const artifact = JSON.parse(fs.readFileSync(path.resolve('artifacts', 'JFCCoin.json'), 'utf8'));
const provider = new JsonRpcProvider('https://ethereum-sepolia-rpc.publicnode.com');
const token = new Contract(deployment.contractAddress, artifact.abi, provider);

test('JFCCoin metadata and fixed 1,000,000 supply on Sepolia', async () => {
  const [name, symbol, decimals, totalSupply] = await Promise.all([
    token.name(),
    token.symbol(),
    token.decimals(),
    token.totalSupply()
  ]);

  assert.equal(name, 'JFC Coin');
  assert.equal(symbol, 'JFC');
  assert.equal(Number(decimals), 18);
  assert.equal(totalSupply, parseUnits('1000000', 18));
});

test('JFCCoin on-chain transfer balances verified', async () => {
  const recipientBalance = await token.balanceOf('0x3B920164B40723034917575541A281CC639a19AE');
  assert.equal(recipientBalance, parseUnits('200', 18));
});
