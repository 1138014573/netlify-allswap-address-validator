# AllSwap Crypto Address Validator

Zero-egress MIT Netlify Build Extension that scans static build outputs (`dist`, `build`, `public`, `_site`) during `onPostBuild` for hardcoded cryptocurrency donation or payout addresses (Bitcoin Bech32/Legacy, Ethereum/EVM, Solana, TRON, TON, XRP) and flags truncated or malformed strings before deployment.

## Features
- **Zero External Network Calls**: All format & length checks run locally inside Netlify Build CI.
- **Multi-Chain Coverage**: Bitcoin (`bc1...`, `1...`, `3...`), Ethereum/EVM (`0x...`), Solana, TRON (`T...`), TON (`EQ...`/`UQ...`), and XRP (`r...`).
- **Memo / Tag Reminders**: Emits build warnings when exchange-style TON or XRP addresses appear without explicit memo/tag documentation.

## Documentation & License
- Specification & Online Validator: https://allswap.io/tools/address-validator
- Privacy Policy: https://allswap.io/privacy
- License: MIT
