import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { JsonRpcProvider, Wallet, ContractFactory, formatUnits, formatEther } from 'ethers';

const TREASURY_RECIPIENT = '0x234CE19a5d5c1981a667370fa95103481BA618Ee';

async function main() {
  if (process.env.CONFIRM_MAINNET !== 'YES') {
    throw new Error('Safety lock: Set $env:CONFIRM_MAINNET="YES" before deploying to Ethereum Mainnet.');
  }
  const rpcUrl = process.env.ETHEREUM_MAINNET_RPC_URL;
  if (!rpcUrl) throw new Error('ETHEREUM_MAINNET_RPC_URL missing in .env');

  const provider = new JsonRpcProvider(rpcUrl);
  const net = await provider.getNetwork();
  if (Number(net.chainId) !== 1) throw new Error(`Expected Mainnet (1), got ${net.chainId}`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const password = await rl.question('Enter Mainnet deployer keystore password: ');
  rl.close();

  const keystoreJson = fs.readFileSync(process.env.KEYSTORE_PATH, 'utf8');
  const wallet = (await Wallet.fromEncryptedJson(keystoreJson, password)).connect(provider);

  const ethBal = await provider.getBalance(wallet.address);
  console.log('Deployer:', wallet.address, '| Mainnet ETH:', formatEther(ethBal));

  const artifact = JSON.parse(fs.readFileSync(path.resolve('artifacts', 'JFCCoin.json'), 'utf8'));
  const factory = new ContractFactory(artifact.abi, artifact.bytecode, wallet);

  console.log('Deploying JFCCoin to Ethereum Mainnet with recipient:', TREASURY_RECIPIENT);
  const token = await factory.deploy(TREASURY_RECIPIENT);
  await token.waitForDeployment();

  const address = await token.getAddress();
  const bal = await token.balanceOf(TREASURY_RECIPIENT);

  const record = {
    project: 'Infinate Crypto Ltd',
    contract: 'JFCCoin',
    tokenName: 'JFC Coin',
    tokenSymbol: 'JFC',
    chainId: 1,
    network: 'Ethereum Mainnet',
    contractAddress: address,
    treasuryHolder: TREASURY_RECIPIENT,
    treasuryBalance: formatUnits(bal, 18),
    deployedAt: new Date().toISOString()
  };

  fs.writeFileSync(path.resolve('deployments', 'mainnet-1.json'), JSON.stringify(record, null, 2));
  console.log('MAINNET DEPLOYMENT CONFIRMED:', address);
  console.log('Verified Treasury Balance:', record.treasuryBalance, 'JFC');
}

main().catch((err) => { console.error(err.message || err); process.exit(1); });
