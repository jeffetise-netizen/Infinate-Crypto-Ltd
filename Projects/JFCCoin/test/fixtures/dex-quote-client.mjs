/**
 * Read-only DEX AMM constant-product (x * y = k) quote helper.
 * Calculates expected output with fee basis points without executing swaps.
 */

export function quoteConstantProductOut({ amountIn, reserveIn, reserveOut, feeBps = 30n }) {
  const inAmt = BigInt(amountIn);
  const resIn = BigInt(reserveIn);
  const resOut = BigInt(reserveOut);
  const fee = BigInt(feeBps);

  if (inAmt <= 0n) throw new Error('amountIn must be positive.');
  if (resIn <= 0n || resOut <= 0n) throw new Error('Pool reserves must be positive.');
  if (fee < 0n || fee >= 10_000n) throw new Error('feeBps must be between 0 and 9999.');

  const amountInWithFee = inAmt * (10_000n - fee);
  const numerator = amountInWithFee * resOut;
  const denominator = resIn * 10_000n + amountInWithFee;
  return numerator / denominator;
}

export function priceImpactBps({ amountIn, reserveIn }) {
  const inAmt = BigInt(amountIn);
  const resIn = BigInt(reserveIn);
  if (resIn <= 0n) throw new Error('reserveIn must be positive.');
  return Number((inAmt * 10_000n) / (resIn + inAmt));
}
