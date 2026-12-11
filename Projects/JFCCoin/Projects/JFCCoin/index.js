export const JFC_COIN_SPEC = {
  name: 'JFC Coin',
  symbol: 'JFC',
  decimals: 18,
  deployments: {
    localGeth: { chainId: 1337, address: '0x3A220f351252089D385b29beca14e27F204c296A', totalSupply: '1000000' },
    sepolia: { chainId: 11155111, address: '0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3', totalSupply: '1000000' },
  },
};

export function formatJfcSupply(weiAmount) {
  const value = BigInt(weiAmount);
  return `${(value / 10n ** 18n).toLocaleString('en-US')} JFC`;
}
