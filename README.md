<p align="center">
  <a href="https://signalgrid-api.vercel.app">
    <img src="https://raw.githubusercontent.com/ErikBahena/signalgrid-mcp/main/assets/logo-400x400.png" alt="SignalGrid Precision Telemetry Mark" width="76" height="76" />
  </a>
</p>

<h1 align="center">SignalGrid v2.1 — Zero-Proxy B2B Intelligence MCP Server &amp; API</h1>

<p align="center">
  <strong>See the Real Stack Behind Every B2B Company.</strong><br/>
  Authoritative DNS TXT Internal SaaS · 7 Official ATS Feeds (938+ Boards) · Clean LLM Markdown &amp; AEO · Bulk Email Hygiene
</p>

<p align="center">
  <a href="https://mcptry.com/servers/io.github.ErikBahena/signalgrid-mcp"><img src="https://mcptry.com/badge/io.github.ErikBahena/signalgrid-mcp" alt="mcptry 100/100" /></a>
  <a href="https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp"><img src="https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp/badges/score.svg" alt="SignalGrid MCP connector on Glama" /></a>
  <a href="https://signalgrid-api.vercel.app/docs"><img src="https://img.shields.io/badge/Docs-%2Fdocs-10b981?style=flat-square" alt="SignalGrid Docs" /></a>
  <a href="https://signalgrid-api.vercel.app/ai-index"><img src="https://img.shields.io/badge/Live%20AI%20Stack%20Index-637%20Companies-06b6d4?style=flat-square" alt="Live AI Stack Index (N=637)" /></a>
  <a href="https://signalgrid-api.vercel.app/tools/clay-http-enrichment"><img src="https://img.shields.io/badge/Clay%20%26%20n8n-Copy--Paste%20Recipes-10b981?style=flat-square" alt="Clay & n8n Recipes" /></a>
</p>

**Zero-proxy Remote MCP Server (`100/100` verified on mcptry), REST API, TS/Python SDKs, and 6 n8n workflow templates** giving AI agents (Claude, Cursor, Windsurf, OpenAI Agents) and automation pipelines instant access to **8 live tools, 3 MCP resources, and 4 MCP prompts**:

1. **`get_company_dossier`** — One-call 360° B2B Account Intelligence: live DNS TXT/SPF/MX/CAA internal SaaS stack (130+ vendors), auto-discovered 7-ATS hiring velocity & salary bands, website contacts & AEO audit, live-verified emails, and `0–100` `buyingIntentScore`.
2. **`compare_companies`** *(NEW in v2.1)* — Live head-to-head competitive battlecard across 2–5 company domains: side-by-side hiring velocity, disclosed salaries, shared vs unique internal DNS SaaS stacks, AEO scores, and winner-by-metric highlights.
3. **`find_b2b_leads`** *(NEW in v2.1)* — ICP B2B Lead Finder: filters 938+ verified boards by live role keyword, industry, salary floor, workplace type, AND live DNS internal SaaS stack (`requireTech`), returning ranked accounts with `0–100` `leadScore`.
4. **`inspect_domain_saas_stack`** — Sub-100ms zero-proxy DNS TXT/SPF/MX/DMARC/NS/CAA technographics uncovering 130+ internal enterprise SaaS vendors (`OpenAI Enterprise`, `Anthropic Claude Enterprise`, `Cursor Enterprise`, `Slack`, `Notion`, `Atlassian`, `Rippling`, `Okta`, `HubSpot`, `Salesforce`, `DocuSign`, `LaunchDarkly`, `MongoDB Atlas`, `v=MCPv1`).
5. **`search_ats_jobs`** — Live, non-ghost job postings across **938 verified active tech, AI & SaaS companies** (51,335+ live roles) via all **7 official public ATS APIs** (Greenhouse, Ashby, Lever, SmartRecruiters, Workable, Recruitee, Pinpoint).
6. **`get_company_hiring_signals`** — Company-level B2B buying-intent intelligence: open headcount, 7d/30d velocity, AI/Sales/Engineering/Security hiring flags, remote share %, average salary bands, and `0–100` `signalScore`.
7. **`extract_website_markdown_and_contacts`** — HTTP-first website-to-LLM Markdown, RAG chunks, categorized emails/phones/socials, hardened frontend technologies, and AI-search/AEO audits.
8. **`validate_email_deliverability`** — Bulk email hygiene with RFC syntax, typo corrections, **11,098 disposable domains**, live MX/SPF/DMARC, exact ESP & enterprise security gateways (Proofpoint, Mimecast, Barracuda).

---

## Quick Start (Remote Streamable HTTP MCP)

Add this directly to **Claude Desktop**, **Cursor (`.cursor/mcp.json`)**, **Cline**, **Windsurf**, or **Claude Code** — works immediately on the free public sandbox (no key required), or add your SignalGrid API key (`X-API-Key`) for high-volume batch runs. Autonomous agents like Cline can also read [`llms-install.md`](./llms-install.md) or auto-detect [`.mcp.json`](./.mcp.json):

```bash
# Claude Code (one command)
claude mcp add --transport http signalgrid https://signalgrid-api.vercel.app/api/mcp
```

```json
{
  "mcpServers": {
    "signalgrid": {
      "url": "https://signalgrid-api.vercel.app/api/mcp"
    }
  }
}
```

### Stdio Bridge (for legacy stdio-only MCP clients)
```bash
node bin/signalgrid-mcp.mjs
```

---

