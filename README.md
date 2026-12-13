# SignalGrid MCP Server & B2B Intelligence API

[![SignalGrid MCP connector](https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ErikBahena/signalgrid-mcp) [![mcptry](https://mcptry.com/badge/io.github.ErikBahena/signalgrid-mcp)](https://mcptry.com/servers/io.github.ErikBahena/signalgrid-mcp)

**Zero-proxy Remote MCP Server, REST API, and n8n workflow kit** giving AI agents (Claude, Cursor, Windsurf, OpenAI Agents) and automation pipelines instant access to:

1. **`search_ats_jobs`** — Live, non-ghost job postings across **739 verified active tech, AI & SaaS companies** (36,799+ live roles) via official public ATS APIs (Greenhouse, Ashby, Lever, SmartRecruiters, Workable, Recruitee, Pinpoint) with parsed salaries, remote flags, seniority, and skills.
2. **`get_company_hiring_signals`** — Company-level B2B buying-intent intelligence: open headcount, 7-day & 30-day hiring velocity, AI/Sales/Engineering/Security hiring flags, remote share %, average salary bands, and a `0–100` `signalScore`.
3. **`extract_website_markdown_and_contacts`** — Ultra-fast HTTP-first website crawler returning boilerplate-stripped LLM Markdown, optional RAG chunks, categorized emails, phones, social links, 65+ tech-stack fingerprints, and AI-search/AEO audits (`llms.txt`, `robots.txt` AI crawlers, JSON-LD).
4. **`validate_email_deliverability`** — Bulk email hygiene with RFC syntax, typo corrections, **11,098 disposable/burner domains**, live DNS MX/SPF/DMARC, exact ESP & enterprise security gateway detection (Google Workspace, Microsoft 365, Proofpoint, Mimecast).

---

## Quick Start (Remote Streamable HTTP MCP)

Add this directly to **Claude Desktop**, **Cursor (`.cursor/mcp.json`)**, **Windsurf**, or **Claude Code** — works immediately on the free public sandbox (no key required), or add your SignalGrid Pro API key for high-volume batch runs:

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
- Browse all 4 live tool definitions and inspect the independent tool definition quality score
- Test live tool calls online directly via [MCP Inspector](https://glama.ai/mcp/inspector) before connecting your client

---

## Live Interactive Playground, Apify Store & Pricing
- **Web App & Live Sandbox:** https://signalgrid-api.vercel.app
- **Pay-Per-Event Apify Store Actors (Live Now):**
  - [ATS Jobs & B2B Hiring Signals](https://apify.com/erikjbahena/ats-jobs-hiring-signals) — `$0.90 / 1,000 jobs` & `$0.004 / company signal`
  - [Fast LLM Website Markdown, Contacts, Tech & AEO](https://apify.com/erikjbahena/fast-llm-markdown-contacts) — `$0.80 / 1,000 pages`
  - [Bulk Email Deliverability & Hygiene Validator](https://apify.com/erikjbahena/bulk-email-deliverability) — `$0.50 / 1,000 emails`
- **REST Endpoints:**
  - `POST https://signalgrid-api.vercel.app/api/v1/jobs`
  - `POST https://signalgrid-api.vercel.app/api/v1/extract`
  - `POST https://signalgrid-api.vercel.app/api/v1/verify-email`
  - `POST https://signalgrid-api.vercel.app/api/mcp`

---

## Included Free n8n Workflow Templates
Import any JSON in [`n8n-templates/`](./n8n-templates):
- [`hiring-signals-to-slack-or-sheet.json`](./n8n-templates/hiring-signals-to-slack-or-sheet.json) — Daily B2B Hiring-Intent Radar (high-velocity AI & Sales hirers)
- [`website-lead-enrichment-pipeline.json`](./n8n-templates/website-lead-enrichment-pipeline.json) — Domain → Contacts + Tech Stack + AEO → EmailGuard Verification
- [`remote-ai-jobs-digest.json`](./n8n-templates/remote-ai-jobs-digest.json) — Live $150k+ Remote AI & Engineering Jobs Digest

---

## License
MIT
