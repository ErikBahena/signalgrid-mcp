// SignalGrid v2.1 — Zero-Dependency TypeScript / Node.js SDK
export interface SignalGridOptions {
  apiKey?: string;
  baseUrl?: string;
}

export class SignalGridClient {
  private baseUrl: string;
  private apiKey?: string;

  constructor(opts: SignalGridOptions = {}) {
    this.baseUrl = (opts.baseUrl || 'https://signalgrid-api.vercel.app').replace(/\/$/, '');
    this.apiKey = opts.apiKey;
  }

  private headers(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      ...(this.apiKey ? { 'X-API-Key': this.apiKey } : {}),
    };
  }

  private async post<T = any>(path: string, body: Record<string, any>): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || `SignalGrid HTTP ${res.status}`);
    return data as T;
  }

  /** One-call 360° B2B Account Dossier (DNS SaaS Stack + 7-ATS Hiring + AEO + Verified Emails) */
  getCompanyDossier(domain: string, opts?: { includeMarkdown?: boolean; maxJobs?: number; verifyDiscoveredEmails?: boolean }) {
    return this.post('/api/v1/dossier', { domain, ...opts });
  }

  /** Head-to-head live competitive battlecard across 2–5 public company domains */
  compareCompanies(domains: string[]) {
    return this.post('/api/v1/compare', { domains });
  }

  /** ICP B2B Lead Finder combining live 7-ATS hiring intent + live DNS SaaS technographics */
  findB2BLeads(params: {
    query?: string;
    industry?: string;
    requireTech?: string[];
    minOpenRoles?: number;
    minSalaryUsd?: number;
    workplaceType?: 'all' | 'remote' | 'hybrid' | 'onsite';
    enrichDnsStack?: boolean;
    maxResults?: number;
  }) {
    return this.post('/api/v1/leads', params);
  }

  /** Sub-100ms zero-proxy DNS TXT/SPF/MX/DMARC/NS/CAA internal SaaS stack lookup (1–25 domains) */
  inspectTechStack(domains: string | string[]) {
    return this.post('/api/v1/tech-stack', Array.isArray(domains) ? { domains } : { domain: domains });
  }

  /** Live non-ghost jobs or company hiring signals across all 7 official public ATS platforms */
  queryJobs(params: {
    mode?: 'search_jobs' | 'hiring_signals';
    query?: string;
    companies?: string[];
    workplaceType?: 'all' | 'remote' | 'hybrid' | 'onsite';
    departmentCategory?: string;
    seniority?: string;
    location?: string;
    minSalaryUsd?: number;
    maxResults?: number;
  }) {
    return this.post('/api/v1/jobs', params);
  }

  /** HTTP-first Website-to-LLM Markdown, RAG chunks, categorized contacts, tech stack & AEO audit */
  extractWebsite(params: {
    url: string;
    mode?: 'single_page' | 'lead_enrichment';
    maxPagesPerDomain?: number;
    includeMarkdown?: boolean;
    chunkSizeChars?: number;
    includeAeoAudit?: boolean;
  }) {
    return this.post('/api/v1/extract', params);
  }

  /** Bulk deduplicated email deliverability, 11k disposable blocklist, MX/SPF/DMARC, ESP & gateway check */
  verifyEmails(emails: string[]) {
    return this.post('/api/v1/verify-email', { emails });
  }
}
