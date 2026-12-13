#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio bridge for SignalGrid Remote MCP Server.
 * Processes newline-delimited JSON-RPC 2.0 MCP requests in strict FIFO order over stdio
 * and forwards them to https://signalgrid-api.vercel.app/api/mcp.
 */
import readline from 'node:readline';

const ENDPOINT = process.env.SIGNALGRID_MCP_URL || 'https://signalgrid-api.vercel.app/api/mcp';
const API_KEY = process.env.SIGNALGRID_API_KEY || '';

async function main() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      continue;
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers,
        body: JSON.stringify(parsed),
      });
      if (res.status === 202 || res.status === 204) continue;
      const text = await res.text();
      if (text.trim()) process.stdout.write(`${text.trim()}\n`);
    } catch (err) {
      if (parsed?.id !== undefined) {
        process.stdout.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: parsed.id,
            error: { code: -32000, message: err?.message || 'Network error calling SignalGrid MCP' },
          })}\n`,
        );
      }
    }
  }
}

main();
