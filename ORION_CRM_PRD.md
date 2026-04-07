# Orion CRM — Product Requirements Document

**Version:** 1.0  
**Product:** Orion CRM  
**Type:** AI-Powered Customer Relationship Management System  
**Stack:** Next.js 14 · Fastify · PostgreSQL · Redis · BullMQ · Socket.io · LLM API

---

## 1. Product Overview

Orion CRM is an AI-native customer relationship management platform built for modern B2B sales teams. Unlike traditional CRMs that require manual data entry and static workflows, Orion uses machine learning and large language models to actively assist sales representatives — scoring leads in real time, predicting deal outcomes, automating follow-ups, and surfacing strategic insights through a conversational AI interface called **Ask Orion**.

The system is designed around three core principles:
- **Intelligence first** — every view surfaces AI-generated insights, not just raw data
- **Automation by default** — repetitive tasks like lead scoring, follow-up sequences, and email ingestion happen without manual triggers
- **Actionable context** — every lead, deal, and contact view tells the rep exactly what to do next and why

---

## 2. User Roles

| Role | Description |
|------|-------------|
| **Admin** | Full access to all settings, automations, team management, and data |
| **Sales Rep** | Access to leads, pipeline, opportunities, and Ask Orion |
| **Viewer** | Read-only access to dashboard and pipeline |

---

## 3. Pages & Features

### 3.1 Dashboard (`/`)

**Purpose:** Give a real-time snapshot of sales health and today's priorities.

**Features:**
- Stat cards: Total Leads, Active Opportunities, Closed Deals, Revenue — each with percentage change vs last period
- Recent Activity feed — timestamped log of system and user actions (lead created, deal closed, email sent, meeting scheduled)
- Pipeline Overview — each stage with opportunity count, total value, and a progress bar
- AI Predictor widget — shows conversion probability trend for the week
- Quick action button: Add Lead

---

### 3.2 Leads & Contacts (`/leads`)

**Purpose:** Central table of all leads with AI scoring and next-action guidance.

**Features:**
- Leads table with columns: Lead Name + Company, AI Score (0–100 with badge), Source (email/social/referral icon), Status (Interested / Contacted / Nurturing / Qualified), Next Action (AI-suggested), Action menu
- AI Score badge — color-coded: green (80+), amber (50–79), red (<50). Score is recalculated automatically based on engagement patterns
- Filter by: Score, Status, Source, Date added
- Sort by: AI Score, Name, Date
- Search by name or email
- Pagination (showing X of Y leads)
- **Add Lead** modal — fields: Name, Company, Email, Phone, Source, Initial Status
- **Feature Spotlight** card — shows Automated Capture status (how many channels are syncing)
- **AI Predictor** panel — shows weekly conversion probability change with a "View Forecast" CTA
- Capture Activity bar chart — lead volume by day of week
- Each row is clickable, navigates to individual lead detail

---

### 3.3 Lead Detail (`/leads/[id]`)

**Purpose:** Deep view of a single lead with full AI context and interaction history.

**Features:**
- Lead header: Name, Company, Title, tags (Enterprise Deal, Closing Q4), Active Intelligence status
- **Confidence Score** card — large percentage display, shows change since last interaction (e.g. +12% following stakeholder engagement)
- **Opportunity Summary** panel:
  - Projected Value
  - Contact Point (name + avatar)
  - Sales Cycle progress (Day X of Y, status: Ahead / On Track / Behind)
  - Key Barrier (AI-identified blocker, e.g. "Legacy Integration Fears")
- **Active Focus Area** — shows what Orion is currently doing (e.g. "Human-Sounding Follow-up Active — simulating consultative email thread addressing CTO concerns about API throughput")
- **Predictive Upsell** panel — AI-identified upsell opportunities with probability tags (High Probability / Cross-sell Opportunity) and estimated ARR
- **Orion Strategy Tip** — contextual tip based on the contact's recent social activity or behavior (e.g. "Decision maker liked a post about Modular Architecture — use this to highlight swappable nodes")
- **Automated Interaction Timeline** — filterable by All / Emails / Calls. Shows:
  - Automation follow-ups (with human-sound simulation label)
  - Outbound calls (duration, participants, tags like Budget Mentioned, API Discussion)
  - Contract revisions
  - Each entry has timestamp and preview text
- **Contact Panel** (right sidebar):
  - Avatar, Name, Title
  - Sentiment Analysis bar (Pessimistic → Optimistic)
  - Key Motivation (e.g. "Scalability without headcount")
- **Recent Mentions** panel — quotes from call transcripts or emails with a "Draft Response" CTA
- Ask Orion inline bar — pre-filled with context, e.g. "What are the main risks?" or "Draft an email"

---

### 3.4 Pipeline (`/pipeline`)

**Purpose:** Kanban-style view of all deals by stage with AI win probability.

**Features:**
- Horizontal columns: Lead In → Qualified → Proposal → (additional custom stages)
- Each column shows stage name + deal count badge
- **Deal cards** show:
  - Contact avatar + name
  - Deal value
  - Win Probability percentage + progress bar
  - AI tags: "High Velocity Lead", "Predicted Upsell: Cloud Expansion"
