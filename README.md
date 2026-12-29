# MCP Server Template for Cloudflare Workers (Free Lite Starter)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20Free%20Tier-F38020.svg)](https://workers.cloudflare.com)
[![MCP](https://img.shields.io/badge/Protocol-MCP%20JSON--RPC%202.0-8b5cf6.svg)](https://modelcontextprotocol.io)

A minimal, zero-dependency **Model Context Protocol (MCP)** server template for **Cloudflare Workers** (`POST /mcp`, JSON-RPC 2.0) that deploys free on Cloudflare's edge in 60 seconds.

## Quick Start
```bash
npx wrangler deploy
```

Test `tools/list`:
```bash
curl -X POST https://<your-worker>.workers.dev/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Need Multi-Tenant Auth, Rate Limiting, Metering & Python?
Upgrade to the **[Enterprise MCP Server Boilerplate Kit](https://sefirah-digital-studio.noe-am.workers.dev/#enterprise)** (`$199` one-time), which adds:
- Timing-safe multi-tenant `Authorization: Bearer` / `X-API-Key` authentication
- Per-tenant sliding-window rate limiting (`429 Retry-After`, in-memory or Cloudflare KV)
- Usage metering hooks ready for Stripe / Dodo Payments billing
- Dual **Cloudflare Workers** + **Python 3** servers with full automated `node --test` and `unittest` suites
