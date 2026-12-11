const NETWORKS = {
  '11155111': {
    name: 'Ethereum Sepolia',
    chainIdHex: '0xaa36a7',
    tokenAddress: '0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3',
    symbol: 'SepoliaETH',
  },
  '1337': {
    name: 'Local Geth Dev',
    chainIdHex: '0x539',
    tokenAddress: '0x3A220f351252089D385b29beca14e27F204c296A',
    symbol: 'ETH',
  },
};

const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)',
];

let provider = null;
let signer = null;

const $ = (id) => document.getElementById(id);

function setStatus(msg) {
  $('statusMsg').textContent = msg;
}

function activeNetwork() {
  return NETWORKS[$('networkSelect').value];
}

async function ensureSelectedChain() {
  const target = activeNetwork();
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: target.chainIdHex }],
    });
  } catch (err) {
    setStatus(`Switch network to ${target.name} in MetaMask: ${err.message}`);
  }
}

async function refreshBalances() {
  if (!signer || !provider) return;
  const target = activeNetwork();
  const address = await signer.getAddress();
  const token = new ethers.Contract(target.tokenAddress, ERC20_ABI, provider);

  const [ethBal, jfcBal, decimals] = await Promise.all([
    provider.getBalance(address),
    token.balanceOf(address),
    token.decimals().catch(() => 18),
  ]);

  $('walletAddress').textContent = address;
  $('ethBalance').textContent = `${Number(ethers.formatEther(ethBal)).toFixed(4)} ${target.symbol}`;
  $('jfcBalance').textContent = `${Number(ethers.formatUnits(jfcBal, decimals)).toFixed(4)} JFC`;
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus('MetaMask or an EIP-1193 browser wallet is required.');
    return;
  }
  try {
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    await ensureSelectedChain();
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    await refreshBalances();
    setStatus(`Connected on ${activeNetwork().name}.`);
  } catch (err) {
    setStatus(`Connection failed: ${err.message}`);
  }
}

async function watchAsset() {
  if (!window.ethereum) return;
  const target = activeNetwork();
  try {
    await window.ethereum.request({
      method: 'wallet_watchAsset',
      params: {
        type: 'ERC20',
        options: { address: target.tokenAddress, symbol: 'JFC', decimals: 18 },
      },
    });
  } catch (err) {
    setStatus(`Could not add token: ${err.message}`);
  }
}

async function sendTransfer(event) {
  event.preventDefault();
  if (!signer) {
    setStatus('Connect MetaMask first.');
    return;
  }
  const to = $('recipientInput').value.trim();
  const amount = $('amountInput').value.trim();
  if (!ethers.isAddress(to)) {
    setStatus('Invalid recipient address.');
    return;
  }
  try {
    const target = activeNetwork();
    const token = new ethers.Contract(target.tokenAddress, ERC20_ABI, signer);
    setStatus('Confirm transaction in MetaMask...');
    const tx = await token.transfer(to, ethers.parseUnits(amount, 18));
    setStatus(`Transaction submitted: ${tx.hash}`);
    await tx.wait();
    await refreshBalances();
    setStatus(`Transfer confirmed: ${tx.hash}`);
  } catch (err) {
    setStatus(`Transfer failed: ${err.message}`);
  }
}

$('connectBtn').addEventListener('click', connectWallet);
$('refreshBtn').addEventListener('click', refreshBalances);
$('watchBtn').addEventListener('click', watchAsset);
$('transferForm').addEventListener('submit', sendTransfer);
$('networkSelect').addEventListener('change', async () => {
  if (signer) {
    await ensureSelectedChain();
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    await refreshBalances();
  }
});
