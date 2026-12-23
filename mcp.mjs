// The same data over MCP: list the tools and call a free one.
//   node mcp.mjs ETH
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const API = process.env.OPTIKA_API ?? 'https://api.optika.markets';
const client = new Client({ name: 'optika-example', version: '1.0.0' });
await client.connect(new StreamableHTTPClientTransport(new URL(`${API}/mcp`)));

const { tools } = await client.listTools();
for (const t of tools) console.log(`${t.name}: ${t.description}`);

const res = await client.callTool({ name: 'window', arguments: { metric: 'funding', coin: process.argv[2] ?? 'BTC', days: 1 } });
console.log('\nlast funding sample:', JSON.parse(res.content[0].text).data.at(-1));
await client.close();
