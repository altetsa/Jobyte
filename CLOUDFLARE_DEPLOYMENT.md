# Jobyte — Cloudflare Workers Deployment Guide

## 🏗️ Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cloudflare Edge                           │
├─────────────────────────────────────────────────────────────────┤
│  jobyte.ru (Custom Domain)                                      │
│    │                                                             │
│    ▼                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐ │
│  │  Worker Routes  │───▶│  jobyte Worker  │───▶│ KV Namespace│ │
│  │ jobyte.ru/*     │    │  (OpenNext)     │    │ (Cache)     │ │
│  │ www.jobyte.ru/* │    │                 │    │             │ │
│  └─────────────────┘    └─────────────────┘    └─────────────┘ │
│                              │                                   │
│                              ▼                                   │
│                      ┌─────────────────┐                         │
│                      │  Supabase API   │                         │
│                      │  (External)     │                         │
│                      └─────────────────┘                         │
└─────────────────────────────────────────────────────────────────┘
```

### Components

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend** | Next.js 15 (App Router) | SSR/SSG pages, React 19 |
| **Adapter** | `@opennextjs/cloudflare` v1.20.16 | Converts Next.js to Workers |
| **Runtime** | Cloudflare Workers (V8 isolates) | Edge execution |
| **Cache** | Workers KV (`NEXT_INC_CACHE_KV`) | Incremental cache for ISR |
| **Queue** | Memory Queue | ISR revalidation |
| **Assets** | Workers Assets | Static files (JS, CSS, images) |
| **Database** | Supabase (PostgreSQL) | External API calls |
| **Domain** | Cloudflare DNS + Worker Routes | Custom domain routing |

---

## 📦 Dependencies

### Production
```json
{
  "@astryxdesign/core": "^0.7.6",
  "@supabase/supabase-js": "^2.118.0",
  "clsx": "^2.1.1",
  "lucide-react": "^1.67.0",
  "next": "^15.5.29",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "tailwind-merge": "^3.7.0"
}
```

### Development
```json
{
  "@opennextjs/cloudflare": "^1.20.16",
  "@tailwindcss/postcss": "^4.0.0",
  "@types/node": "^22.0.0",
  "@types/react": "^19.0.0",
  "@types/react-dom": "^19.0.0",
  "postcss": "^8.4.0",
  "tailwindcss": "^4.0.0",
  "typescript": "^5.7.0",
  "wrangler": "^4.158.0"
}
```

---

## ⚙️ OpenNext Configuration

### `open-next.config.ts`
```typescript
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: memoryQueue,
});
```

### `wrangler.jsonc`
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "main": ".open-next/worker.js",
  "name": "jobyte",
  "compatibility_date": "2026-11-06",
  "compatibility_flags": [
    "nodejs_compat",
    "global_fetch_strictly_public"
  ],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  },
  "services": [
    {
      "binding": "WORKER_SELF_REFERENCE",
      "service": "jobyte"
    }
  ],
  "images": {
    "binding": "IMAGES"
  },
  "kv_namespaces": [
    {
      "binding": "NEXT_INC_CACHE_KV",
      "id": "eeff30e9834d4399bb6726131b5e69b7",
      "preview_id": "9f2445d6c53f476f8a44579a407466e9"
    }
  ],
  "vars": {
    "NEXT_PUBLIC_SUPABASE_URL": "https://brztvwvhipxvbtsoyhat.supabase.co"
  }
}
```

### `next.config.ts`
```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'standalone',
}

export default nextConfig

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
```

---

## 🔐 Environment Variables

### Public (safe for client)
| Variable | Value | Description |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://brztvwvhipxvbtsoyhat.supabase.co` | Supabase project URL |

### Secrets (server-only, set via Wrangler)
| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (bypasses RLS) |

### Setting Secrets
```bash
# Production secrets
wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY --name jobyte
wrangler secret put SUPABASE_SERVICE_ROLE_KEY --name jobyte

# Preview secrets (for PR deployments)
wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY --name jobyte --env preview
wrangler secret put SUPABASE_SERVICE_ROLE_KEY --name jobyte --env preview
```

---

## 🛠️ Local Commands

### Install Dependencies
```bash
cd /root/Antigravity-VPS/projects/jobyte-site
npm install
# or
bun install
```

### Development Server
```bash
npm run dev
# Next.js on http://localhost:3000
```

### Build for Production
```bash
npm run build
# Standard Next.js build
```

### Build OpenNext Worker
```bash
npm run build && npx opennextjs-cloudflare build
# or
bun run build && bunx opennextjs-cloudflare build
```

### Local Preview (Wrangler Dev)
```bash
export CLOUDFLARE_API_TOKEN="your_token"
npx wrangler dev .open-next/worker.js --local --persist-to=.wrangler/state
# Available at http://localhost:8787
```

### Local Preview (OpenNext)
```bash
npm run preview
# Runs build + wrangler dev
```

---

## 🚀 Deployment Commands

### Production Deploy
```bash
export CLOUDFLARE_API_TOKEN="your_token"
export PATH="$HOME/.bun/bin:$PATH"
cd /root/Antigravity-VPS/projects/jobyte-site
npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy
```

### Preview Deploy (PR)
```bash
npx opennextjs-cloudflare build && npx opennextjs-cloudflare upload --branch preview-123
```

### Dry Run (Validate Config)
```bash
npx wrangler deploy .open-next/worker.js --name jobyte --dry-run
```

### Check Deployments
```bash
npx wrangler deployments list
npx wrangler deployments status
```

---

## 🌐 Custom Domain Setup

### DNS Records (Cloudflare Dashboard or API)
| Type | Name | Content | Proxy |
|------|------|---------|-------|
| CNAME | `@` | `jobyte.awruma-store.workers.dev` | ✅ Proxied |
| CNAME | `www` | `jobyte.awruma-store.workers.dev` | ✅ Proxied |

### Worker Routes (Required for Free Plan)
```bash
# Via API
curl -X POST "https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/workers/routes" \
  -H "Authorization: Bearer {API_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"pattern":"jobyte.ru/*","script":"jobyte"}'

curl -X POST "https://api.cloudflare.com/client/v4/zones/{ZONE_ID}/workers/routes" \
  -H "Authorization: Bearer {API_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"pattern":"www.jobyte.ru/*","script":"jobyte"}'
```

### SSL/TLS
- **Mode**: Full (strict) — Cloudflare manages SSL
- **Edge Certificates**: Automatic (Let's Encrypt)
- **Always Use HTTPS**: Enabled
- **Automatic HTTPS Rewrites**: Enabled

---

## 🔄 Update Workflow

### Manual Update
```bash
cd /root/Antigravity-VPS/projects/jobyte-site
git pull origin main
npm install
npm run build
npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy
```

### GitHub Actions (Auto-deploy on push to main)
Workflow: `.github/workflows/deploy.yml`
- Triggers on push to `main`
- Builds Next.js + OpenNext
- Deploys to Cloudflare Workers
- Creates preview deployments for PRs

### Required GitHub Secrets
| Secret | Description |
|--------|-------------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with Workers edit |
| `CLOUDFLARE_ACCOUNT_ID` | `70de777c188072e1480b169e0c003e46` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |

---

## 🔍 Diagnostics

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `522 Connection Timed Out` | Missing Worker Route | Add route via Zone API: `jobyte.ru/*` → `jobyte` |
| `No KV binding "NEXT_INC_CACHE_KV" found` | Wrong KV binding name | Use `NEXT_INC_CACHE_KV` (not `_BUCKET`) |
| `Invalid UUID length` | Wrong KV namespace ID | Use 32-char ID from `wrangler kv namespace list` |
| `No R2 binding found` | Using R2 cache without bucket | Switch to KV cache or create R2 bucket |
| `Worker startup time > 50ms` | Large bundle | Enable KV cache, remove unused deps |
| `Supabase connection failed` | Missing secrets | Set `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` |

### Debugging Commands
```bash
# View worker logs
npx wrangler tail jobyte

# Test local build
npx wrangler dev .open-next/worker.js --local

# Check DNS propagation
dig jobyte.ru +short
dig www.jobyte.ru +short

# Verify worker route
curl -I https://jobyte.ru/
```

### Health Checks
```bash
# Home page
curl -s -o /dev/null -w "%{http_code}" https://jobyte.ru/

# Vacancies page
curl -s -o /dev/null -w "%{http_code}" https://jobyte.ru/vacancies

# Companies page
curl -s -o /dev/null -w "%{http_code}" https://jobyte.ru/companies

# Worker direct URL
curl -s -o /dev/null -w "%{http_code}" https://jobyte.awruma-store.workers.dev/
```

---

## 💰 Free Plan Limits

| Resource | Limit | Jobyte Usage |
|----------|-------|--------------|
| Requests/day | 100,000 | ~1,000/day (estimated) |
| CPU time/request | 10 ms | ~2-5 ms |
| Wall time/request | 30 s | < 100 ms |
| Workers KV storage | 30 KB | ~5 KB (10 cache entries) |
| Workers KV ops/day | 1,000 | ~100/day |
| R2 storage | 1 GB | 0 (not used) |
| Assets size | Unlimited | 5.5 MB |
| Custom domains | 100 | 2 (jobyte.ru, www.jobyte.ru) |

### Cost Optimization
- Uses **KV cache** (not R2) — within Free Plan
- **Memory Queue** — no Durable Objects needed
- **Workers Assets** — no R2/bucket costs
- **External Supabase** — no D1/database costs

---

## 📁 Project Structure

```
jobyte-site/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD
├── .open-next/                 # OpenNext build output (gitignored)
├── .wrangler/                  # Local dev state (gitignored)
├── app/                        # Next.js App Router pages
│   ├── layout.tsx
│   ├── page.tsx
│   ├── vacancies/
│   ├── companies/
│   ├── mentors/
│   ├── recruiters/
│   └── resumes/
├── components/                 # React components
├── lib/
│   ├── supabase.ts            # Supabase client
│   └── utils.ts               # Utility functions
├── public/
│   └── assets/                # Static images (SVG, PNG)
├── .dev.vars                  # Local env vars (gitignored)
├── .gitignore
├── image-loader.ts            # Custom image loader
├── next.config.ts
├── open-next.config.ts        # OpenNext config
├── package.json
├── tsconfig.json
└── wrangler.jsonc             # Wrangler config
```

---

## 🔗 Useful Links

- **Worker Dashboard**: https://dash.cloudflare.com/?account=workers&account=70de777c188072e1480b169e0c003e46#/workers/scripts/jobyte
- **Worker URL**: https://jobyte.awruma-store.workers.dev
- **Custom Domain**: https://jobyte.ru / https://www.jobyte.ru
- **Supabase Dashboard**: https://supabase.com/dashboard/project/brztvwvhipxvbtsoyhat
- **OpenNext Docs**: https://opennext.js.org/cloudflare
- **Wrangler Docs**: https://developers.cloudflare.com/workers/wrangler/
- **Workers Free Plan**: https://developers.cloudflare.com/workers/platform/limits/

---

## 📝 Changelog

| Date | Version | Changes |
|------|---------|---------|
| 2026-11-06 | 1.0.0 | Initial deployment to Cloudflare Workers via OpenNext |

---

*Generated on 2026-11-06 by Kilo AI Assistant*