- Cards are color-accented based on win probability
- Drag-and-drop to move deals between stages (updates stage in DB)
- Ask Orion bar at the bottom — placeholder: "Ask Orion to predict upsell for specific leads…" with tool toggle (+4 tools indicator)
- Clicking a card navigates to the Opportunity detail page

---

### 3.5 Opportunities (`/opportunities`)

**Purpose:** List view of all active sales opportunities with quick creation.

**Features:**
- Table or card grid of opportunities
- Fields: Company, Contact, Stage, Value, Win Probability, Close Date, Owner
- Filter and sort
- Create Opportunity modal — fields: Company, Contact, Stage, Value, Expected Close Date
- Clicking an opportunity navigates to its detail page (similar structure to Lead Detail)

---

### 3.6 Opportunity Detail (`/opportunities/[id]`)

**Purpose:** Same deep-view as Lead Detail but scoped to a specific deal/opportunity.

Shares the same component structure as Lead Detail with deal-specific data (projected value, sales cycle, contract revisions, etc.).

---

### 3.7 Ask Orion — Intelligence Engine (`/orion`)

**Purpose:** Conversational AI interface for sales intelligence queries.

**Features:**
- Chat interface with history sidebar (Current Analysis, Lead Scoring, Q3 Forecast, Archived Syncs, System Logs)
- **New Intelligence Thread** button
- AI responds with structured cards, not just text:
  - **Daily High-Intent Priority Analysis** — top 3 leads ranked by conversion probability with score, signal description, and label (Priority One / High Velocity / Expansion Lead)
  - **Conversion Trend Forecast** chart — projected vs actual conversion rate as bar chart
  - **Strategic Recommendation** section below each analysis
- Supports natural language queries:
  - "Which leads should I prioritize today?"
  - "Draft a follow-up email for Sarah Chen"
  - "What are the main risks on the Global Dynamics deal?"
  - "Show me Q3 forecast"
- Voice input support (microphone button)
- Model label shown: Intelligence Engine v2.4
- Disclaimer: "Orion AI may provide inaccurate data. Please verify critical financial metrics."

---

### 3.8 Automation Settings (`/settings`)

**Purpose:** Configure the AI logic, lead capture rules, and outbound sequences.

**Sections:**

#### Ask Orion Intelligence
Configure which AI capabilities are active:
- **Sentiment Analysis** — toggle
- **Intent Mapping** — toggle  
- **Predictive Scoring** — toggle

#### Lead Capture Rules
- **Email Lead Ingestion** — automatically parse incoming emails and create contact profiles with AI enrichment (Active/Inactive toggle)
- **Social Intent Sync** — monitor LinkedIn and X/Twitter engagement to flag high-intent interactions (Active/Inactive toggle)

#### AI Scoring Logic
- **Threshold Alert** — notify team when lead score exceeds 85 (toggle)
- **Decay Prevention** — auto-flag and re-engage leads untouched for 48h (toggle)

#### Outbound Automation
- **Smart Follow-up** — trigger follow-up sequence after first contact if no reply within 3 days. Uses NLG to tailor emails based on last conversation context. Tags: High Accuracy, Dynamic Content
- **System Efficiency** card — shows response rate optimization % and comparison to industry average
- **View All Sequences** link

#### Status Panel (right sidebar)
- Automations Active count
- Time Saved (last 30 days)
- Recent Logs (Inbound Rule Applied, Sequence Triggered, Threshold Alert)
- Full Activity Report button
- **Orion Suggests** — proactive suggestion (e.g. "You have 4 stale leads. Consider enabling Decay Prevention.")

#### Create Custom Rule
- Button to open a rule builder modal (trigger + condition + action)

---

## 4. AI Features (Orion Intelligence Layer)

| Feature | Description |
|---------|-------------|
| **AI Lead Scoring** | 0–100 score per lead based on email engagement, social signals, firmographic data, and historical conversion patterns. Recalculated every time a new interaction is logged. |
| **Confidence Score** | Per-opportunity probability of closing. Updates in real time via WebSocket when new interactions occur. |
| **Predictive Upsell** | Identifies cross-sell and upsell opportunities based on the account's usage trajectory and similar customer patterns. |
| **Human-Sound Simulation** | Generates and sends follow-up emails that read as written by the rep, not a bot. Uses conversation history as context. |
| **Intent Mapping** | Monitors LinkedIn activity, email opens, pricing page visits, and webinar attendance to infer purchase intent. |
| **Sentiment Analysis** | Analyzes email and call transcript language to score contact sentiment (Pessimistic → Optimistic). |
| **Decay Prevention** | Automatically flags leads with no activity in 48h and triggers a re-engagement sequence. |
| **Strategy Tips** | Surfaces contextual selling tips based on the contact's recent public activity (LinkedIn posts, job changes, company news). |
| **Daily Priority Analysis** | Every morning, ranks all active leads by conversion probability for that day based on overnight behavioral signals. |
| **Conversion Forecast** | Projects lead conversion rate vs actual performance using historical pipeline data. |

---

## 5. Automation Engine

