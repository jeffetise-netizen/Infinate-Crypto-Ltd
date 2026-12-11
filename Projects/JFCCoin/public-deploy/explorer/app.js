const $ = (id) => document.getElementById(id);

const ERC20_ABI = [
  'function symbol() view returns (string)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
];

function getSelection() {
  const [rpcUrl, tokenAddress] = $('rpcSelect').value.split('|');
  return { rpcUrl, tokenAddress };
}

async function loadOverview() {
  const { rpcUrl, tokenAddress } = getSelection();
  $('blocksList').textContent = 'Querying RPC...';

  try {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const token = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const [network, blockNumber, totalSupply, symbol] = await Promise.all([
      provider.getNetwork(),
      provider.getBlockNumber(),
      token.totalSupply(),
      token.symbol(),
    ]);

    $('chainId').textContent = String(network.chainId);
    $('latestBlock').textContent = String(blockNumber);
    $('totalSupply').textContent = `${Number(ethers.formatUnits(totalSupply, 18)).toLocaleString()} ${symbol}`;

    const blockNumbers = [];
    for (let i = 0; i < 5 && blockNumber - i >= 0; i++) {
      blockNumbers.push(blockNumber - i);
    }
    const blocks = await Promise.all(blockNumbers.map((n) => provider.getBlock(n)));
    const container = $('blocksList');
    container.replaceChildren();

    for (const block of blocks) {
      if (!block) continue;
      const row = document.createElement('div');
      row.className = 'block-row';
      const left = document.createElement('span');
      left.textContent = `Block #${block.number} · ${block.transactions.length} txs`;
      const right = document.createElement('span');
      right.className = 'mono muted';
      right.textContent = `${block.hash.slice(0, 14)}...`;
      row.append(left, right);
      container.append(row);
    }
  } catch (err) {
    $('blocksList').textContent = `RPC error: ${err.message}`;
  }
}

async function lookupAddress() {
  const addr = $('addressInput').value.trim();
  if (!ethers.isAddress(addr)) {
    $('lookupResult').textContent = 'Enter a valid 0x address.';
    return;
  }
  const { rpcUrl, tokenAddress } = getSelection();
  try {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const token = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const [jfc, eth] = await Promise.all([
      token.balanceOf(addr),
      provider.getBalance(addr),
    ]);
    $('lookupResult').textContent = `${addr} -> ${ethers.formatUnits(jfc, 18)} JFC | ${ethers.formatEther(eth)} ETH`;
  } catch (err) {
    $('lookupResult').textContent = `Lookup error: ${err.message}`;
  }
}

$('refreshBtn').addEventListener('click', loadOverview);
$('lookupBtn').addEventListener('click', lookupAddress);
$('rpcSelect').addEventListener('change', loadOverview);
void loadOverview();
