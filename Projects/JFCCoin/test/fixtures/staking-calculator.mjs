/**
 * Read-only JFC Staking Reward Calculator (simulation helper).
 * Uses BigInt 18-decimal precision to avoid floating-point drift.
 */

const WEI_PER_JFC = 10n ** 18n;

export function calculateStakingRewards({ principalJfc, aprBps, durationDays }) {
  if (principalJfc < 0 || aprBps < 0 || durationDays < 0) {
    throw new Error('principalJfc, aprBps, and durationDays must be non-negative.');
  }
  const principalWei = BigInt(Math.round(Number(principalJfc) * 1e6)) * (WEI_PER_JFC / 1_000_000n);
  const rewardWei = (principalWei * BigInt(aprBps) * BigInt(durationDays)) / (10_000n * 365n);
  const totalWei = principalWei + rewardWei;

  return {
    principalJfc: Number(principalWei) / 1e18,
    rewardJfc: Number(rewardWei) / 1e18,
    totalJfc: Number(totalWei) / 1e18,
    aprPercent: aprBps / 100,
    durationDays,
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const sample = calculateStakingRewards({ principalJfc: 10000, aprBps: 850, durationDays: 90 });
  console.log('JFC Staking Simulation (8.50% APR, 90 days):', sample);
}
