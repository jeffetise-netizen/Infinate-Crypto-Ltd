# JFCCoin Project Architecture

- `contracts/JFCCoin.sol` — Fixed-supply 1,000,000 JFC ERC-20 token (deployed to Sepolia & Local Geth).
- `packages/contracts/` — Canonical contracts including `JFCCoin.sol`, `JFCToken.sol` (V2 capped/pausable/burnable), and `JFCGenesisPass.sol`.
- `packages/sdk/` & `packages/config/` & `packages/ui/` — Shared token config, SDK exports, and UI theme utilities.
- `apps/wallet/` & `apps/explorer/` & `apps/web/` — Browser wallet, block/token explorer, and landing page.
- `Projects/` — Ecosystem subproject modules (`JFCCoin`, `JFCWallet`, `JFCDEX`, `JFCBridge`, `JFCNFT`, `JFCAI`).
- `scripts/` & `test/` — Compilation, deployment, balance inspection, and verification tests.
