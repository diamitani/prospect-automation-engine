---
name: prospect-automation-engine
description: "Build, architect, configure, and operate end-to-end Autonomous Prospect Automation Engines and n8n outbound workflows. Covers the 5-Pillar Outbound Architecture (Trigger Ingest, CRM Shield & Upsert, Outreach Sequencer, Automation Engine, Data & Contact Reveal), multi-connector API schemas, ICP contact reveal payloads, Problem-Agitate-Solve (PAS) AI copywriting synthesis, and production n8n JSON compilation."
---

# Prospect Automation Engine

Use this skill when designing, building, configuring, or debugging autonomous outbound prospecting pipelines, GTM automation workflows, or n8n revenue engines.

Treat prospect automation as a mission-critical revenue system: optimize for pipeline movement, data cleanliness, CRM safety shields, high-converting personalized copy, and deterministic API execution.

Read these references when relevant:
- `references/connectors.md` for exact REST endpoints, headers, payloads, auth schemas, and official documentation links for CRM, Data Enrichment, Outreach Sequencers, and LLMs.
- `references/triggers.md` for the 5 ingestion trigger patterns (Spreadsheet CSV/Excel, CRM Poller, Data Tool ICP Query, Intent Webhook, Scheduled Cron).
- `references/pas-copywriting.md` for the Problem-Agitate-Solve (PAS) cold outreach framework, system prompts, dynamic variables, and vertical templates.
- `references/n8n-templates.md` for the 9-node production n8n graph schema, node parameter structures, and connection maps.
- `references/icp-matrix.md` for ICP job title taxonomies, seniority mapping, and contact reveal filtering rules.

---

## 🎯 Operating Stance & Core Principles

1. **5-Pillar Architecture First**: Always ground every outbound engine in the 5 core pillars:
   `[ Choose Trigger ] ➔ [ CRM ] ➔ [ Outreach Tool ] ➔ [ Automation Tool ] ➔ [ Data Tool ]`
2. **Company & Vertical Agnostic**: Never hardcode business assumptions. Dynamically tailor value propositions, pain hypotheses, pricing models, and ICP target titles based on the user's specific company profile.
3. **CRM Safety Shield Mandatory**: Never enroll a contact or send an outbound message without first querying the CRM system of record to verify domain ownership and prevent deal collision.
4. **Precision Over Volume**: Generate high-context, 3-sentence Problem-Agitate-Solve (PAS) emails backed by firmographic and pain-point research rather than generic mass blasts.
5. **Deterministic Data, Agentic Synthesis**:
   - Use deterministic nodes for triggering, deduplication, contact filtering, CRM upserts, and sequence enrollment.
   - Use LLMs (Claude 3.5 Sonnet, GPT-4o, DeepSeek) strictly for unstructured reasoning, pain-point extraction, and copy personalization.
6. **Zero Hardcoded Secrets**: Always output environment variables (`.env`) with explicit placeholders for API keys, instance URLs, and webhook secrets.

---

## 📐 The 5-Pillar Architecture Workflow

When a user asks to create, customize, or generate a prospect automation engine, execute the following 6-phase engineering process:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Node 01    │ ──> │   Node 02    │ ──> │   Node 03    │ ──> │   Node 04    │ ──> │   Node 05    │
│Trigger Ingest│     │Date Normalize│     │  CRM Dedupe  │     │Contact Reveal│     │AI PAS Reason │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
                                                                                           │