## Inspect & Test Online on Glama
Explore SignalGrid's Glama listing at [glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp](https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp) to:
- browse the server's 8 live tools, 3 resources, and 4 prompts and inspect its independent quality score
- test the server online directly using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## Live Shareable B2B Dossiers, AI Stack Index, Clay Recipes & Comparisons
- **Web App, Hero Telemetry X-Ray & v2.1 Sandbox:** https://signalgrid-api.vercel.app
- **Live Enterprise AI Stack Index (637 Tech Companies — Claude vs OpenAI vs Cursor):** https://signalgrid-api.vercel.app/ai-index
- **Clay HTTP API Column & n8n Copy-Paste Recipes:** https://signalgrid-api.vercel.app/tools/clay-http-enrichment
- **API Reference & Zero-Dep TypeScript/Python SDKs:** https://signalgrid-api.vercel.app/docs
- **Head-to-Head Battlecards:** [Stripe vs Ramp](https://signalgrid-api.vercel.app/vs/stripe.com/ramp.com) · [OpenAI vs Anthropic](https://signalgrid-api.vercel.app/vs/openai.com/anthropic.com) · [Linear vs Figma](https://signalgrid-api.vercel.app/vs/linear.app/figma.com)
- **December 2026 AI, SaaS Stack & ATS Benchmark (N=100 Top Tech Domains + 938 Boards):** https://signalgrid-api.vercel.app/research/2026-ai-saas-hiring-benchmark
- **2026 Comparisons:** [vs TheirStack](https://signalgrid-api.vercel.app/compare/theirstack-alternative) · [vs BuiltWith](https://signalgrid-api.vercel.app/compare/builtwith-alternative) · [vs Clearbit/Clay](https://signalgrid-api.vercel.app/compare/clearbit-clay-alternative) · [vs Firecrawl](https://signalgrid-api.vercel.app/compare/firecrawl-alternative) · [vs NeverBounce](https://signalgrid-api.vercel.app/compare/neverbounce-zerobounce-alternative)
- **Complete AI Docs & Agent Discovery:** [`/llms-full.txt`](https://signalgrid-api.vercel.app/llms-full.txt) · [`/.well-known/agent.json`](https://signalgrid-api.vercel.app/.well-known/agent.json) · [`/.well-known/mcp/server-card.json`](https://signalgrid-api.vercel.app/.well-known/mcp/server-card.json)
- **Live Shareable 360° Dossiers:** [Stripe](https://signalgrid-api.vercel.app/dossier/stripe.com) · [Linear](https://signalgrid-api.vercel.app/dossier/linear.app) · [Ramp](https://signalgrid-api.vercel.app/dossier/ramp.com) · [OpenAI](https://signalgrid-api.vercel.app/dossier/openai.com) · [Figma](https://signalgrid-api.vercel.app/dossier/figma.com)
- **Pay-Per-Event Apify Store Actors (Live Now):**
  - [ATS Jobs & B2B Hiring Signals](https://apify.com/erikjbahena/ats-jobs-hiring-signals) — `$0.90 / 1,000 jobs` & `$0.004 / company signal`
  - [Fast LLM Website Markdown, DNS SaaS & AEO](https://apify.com/erikjbahena/fast-llm-markdown-contacts) — `$0.80 / 1,000 pages`
  - [Bulk Email Deliverability & Hygiene Validator](https://apify.com/erikjbahena/bulk-email-deliverability) — `$0.50 / 1,000 emails`
- **REST Endpoints (OpenAPI 3.1 at `/openapi.json`):**
  - `GET / POST https://signalgrid-api.vercel.app/api/v1/dossier`
  - `GET / POST https://signalgrid-api.vercel.app/api/v1/tech-stack`
  - `POST https://signalgrid-api.vercel.app/api/v1/jobs`
  - `POST https://signalgrid-api.vercel.app/api/v1/extract`
  - `POST https://signalgrid-api.vercel.app/api/v1/verify-email`
  - `POST https://signalgrid-api.vercel.app/api/mcp`

---

## Included Free SDKs & 6 n8n Workflow Templates
- **Zero-Dependency SDKs:** [`sdk/signalgrid.ts`](./sdk/signalgrid.ts) (TypeScript / Node.js) · [`sdk/signalgrid.py`](./sdk/signalgrid.py) (Python stdlib)
- **Developer Docs Hub:** https://signalgrid-api.vercel.app/docs
- **Live Battlecards:** [Stripe vs Ramp](https://signalgrid-api.vercel.app/vs/stripe.com/ramp.com) · [OpenAI vs Anthropic](https://signalgrid-api.vercel.app/vs/openai.com/anthropic.com) · [Linear vs Figma](https://signalgrid-api.vercel.app/vs/linear.app/figma.com)
- **n8n Creator Hub–Ready Templates ([`n8n-templates/`](./n8n-templates)) — with canvas Sticky Notes & zero hardcoded secrets:**
  - [`icp-lead-finder-hiring-plus-dns-stack.json`](./n8n-templates/icp-lead-finder-hiring-plus-dns-stack.json) — ICP Lead Finder (Live 7-ATS Hiring Surge + DNS Internal SaaS Filter)
  - [`competitor-battlecard-monitor.json`](./n8n-templates/competitor-battlecard-monitor.json) — Automated Competitive Battlecard Monitor (Stripe vs Ramp)
  - [`company-360-dossier-enrichment.json`](./n8n-templates/company-360-dossier-enrichment.json) — One-Call 360° B2B Account Dossier
  - [`hiring-signals-to-slack-or-sheet.json`](./n8n-templates/hiring-signals-to-slack-or-sheet.json) — Daily B2B Hiring-Intent Radar
  - [`website-lead-enrichment-pipeline.json`](./n8n-templates/website-lead-enrichment-pipeline.json) — Domain → Contacts + Tech Stack + AEO → EmailGuard Verification
  - [`remote-ai-jobs-digest.json`](./n8n-templates/remote-ai-jobs-digest.json) — Live $150k+ Remote AI & Engineering Jobs Digest

---

## License
MIT
