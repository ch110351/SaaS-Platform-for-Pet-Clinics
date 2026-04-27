# Google Stitch Wireframe Workflow

## Goal

Use Google Stitch MCP to produce a consistent CRM wireframe set for the **PetCare Cloud for Clinics** admin dashboard.

This workflow is optimized for:

- fast low-fidelity wireframes first
- consistent layout and design language
- page-by-page iteration
- easy handoff into frontend implementation later

## Environment Status

- `STITCH_API_KEY` is configured in the local user environment
- Stitch MCP health check passed on `2026-04-24`
- Codex MCP server entry is configured in `C:\Users\wesley.gu\.codex\config.toml`

## Product Scope

Project type: B2B2C SaaS CRM dashboard for pet clinics

Core users:

- clinic owner
- receptionist
- veterinarian
- clinic manager
- marketing or admin staff

Core modules:

1. Dashboard
2. Member Management
3. Pet Profiles
4. Appointment Management
5. Activity Management
6. Content Management
7. Marketing Tools
8. Reports
9. System Settings

## Visual Direction

Use this direction in every Stitch prompt:

- clean
- trustworthy
- medical-light
- warm but professional
- desktop-first SaaS dashboard
- left sidebar plus top header layout
- white and light gray surfaces
- teal / cyan / soft blue as primary accent
- warm orange as secondary accent
- subtle rounded cards
- chart-friendly information hierarchy

## Wireframe Rules

- Start with grayscale or low-color wireframes first
- Focus on layout, hierarchy, flows, and table structure
- Use realistic mock clinic data
- No real API or backend assumptions
- Keep all modules visually consistent
- Prefer desktop width and tablet-friendly responsiveness
- Each page should be understandable within 5 seconds

## Execution Order

### Phase 1: Foundation

Create one shared layout concept:

- sidebar navigation
- top header
- page title area
- KPI cards
- table pattern
- filter bar pattern
- drawer / detail panel pattern

Deliverable:

- one Dashboard wireframe that defines the design language

### Phase 2: Core CRM Flow

Create the operational pages in this order:

1. Dashboard
2. Appointment Management
3. Member Management
4. Pet Profiles

Deliverable:

- main clinic daily-operation workflow is fully visible

### Phase 3: Growth and Content

Create:

1. Activity Management
2. Content Management
3. Marketing Tools

Deliverable:

- engagement and outreach flows are covered

### Phase 4: Analytics and Admin

Create:

1. Reports
2. System Settings

Deliverable:

- business review and admin maintenance views are complete

## Recommended Stitch Prompting Flow

For each page, use this 3-step loop:

### Step 1: Base wireframe

Ask Stitch for:

- low-fidelity desktop wireframe
- clear layout blocks
- SaaS dashboard structure
- realistic module-specific tables and cards

### Step 2: Refine hierarchy

Ask Stitch to improve:

- section spacing
- card grouping
- action button placement
- filter placement
- status badge clarity

### Step 3: Align to shared system

Ask Stitch to align the page with:

- same sidebar
- same header
- same card radius
- same typography hierarchy
- same grid and spacing rules

## Naming Convention

Use these page names in Stitch:

- PetCare CRM - Dashboard
- PetCare CRM - Appointments
- PetCare CRM - Members
- PetCare CRM - Pets
- PetCare CRM - Activities
- PetCare CRM - Content
- PetCare CRM - Marketing
- PetCare CRM - Reports
- PetCare CRM - Settings

## Prompt Template

Use this structure for every page:

```text
Create a low-fidelity desktop wireframe for the [PAGE NAME] page of a SaaS CRM dashboard for pet clinics.

Product:
PetCare Cloud for Clinics

Design direction:
Clean, trustworthy, medical-light, warm but professional.

Layout:
Left sidebar navigation, top header, spacious content area, 12-column dashboard feeling, large cards, clear table structure.

UI style:
Modern B2B SaaS admin dashboard, easy to scan, responsive for desktop and tablet, realistic mock data, no backend assumptions.

Page goal:
[PAGE GOAL]

Required sections:
[PAGE SECTIONS]

Important actions:
[PAGE ACTIONS]

Please keep this page visually consistent with the rest of the CRM dashboard system.
```

## Page Briefs

### Dashboard

Goal:
Show today's operations and overall clinic performance.

Sections:

- KPI cards
- appointment trend chart
- service category chart
- today's appointments table
- reminder panel

Actions:

- add appointment
- create activity
- quick search member

### Appointments

Goal:
Manage the daily appointment schedule and check-in flow.

Sections:

- date selector
- status tabs
- appointment table
- quick action area

Actions:

- add appointment
- check in patient
- reschedule appointment
- cancel appointment

### Members

Goal:
Manage pet owner records and relationships with pets.

Sections:

- filter bar
- member table
- member detail drawer
- linked pets list
- visit history summary

Actions:

- add member
- edit member
- create appointment
- view pet profile

### Pets

Goal:
Manage pet profiles and health-related records.

Sections:

- pet list table
- pet profile panel
- owner information card
- health record timeline
- vaccine reminder area

Actions:

- add pet
- add medical note
- view owner

### Activities

Goal:
Manage campaigns, lectures, and event operations.

Sections:

- activity cards or table
- activity detail
- registration list
- attendance summary

Actions:

- create activity
- edit activity
- view campaign performance

### Content

Goal:
Manage banners, announcements, health articles, and moderation queues.

Sections:

- announcement list
- app banner list
- article list
- review queue

Actions:

- create announcement
- create article
- edit banner

### Marketing

Goal:
Manage retention and engagement tools.

Sections:

- coupon list
- member segments
- campaign history
- push notification mock log

Actions:

- create coupon
- create campaign
- target member segment

### Reports

Goal:
Show clinic performance with business metrics and trends.

Sections:

- KPI row
- monthly appointments chart
- member trend comparison
- service ranking
- activity conversion chart

Actions:

- export report
- change date range

### Settings

Goal:
Manage clinic profile and system preferences.

Sections:

- clinic profile form
- business hours
- staff accounts
- roles and permissions

Actions:

- edit clinic profile
- manage staff
- update permissions

## How To Use In Codex

After restarting Codex so the MCP config reloads, you can ask:

```text
Use Stitch MCP to create a low-fidelity wireframe for PetCare CRM - Dashboard based on Stitch_Wireframe_Workflow.md.
```

Then continue page by page:

```text
Use the same design language and create PetCare CRM - Appointments next.
```

## Suggested Next Build Sequence

1. Dashboard
2. Appointments
3. Members
4. Pets
5. Activities
6. Reports
7. Content
8. Marketing
9. Settings
