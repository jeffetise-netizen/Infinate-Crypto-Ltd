/**
 * JFCDEX constant-product AMM math (x * y = k) for pool quoting and LP share calculation.
 */

export function getAmountOut(amountIn, reserveIn, reserveOut, feeBps = 30n) {
  const inAmt = BigInt(amountIn);
  const rIn = BigInt(reserveIn);
  const rOut = BigInt(reserveOut);
  if (inAmt <= 0n || rIn <= 0n || rOut <= 0n) {
    throw new Error('Inputs and reserves must be positive.');
  }
  const inWithFee = inAmt * (10_000n - BigInt(feeBps));
  return (inWithFee * rOut) / (rIn * 10_000n + inWithFee);
}

export function integerSqrt(value) {
  let x = BigInt(value);
  if (x < 0n) throw new Error('Square root of negative number');
  if (x < 2n) return x;
  let z = (x + 1n) / 2n;
  let y = x;
  while (z < y) {
    y = z;
    z = (x / z + z) / 2n;
  }
  return y;
}

export function calculateInitialLpShares(amountA, amountB) {
  const shares = integerSqrt(BigInt(amountA) * BigInt(amountB));
  if (shares <= 0n) throw new Error('Insufficient initial liquidity.');
  return shares;
}
