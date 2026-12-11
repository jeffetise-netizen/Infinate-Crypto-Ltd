export const JFC_THEME = {
  background: '#0b1120',
  surface: '#111c33',
  border: '#1e293b',
  primary: '#10b981',
  accent: '#f59e0b',
  text: '#f8fafc',
  muted: '#94a3b8',
};

export function shortenAddress(address, chars = 4) {
  if (!address || address.length < chars * 2 + 2) return address || '—';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatTokenAmount(rawValue, decimals = 18, precision = 4) {
  const value = BigInt(rawValue ?? 0);
  const divisor = 10n ** BigInt(decimals);
  const whole = value / divisor;
  const frac = (value % divisor).toString().padStart(decimals, '0').slice(0, precision);
  return `${whole.toLocaleString('en-US')}.${frac}`;
}
