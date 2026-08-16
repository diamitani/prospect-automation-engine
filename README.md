# Prospect Automation Engine — Landing Page

A premium dark-mode landing page for the **Prospect Automation Engine** — a fully autonomous AI outbound infrastructure built on n8n, AWS Bedrock Agent Core, and Claude 3.5 Sonnet.

## What's in this repo

| File | Description |
|------|-------------|
| `index.html` | Main landing page with wizard, node breakdown, pricing, FAQ |
| `styles.css` | Full design system — dark mode, glassmorphism, animations |
| `app.js` | Wizard state machine, Kimi API integration, downloads, lightbox |
| `n8n-workflow.jpg` | Visual of the production n8n workflow canvas |
| `hero-bg.jpg` | Hero section background |
| `prospect-automation-engine-master.n8n.json` | Downloadable n8n workflow template |
| `one-sheeter.html` | Single-page print-to-PDF service package summary |
| `proposal.html` | 4-page client proposal (print-to-PDF) |

## Pricing Tiers

| Tier | Price | What it includes |
|------|-------|-----------------|
| Starter | $199 | n8n template + AI wizard |
| Audit | $1,500 | 5-hour live setup sessions |
| Full Agent | $9,999 | Complete AWS deployment |

## Setup

1. Open `app.js` and replace `YOUR_KIMI_API_KEY_HERE` on line 9 with your [Moonshot AI key](https://platform.moonshot.cn)
2. Replace `REPLACE_STARTER_LINK`, `REPLACE_AUDIT_LINK`, `REPLACE_FULL_LINK` in `index.html` with your Stripe payment links
3. Deploy as a static site on Vercel, Netlify, or Cloudflare Pages

## Deploy to Vercel

```bash
npx vercel --prod
```

## Tech Stack

- Pure HTML/CSS/JS — no framework, no build step
- Kimi (Moonshot AI) — powers the workflow wizard backend
- n8n — open-source automation engine
- AWS Bedrock + Claude 3.5 Sonnet — AI research and copy generation
