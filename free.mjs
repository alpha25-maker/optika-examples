// Free: no wallet, no key, no dependencies.
//   node free.mjs ETH
const API = process.env.OPTIKA_API ?? 'https://api.optika.markets';
const coin = process.argv[2] ?? 'BTC';

async function get(path) {
  const res = await fetch(API + path);
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${body.message}`);
  return body;
}

const funding = await get(`/v1/funding?coin=${coin}&days=1`);
const oi = await get(`/v1/oi?coin=${coin}&days=1`);
const f = funding.data.at(-1);
const first = oi.data[0];
const last = oi.data.at(-1);
console.log(`${funding.coin} at ${f.sampledAt}, mark ${f.mark}`);
console.log(`funding ${(f.fundingHourly * 100).toFixed(5)}% per hour`);
console.log(`open interest $${(last.oiUsd / 1e6).toFixed(1)}M, ${((last.oi / first.oi - 1) * 100).toFixed(1)}% in coins over ${oi.data.length} hourly samples`);

// Every metric has a passport with its definition, limits and known gaps.
const passport = await get('/v1/passport/whales.net');
console.log(`\nwhales.net: ${passport.definition}`);
for (const limit of passport.limits) console.log(`- ${limit}`);