### Triggers
- New lead created
- Lead score crosses threshold (>85)
- No activity on lead for 48h (decay)
- First outbound contact sent with no reply after 3 days
- Inbound email received from unknown sender
- LinkedIn mention or DM detected

### Actions
- Create/update lead record
- Send follow-up email (NLG-generated)
- Notify team member (in-app + email)
- Move deal to next pipeline stage
- Log interaction to timeline
- Re-score lead

### Sequences
- Multi-step outbound sequences with configurable delays
- Each step uses AI to personalize content based on last interaction
- Active sequences show enrolled prospect count

---

## 6. Real-Time Features (WebSocket)

- Confidence score updates live when a new interaction is logged
- Timeline events appear in real time without page refresh
- AI scoring updates push to the leads table automatically
- Automation log updates appear in the Settings activity feed

---

## 7. Data Models

### Lead
`id, name, email, phone, company_id, source, status, ai_score, created_at, updated_at, owner_id, last_contacted_at`

### Contact
`id, name, email, title, avatar_url, company_id, sentiment_score, key_motivation, lead_id`

### Company
`id, name, industry, size, website, linkedin_url`

### Opportunity
`id, title, lead_id, contact_id, stage_id, value, confidence_score, close_date, sales_cycle_days, key_barrier, owner_id, created_at`

### PipelineStage
`id, name, order, color`

### Interaction
`id, opportunity_id, lead_id, type (email/call/note/contract), content, direction (inbound/outbound), is_ai_generated, created_at, participants`

### AutomationRule
`id, name, trigger, conditions (JSON), actions (JSON), is_active, created_at`

### Sequence
`id, name, steps (JSON array of {delay, template}), is_active`

### SequenceEnrollment
`id, sequence_id, lead_id, current_step, enrolled_at, status`

### AIScore
`id, lead_id, score, delta, reason, calculated_at`

---

## 8. Technical Constraints

| Constraint | Detail |
|-----------|--------|
| **Authentication** | JWT-based auth with refresh tokens. Session stored in Redis. |
| **AI Rate Limiting** | LLM API calls are queued via BullMQ to prevent rate limit errors. Max 10 concurrent AI jobs. |
| **Email Ingestion** | Inbound emails parsed via webhook (SendGrid Inbound Parse or similar). PII stripped before LLM processing. |
| **Data Privacy** | No raw email content stored permanently. Only AI-extracted structured data retained. |
| **Real-time** | WebSocket connections managed via Socket.io with Redis adapter for horizontal scaling. |
| **Score Freshness** | AI scores must recalculate within 60 seconds of a new interaction being logged. |
| **Uptime** | API target 99.9% uptime. Background workers are fault-tolerant with BullMQ retry logic (3 retries, exponential backoff). |
| **Search** | Lead/contact search uses PostgreSQL full-text search (tsvector). No external search service required at MVP. |
| **File Storage** | Contact avatars and attachments stored in S3-compatible object storage (e.g. Cloudflare R2). |
| **Environment** | Secrets managed via `.env.local`. Never committed to version control. |

---

## 9. Non-Functional Requirements

- **Performance:** Leads table must load within 500ms for up to 10,000 records (with pagination)
- **Scalability:** Background worker pool scales horizontally. Redis queue handles burst traffic.
- **Accessibility:** WCAG 2.1 AA compliance for all interactive elements
- **Mobile:** Responsive layout down to 768px (tablet). Mobile-first is not required at MVP.
- **Offline:** No offline support required at MVP.
- **Internationalization:** English only at MVP. i18n-ready architecture (next-intl compatible).

---

## 10. Out of Scope (MVP)

- Native mobile apps (iOS / Android)
- Two-way calendar sync (Google Calendar / Outlook)
- Video call integration (Zoom / Meet recording ingestion)
- Multi-currency support
- Custom dashboard builder
- Public API / webhooks for external developers
- White-label / multi-tenant support

---

## 11. Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons |
| Backend | Node.js, Fastify, TypeScript |
| Database | PostgreSQL 16 via Prisma ORM |
| Cache | Redis 7 |
| Queue | BullMQ (backed by Redis) |
| Real-time | Socket.io with Redis adapter |
| AI | Anthropic Claude API / OpenAI GPT-4o |
| Email | Resend or SendGrid |
| Storage | Cloudflare R2 or AWS S3 |
| Auth | JWT + bcrypt, sessions in Redis |
| DevOps | Docker Compose (local), Turbo monorepo |
| Hosting | Vercel (frontend), Railway or Render (API + workers) |

---

## 12. Environment Variables Required

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/orion_crm

# Redis
REDIS_URL=redis://localhost:6379

# Auth
JWT_SECRET=
JWT_REFRESH_SECRET=

# AI
ANTHROPIC_API_KEY=
OPENAI_API_KEY=

# Email
RESEND_API_KEY=
EMAIL_FROM=noreply@orioncrm.com

# Storage
S3_BUCKET=
S3_ACCESS_KEY=
S3_SECRET_KEY=
S3_ENDPOINT=

# App
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

---

*Orion CRM — Built to close deals, not manage software.*
