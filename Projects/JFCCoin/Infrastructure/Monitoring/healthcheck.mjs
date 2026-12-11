/**
 * Local service and RPC monitoring probe.
 */
export async function probeHttp(url, timeoutMs = 4000) {
  const started = Date.now();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    return { url, ok: res.ok, status: res.status, latencyMs: Date.now() - started };
  } catch (err) {
    return { url, ok: false, error: err.message, latencyMs: Date.now() - started };
  }
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const targets = [
    'http://127.0.0.1:3030/api/status',
    'http://127.0.0.1:8545',
  ];
  for (const target of targets) {
    console.log(await probeHttp(target));
  }
}
