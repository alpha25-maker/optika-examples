// Paid: one call to whales.net, $0.01 in USDC on Base.
//   PRIVATE_KEY=0x... node paid.mjs BTC
// Use a separate wallet with a few cents of USDC. No ETH is needed for gas.
import { wrapFetchWithPaymentFromConfig } from '@x402/fetch';
import { ExactEvmScheme } from '@x402/evm';
import { privateKeyToAccount } from 'viem/accounts';

const API = process.env.OPTIKA_API ?? 'https://api.optika.markets';
const coin = process.argv[2] ?? 'BTC';
if (!process.env.PRIVATE_KEY) {
  console.error('Set PRIVATE_KEY to the key of a wallet that holds a little USDC on Base.');
  process.exit(1);
}

const pay = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: 'eip155:8453', client: new ExactEvmScheme(privateKeyToAccount(process.env.PRIVATE_KEY)) }],
  spendControls: { maxAmountPerPayment: '$0.03' }, // refuse to sign anything larger
});

const res = await pay(`${API}/v1/whales.net?coin=${coin}`);
const body = await res.json();
if (!res.ok) {
  console.error(`${res.status}: ${body.message ?? body.error}`);
  process.exit(1);
}

const usd = (x) => (x === null ? 'hidden, fewer than 5 wallets' : `${x < 0 ? '-' : ''}$${(Math.abs(x) / 1e6).toFixed(1)}M`);
console.log(`${body.coin} at ${body.asOf}, ${body.walletsScanned} largest wallets`);
console.log(`long  ${usd(body.data.long.usd)}, wallets ${body.data.long.wallets ?? 'hidden'}`);
console.log(`short ${usd(body.data.short.usd)}, wallets ${body.data.short.wallets ?? 'hidden'}`);
console.log(`net   ${usd(body.data.netUsd)}`);
const receipt = res.headers.get('payment-response');
if (receipt) console.log(`paid: https://basescan.org/tx/${JSON.parse(Buffer.from(receipt, 'base64').toString()).transaction}`);
