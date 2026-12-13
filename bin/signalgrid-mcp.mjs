#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio bridge for SignalGrid Remote MCP Server.
 * Forwards newline-delimited JSON-RPC 2.0 MCP requests over stdio to https://signalgrid-api.vercel.app/api/mcp
 */
import readline from 'node:readline';

const ENDPOINT = process.env.SIGNALGRID_MCP_URL || 'https://signalgrid-api.vercel.app/api/mcp';
const API_KEY = process.env.SIGNALGRID_API_KEY || '';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async line => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }

  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (res.status === 202 || res.status === 204) return;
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
});