┌──────────────┐     ┌──────────────┐     ┌──────────────┐                                 │
│   Node 09    │ <── │   Node 08    │ <── │   Node 07    │ <───────────────────────────────┘
│ Slack Alert  │     │Sequencer Enrl│     │  CRM Upsert  │      [ Node 06: Approval Gate ]
└──────────────┘     └──────────────┘     └──────────────┘
```

### Phase 1: Intake & Stack Profile
Gather or synthesize:
- **Company Profile**: Name, URL, Core Offering / Value Prop, Pricing Model.
- **ICP Target Personas**: Exact job titles (e.g. `VP of Sales`, `Head of RevOps`), seniorities, and organization scope.
- **5-Pillar Stack**:
  1. *Trigger*: Spreadsheet Upload, CRM Poller, Data Tool Search, Real-Time Intent, or Daily Cron.
  2. *CRM*: HubSpot, Salesforce, Attio, Pipedrive, Close, or Custom Webhook.
  3. *Outreach Sequencer*: Smartlead, Instantly, Amplemarket, HubSpot Sales Hub, Outreach, or Lemlist.
  4. *Automation Engine*: n8n (Self-Hosted / Cloud), Make.com, or Custom Docker.
  5. *Data Platform*: Apollo.io, Clay, ZoomInfo, Clearbit, Amplemarket Leads, or Firecrawl.
  6. *LLM Provider*: Claude 3.5 Sonnet, OpenAI GPT-4o, AWS Bedrock, Google Gemini, or DeepSeek V3.

### Phase 2: Configure Ingestion Trigger (Node 01)
Select the appropriate trigger node structure:
- **Spreadsheet Upload**: `n8n-nodes-base.webhook` with `options.binaryData = true` + CSV parser.
- **CRM Sync**: `n8n-nodes-base.httpRequest` or CRM trigger polling for newly created leads.
- **Data Tool Search**: `n8n-nodes-base.scheduleTrigger` + automated NLP search query.
- **Intent Stream**: `n8n-nodes-base.webhook` for instant visitor identification (RB2B, Clearbit).
- **Scheduled Cron**: `n8n-nodes-base.scheduleTrigger` configured for 2:00 AM daily batches.

### Phase 3: CRM Deduplication Shield (Node 03)
Generate the exact search query for the selected CRM:
- Query contacts/companies by domain or email.
- If domain has an open deal, active opportunity, or existing client tag, halt downstream sequence enrollment.

### Phase 4: Contact Reveal & ICP Extraction (Node 04)
Construct the API request for the chosen data platform embedding the configured ICP titles:
- Target exact titles with boolean matching (e.g., `["VP of Sales", "Head of RevOps"]`).
- Request verified work email, direct phone number, and LinkedIn URL.

### Phase 5: AI Pain-Point Analysis & PAS Copywriting (Node 05)
Engineer the LLM reasoning prompt using the 3-Sentence Problem-Agitate-Solve framework:
- **Sentence 1 (Problem)**: Specific observation about the prospect's company or role.
- **Sentence 2 (Agitate)**: Quantification of the core operational friction or revenue loss.
- **Sentence 3 (Solve)**: Low-friction introduction to the client's offer with clear pricing context and low-commitment CTA.

### Phase 6: Sync to CRM & Sequencer (Nodes 06-09)
- **Node 06 (Approval Gate)**: IF node routing to Slack review when human review is enabled, or passing through in autopilot mode.
- **Node 07 (CRM Upsert)**: Creates or updates contact with status `OUTREACH_ACTIVE` and attaches AI research notes.
- **Node 08 (Sequencer Enrollment)**: Pushes verified email, personalized subject, and PAS body copy into active SDR sequence.
- **Node 09 (Slack Alert)**: Sends rich card notification with prospect details and 1-click approval link.

---

## 📦 Deliverables to Produce

When executing a prospect automation task, always generate:
1. **n8n Workflow JSON (`.n8n.json`)**: Production-ready schema with valid node parameters and complete graph connections.
2. **Environment Template (`.env.template`)**: Exact required API keys, IDs, and endpoints for the chosen stack.
3. **Contact Reveal Payload**: Complete JSON body and `cURL` test command.
4. **Dynamic AI Copy Sample**: Tailored PAS cold email preview matching the company's value prop and target persona.
5. **GTM Architecture Spec (`.md`)**: Comprehensive technical documentation of the outbound pipeline.
6. **Agent Skill Definition (`SKILL.md`)**: Slash command interface for reps (`/prospect-search <domain>`).

---

## ✅ Quality & Validation Checklist

Before presenting any outbound workflow:
- [ ] Are all 5 pillars accounted for (Trigger, CRM, Outreach, Automation, Data)?
- [ ] Is Node 01 dynamically matched to the requested trigger type?
- [ ] Does the CRM deduplication shield prevent emailing existing clients or open deals?
- [ ] Does the contact reveal query contain the exact ICP job titles requested?
- [ ] Is the AI copywriting strictly structured around the 3-sentence PAS framework?
- [ ] Are all n8n node connections valid with zero disconnected orphan nodes?
- [ ] Are all secrets and API keys externalized to environment variables?
