# Wallet Security Policy

- Never store plaintext private keys, seed phrases, or keystore passwords in Git, `.env.example`, frontend JS, or logs.
- Keep encrypted keystores (`UTC--*` or `sepolia-deployer-*.json`) backed up offline separately from source ZIPs.
- Use hardware wallets or multi-sig safes for any production/mainnet contract admin or treasury roles.
