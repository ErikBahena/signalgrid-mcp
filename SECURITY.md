# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 2.1.x   | Yes       |
| < 2.0   | No        |

## Reporting a Vulnerability

If you discover a security vulnerability in SignalGrid's MCP server, stdio bridge, SDKs, or remote endpoints (`https://signalgrid-api.vercel.app/api/mcp`), please report it privately using **GitHub Private Vulnerability Reporting** on this repository (`Security` → `Advisories` → `Report a vulnerability`) rather than opening a public issue.

We acknowledge valid reports within 48 hours and aim to release a remediation promptly after verification.

## Security Architecture Notes

- The hosted remote MCP endpoint (`https://signalgrid-api.vercel.app/api/mcp`) exposes read-only public intelligence tools only (DNS TXT/SPF/MX/CAA queries, official public ATS JSON APIs, public HTTP content extraction, and email deliverability DNS checks).
- The stdio bridge (`bin/signalgrid-mcp.mjs`) has zero third-party runtime dependencies and never executes shell commands or reads local files.
- Optional API keys are transmitted exclusively via the `X-API-Key` HTTP header over TLS and never logged or stored in client files.
