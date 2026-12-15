# Installing SignalGrid MCP Server (For Cline & Autonomous AI Agents)

SignalGrid is a **hosted, zero-proxy Streamable HTTP MCP server** (`100/100` verified on mcptry) exposing 8 live B2B intelligence tools, 3 MCP resources, and 4 MCP prompts.

**Zero local build, zero Python/Docker dependencies, and zero API key are required to get started.**

## Option 1 (Recommended): Remote Streamable HTTP MCP

Add the following entry to your MCP settings file (for Cline: `cline_mcp_settings.json`; for Cursor: `.cursor/mcp.json`; for Claude Code: `.mcp.json` or `claude mcp add --transport http signalgrid https://signalgrid-api.vercel.app/api/mcp`):

```json
{
  "mcpServers": {
    "signalgrid": {
      "type": "streamableHttp",
      "url": "https://signalgrid-api.vercel.app/api/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

> **Note for clients using `"transport"` or `"url"` only (Cursor / Windsurf / Claude Desktop):**
> ```json
> {
>   "mcpServers": {
>     "signalgrid": {
>       "url": "https://signalgrid-api.vercel.app/api/mcp"
>     }
>   }
> }
> ```

### Optional: Higher Rate Limits & Full Batch Scale
- **Free Anonymous Sandbox (default):** Works immediately with no header (`30 req/hr`, capped batch sizes).
- **Free Developer Key (`sg_dev_*`):** Instant free key at https://signalgrid-api.vercel.app (`150 req/hr`).
- **Paid Key (`sg_live_*`):** Unlimited batch throughput at https://signalgrid-api.vercel.app/#pricing.

To attach an API key, add an `X-API-Key` header:

```json
{
  "mcpServers": {
    "signalgrid": {
      "type": "streamableHttp",
      "url": "https://signalgrid-api.vercel.app/api/mcp",
      "headers": {
        "X-API-Key": "${SIGNALGRID_API_KEY}"
      }
    }
  }
}
```

## Option 2: Legacy Stdio Bridge (For Stdio-Only MCP Clients)

If the host client does not yet support remote Streamable HTTP MCP servers, run the zero-dependency Node.js 18+ stdio bridge included in this repo:

```bash
git clone https://github.com/ErikBahena/signalgrid-mcp.git
cd signalgrid-mcp
node bin/signalgrid-mcp.mjs
```

Configure in `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "signalgrid": {
      "command": "node",
      "args": ["/absolute/path/to/signalgrid-mcp/bin/signalgrid-mcp.mjs"],
      "env": {
        "SIGNALGRID_API_KEY": ""
      }
    }
  }
}
```

## Verification Test

After connecting, invoke any read-only tool to verify connectivity:

- Tool: `inspect_domain_saas_stack`
- Arguments: `{ "domains": ["stripe.com"] }`
- Expected result: Live DNS TXT/SPF/MX/CAA internal SaaS verification records (e.g., Anthropic Claude, OpenAI, Cursor, Atlassian, Slack, Salesforce, Google Workspace) in under 200ms.
