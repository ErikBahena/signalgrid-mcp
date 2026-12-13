"""SignalGrid v2.1 — Lightweight Zero-Dependency Python SDK (stdlib urllib, works everywhere)."""
from __future__ import annotations

import json
import urllib.error
import urllib.request
from typing import Any, Dict, List, Optional, Union


class SignalGridClient:
    def __init__(self, api_key: Optional[str] = None, base_url: str = "https://signalgrid-api.vercel.app"):
        self.base_url = base_url.rstrip("/")
        self.api_key = api_key

    def _post(self, path: str, payload: Dict[str, Any], timeout: int = 45) -> Dict[str, Any]:
        headers = {"Content-Type": "application/json", "User-Agent": "SignalGrid-Python-SDK/2.1"}
        if self.api_key:
            headers["X-API-Key"] = self.api_key
        req = urllib.request.Request(
            f"{self.base_url}{path}",
            data=json.dumps(payload).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="ignore")
            raise RuntimeError(f"SignalGrid HTTP {exc.code}: {detail}") from exc

    def get_company_dossier(
        self, domain: str, include_markdown: bool = False, max_jobs: int = 8, verify_emails: bool = True
    ) -> Dict[str, Any]:
        """One-call 360° B2B Account Dossier (DNS SaaS Stack + 7-ATS Hiring + AEO + Verified Emails)."""
        return self._post(
            "/api/v1/dossier",
            {
                "domain": domain,
                "includeMarkdown": include_markdown,
                "maxJobs": max_jobs,
                "verifyDiscoveredEmails": verify_emails,
            },
        )

    def compare_companies(self, domains: List[str]) -> Dict[str, Any]:
        """Live side-by-side competitive battlecard across 2-5 public company domains."""
        return self._post("/api/v1/compare", {"domains": domains})

    def find_b2b_leads(
        self,
        query: Optional[str] = None,
        industry: Optional[str] = None,
        require_tech: Optional[List[str]] = None,
        min_open_roles: int = 5,
        min_salary_usd: Optional[int] = None,
        workplace_type: str = "all",
        enrich_dns_stack: bool = True,
        max_results: int = 8,
    ) -> Dict[str, Any]:
        """ICP B2B Lead Finder filtering 938+ verified boards by live ATS hiring + live DNS SaaS stack."""
        payload: Dict[str, Any] = {
            "minOpenRoles": min_open_roles,
            "workplaceType": workplace_type,
            "enrichDnsStack": enrich_dns_stack,
            "maxResults": max_results,
        }
        if query:
            payload["query"] = query
        if industry:
            payload["industry"] = industry
        if require_tech:
            payload["requireTech"] = require_tech
        if min_salary_usd:
            payload["minSalaryUsd"] = min_salary_usd
        return self._post("/api/v1/leads", payload)

    def inspect_tech_stack(self, domains: Union[str, List[str]]) -> Dict[str, Any]:
        """Sub-100ms zero-proxy DNS TXT/SPF/MX/DMARC/NS/CAA internal SaaS stack detector."""
        body = {"domains": domains} if isinstance(domains, list) else {"domain": domains}
        return self._post("/api/v1/tech-stack", body)

    def query_jobs(self, mode: str = "search_jobs", **kwargs: Any) -> Dict[str, Any]:
        """Search live non-ghost jobs or B2B hiring signals across all 7 official ATS APIs."""
        return self._post("/api/v1/jobs", {"mode": mode, **kwargs})

    def extract_website(self, url: str, mode: str = "lead_enrichment", **kwargs: Any) -> Dict[str, Any]:
        """HTTP-first website-to-LLM Markdown, RAG chunks, contacts, tech stack & AEO audit."""
        return self._post("/api/v1/extract", {"url": url, "mode": mode, **kwargs})

    def verify_emails(self, emails: List[str]) -> Dict[str, Any]:
        """Bulk deduplicated email deliverability, 11k disposable blocklist, MX/SPF/DMARC & gateway check."""
        return self._post("/api/v1/verify-email", {"emails": emails})
