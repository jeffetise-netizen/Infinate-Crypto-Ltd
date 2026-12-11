import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import solc from 'solc';
import { getAmountOut, calculateInitialLpShares } from '../Projects/JFCDEX/amm-math.js';
import { buildBridgeTransferMessage } from '../Projects/JFCBridge/bridge-message.js';
import { simpleMovingAverage, evaluateSpreadBps } from '../Projects/JFCAI/market-signals.js';
import { shortenAddress, formatTokenAmount } from '../packages/ui/index.js';
import { calculateStakingRewards } from '../test/fixtures/staking-calculator.mjs';
import { quoteConstantProductOut, priceImpactBps } from '../test/fixtures/dex-quote-client.mjs';

function compileSolidityFile(relativePath) {
  const projectRoot = process.cwd();
  const fullPath = path.resolve(projectRoot, relativePath);
  const source = fs.readFileSync(fullPath, 'utf8');

  function findImports(importPath) {
    const nodeModulesRoot = path.resolve(projectRoot, 'node_modules');
    const resolved = path.resolve(nodeModulesRoot, importPath);
    if (!resolved.startsWith(nodeModulesRoot + path.sep) || !fs.existsSync(resolved)) {
      return { error: `Import not found: ${importPath}` };
    }
    return { contents: fs.readFileSync(resolved, 'utf8') };
  }

  const output = JSON.parse(
    solc.compile(
      JSON.stringify({
        language: 'Solidity',
        sources: { [relativePath]: { content: source } },
        settings: { optimizer: { enabled: true, runs: 200 }, outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } } },
      }),
      { import: findImports },
    ),
  );
  const errors = (output.errors ?? []).filter((d) => d.severity === 'error');
  assert.equal(errors.length, 0, errors.map((e) => e.formattedMessage).join('\n'));
  return output.contracts[relativePath];
}

test('Solidity contracts in packages/contracts compile cleanly', () => {
  const jfcCoin = compileSolidityFile('packages/contracts/JFCCoin.sol');
  const jfcToken = compileSolidityFile('packages/contracts/JFCToken.sol');
  const jfcPass = compileSolidityFile('packages/contracts/JFCGenesisPass.sol');

  assert.ok(jfcCoin.JFCCoin.evm.bytecode.object.length > 0);
  assert.ok(jfcToken.JFCToken.evm.bytecode.object.length > 0);
  assert.ok(jfcPass.JFCGenesisPass.evm.bytecode.object.length > 0);
});

test('JFCDEX and Integrations DEX constant-product math', () => {
  const out = getAmountOut(1000n, 100_000n, 200_000n, 30n);
  const integOut = quoteConstantProductOut({ amountIn: 1000n, reserveIn: 100_000n, reserveOut: 200_000n, feeBps: 30n });
  assert.equal(out, integOut);
  assert.ok(out > 0n && out < 2000n);
  assert.equal(calculateInitialLpShares(100n, 400n), 200n);
  assert.equal(priceImpactBps({ amountIn: 1000n, reserveIn: 99_000n }), 100);
});

test('JFCBridge message hash is deterministic', () => {
  const msg1 = buildBridgeTransferMessage({
    sourceChainId: 1337,
    targetChainId: 11155111,
    tokenAddress: '0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3',
    sender: '0x8b76f19C87851C0aEE5c88472fa37dB4063F16f5',
    recipient: '0x3B920164B40723034917575541A281CC639a19AE',
    amountWei: 100n * 10n ** 18n,
    nonce: 1n,
  });
  const msg2 = buildBridgeTransferMessage({
    sourceChainId: 1337,
    targetChainId: 11155111,
    tokenAddress: '0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3',
    sender: '0x8b76f19C87851C0aEE5c88472fa37dB4063F16f5',
    recipient: '0x3B920164B40723034917575541A281CC639a19AE',
    amountWei: 100n * 10n ** 18n,
    nonce: 1n,
  });
  assert.equal(msg1.payloadHash, msg2.payloadHash);
  assert.match(msg1.payloadHash, /^0x[0-9a-f]{64}$/);
});

test('JFCAI, packages/ui, and Mining staking helpers', () => {
  assert.equal(simpleMovingAverage([10, 20, 30]), 20);
  assert.equal(evaluateSpreadBps(99, 101), 200);
  assert.equal(shortenAddress('0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3'), '0xb9Fe...e7f3');
  assert.equal(formatTokenAmount(1500n * 10n ** 18n), '1,500.0000');

  const stake = calculateStakingRewards({ principalJfc: 1000, aprBps: 1000, durationDays: 365 });
  assert.equal(stake.rewardJfc, 100);
  assert.equal(stake.totalJfc, 1100);
});
