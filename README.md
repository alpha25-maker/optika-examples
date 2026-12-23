# Optika examples

Hyperliquid positioning data for scripts and AI agents. Pay per call in USDC on Base over [x402](https://www.x402.org), or read funding and open interest for free. No account, no API key.

| Metric | What it returns | Price |
|---|---|---|
| `whales.net` | Long and short positions of the 1,000 largest wallets per coin, with median leverage | $0.01 |
| `liqmap` | Clusters of their liquidation prices within 50% of the mark price | $0.01 |
| `flow` | Hourly taker buying and selling by those wallets against everyone else: BTC, ETH, SOL, up to 7 days | $0.03 |
| `funding`, `oi` | Hourly funding rate and open interest, up to 7 days | free |

## Try it for free

```bash
curl "https://api.optika.markets/v1/funding?coin=BTC&days=1"
```

Or with Node.js 20 or later, nothing to install:

```bash
node free.mjs ETH
```

## Pay for a call

Use a separate wallet with a few cents of USDC on Base. You do not need ETH for gas. The script refuses to sign a payment above $0.03.

```bash
npm install
PRIVATE_KEY=0x... node paid.mjs BTC
```

The first request gets `402 Payment Required` with the price. The client signs a USDC payment and repeats the request. Bad parameters, missing data and stale data return an error before payment, so they cost nothing.

## Use it from an agent over MCP

Endpoint: `https://api.optika.markets/mcp` (Streamable HTTP). It is listed in the MCP Registry as `markets.optika/optika`.

```json
{
  "mcpServers": {
    "optika": { "type": "http", "url": "https://api.optika.markets/mcp" }
  }
}
```

The free tools (`status`, `passport`, `coverage`, and `window` for funding and open interest) work in any MCP client. The paid ones need a client that can pay over x402, for example [`@x402/mcp`](https://www.npmjs.com/package/@x402/mcp).

```bash
npm install
node mcp.mjs ETH
```

## What to know about the data

- The wallet list is the 1,000 largest by open position on the main Hyperliquid market, ranked again about every 5 minutes. The series starts on 23 December 2026.
- Groups of fewer than 5 wallets are hidden. Wallet addresses are never returned.
- HIP-3 markets are not covered.
- Known gaps are listed per metric: `/v1/passport/{metric}` and `/v1/coverage/{metric}`.
- The data describes positions. It is not a signal and not trading advice.

Reference: [openapi.json](https://api.optika.markets/openapi.json) · [Terms](https://optika.markets/legal/#api) · [optika.markets](https://optika.markets) · hello@optika.markets

Optika is an independent project and is not affiliated with Hyperliquid. The code in this repository is under the MIT license; the data is covered by the terms above.
