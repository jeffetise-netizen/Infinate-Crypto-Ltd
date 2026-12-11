/**
 * Read-only RPC health check for Local Geth (1337) and Sepolia (11155111).
 */
export async function checkJsonRpc(rpcUrl, expectedChainId) {
  const res = await fetch(rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const payload = await res.json();
  const chainId = Number(BigInt(payload.result));
  return { rpcUrl, chainId, matchesExpected: chainId === expectedChainId };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const endpoints = [
    ['http://127.0.0.1:8545', 1337],
    ['https://ethereum-sepolia-rpc.publicnode.com', 11155111],
  ];
  for (const [url, expected] of endpoints) {
    try {
      console.log(await checkJsonRpc(url, expected));
    } catch (err) {
      console.log({ rpcUrl: url, expectedChainId: expected, status: 'offline', error: err.message });
    }
  }
}
