# SignalGrid v2.0 — Zero-Proxy B2B Intelligence MCP Server & API

[![SignalGrid MCP connector](https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp) [![mcptry 100/100](https://mcptry.com/badge/io.github.ErikBahena/signalgrid-mcp)](https://mcptry.com/servers/io.github.ErikBahena/signalgrid-mcp)

**Zero-proxy Remote MCP Server (`100/100` verified on mcptry), REST API, and n8n workflow kit** giving AI agents (Claude, Cursor, Windsurf, OpenAI Agents) and automation pipelines instant access to **6 live tools, 2 MCP resources, and 3 MCP prompts**:

1. **`get_company_dossier`** *(NEW in v2.0)* — One-call 360° B2B Account Intelligence for any domain: combines live DNS TXT/SPF/MX internal SaaS stack discovery, auto-discovered 7-ATS hiring velocity & salary bands, website contacts & AEO audit, live-verified emails, and a `0–100` `buyingIntentScore` with outbound angles.
2. **`inspect_domain_saas_stack`** *(NEW in v2.0)* — Sub-100ms zero-proxy DNS TXT/SPF/MX/DMARC/NS technographics uncovering internal enterprise SaaS vendors invisible to HTML scrapers (`OpenAI Enterprise`, `Anthropic Claude Enterprise`, `Cursor Enterprise`, `Slack`, `Notion`, `Atlassian`, `Rippling`, `Okta`, `HubSpot`, `Salesforce`, `DocuSign`, `LaunchDarkly`, `MongoDB Atlas`, `v=MCPv1`).
3. **`search_ats_jobs`** — Live, non-ghost job postings across **938 verified active tech, AI & SaaS companies** (51,335+ live roles) via all **7 official public ATS APIs** (Greenhouse, Ashby, Lever, SmartRecruiters, Workable, Recruitee, Pinpoint) with global recency sorting, parsed salaries, remote flags, seniority, and skills.
4. **`get_company_hiring_signals`** — Company-level B2B buying-intent intelligence: open headcount, 7-day & 30-day hiring velocity, AI/Sales/Engineering/Security hiring flags, remote share %, average salary bands, and a `0–100` `signalScore`.
5. **`extract_website_markdown_and_contacts`** — Ultra-fast HTTP-first website crawler returning boilerplate-stripped LLM Markdown, optional RAG chunks, categorized emails, phones, social links, hardened frontend technologies, and AI-search/AEO audits (`llms.txt`, `robots.txt` AI crawlers, JSON-LD).
6. **`validate_email_deliverability`** — Bulk email hygiene with RFC syntax, typo corrections, **11,098 disposable/burner domains**, live DNS MX/SPF/DMARC, exact ESP & enterprise security gateway detection (Google Workspace, Microsoft 365, Proofpoint, Mimecast).

---

## Quick Start (Remote Streamable HTTP MCP)

Add this directly to **Claude Desktop**, **Cursor (`.cursor/mcp.json`)**, **Windsurf**, or **Claude Code** — works immediately on the free public sandbox (no key required), or add your SignalGrid API key for high-volume batch runs:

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
- browse the server's 6 live tools and inspect its independent quality score
- test the server online directly using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## Live Shareable B2B Dossiers, 2026 Benchmark & Comparisons
- **Web App & v2.0 Sandbox:** https://signalgrid-api.vercel.app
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

## Included Free n8n Workflow Templates
Import any JSON in [`n8n-templates/`](./n8n-templates):
- [`company-360-dossier-enrichment.json`](./n8n-templates/company-360-dossier-enrichment.json) — One-Call 360° B2B Account Dossier (DNS SaaS + ATS Hiring + AEO + Verified Emails)
- [`hiring-signals-to-slack-or-sheet.json`](./n8n-templates/hiring-signals-to-slack-or-sheet.json) — Daily B2B Hiring-Intent Radar (high-velocity AI & Sales hirers)
- [`website-lead-enrichment-pipeline.json`](./n8n-templates/website-lead-enrichment-pipeline.json) — Domain → Contacts + Tech Stack + AEO → EmailGuard Verification
- [`remote-ai-jobs-digest.json`](./n8n-templates/remote-ai-jobs-digest.json) — Live $150k+ Remote AI & Engineering Jobs Digest

---

## License
MIT
