/**
 * Read-only JFCAI market-signal helper (SMA + spread + volatility summary).
 * Informational telemetry only — never triggers automated trades.
 */

export function simpleMovingAverage(prices) {
  if (!Array.isArray(prices) || prices.length === 0) {
    throw new Error('prices must be a non-empty array.');
  }
  const sum = prices.reduce((acc, v) => acc + Number(v), 0);
  return sum / prices.length;
}

export function evaluateSpreadBps(bid, ask) {
  if (!(bid > 0 && ask > 0 && ask >= bid)) {
    throw new Error('Invalid bid/ask prices.');
  }
  const mid = (bid + ask) / 2;
  return Number((((ask - bid) / mid) * 10_000).toFixed(2));
}
