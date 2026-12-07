# Zhero — Build Roadmap & Working Checklist

> This is the source of truth for implementation progress. Work through the phases in order. Check an item only after its code, tests, and documentation are complete.

## Product decisions

- **Product:** Public-facing intelligent medical equipment maintenance platform.
- **Scope:** Multiple equipment categories from the beginning, using a shared equipment model and equipment-specific profiles.
- **Primary users:** Biomedical engineers, clinical engineering teams, healthcare facility equipment teams, and authorised platform users.
- **Core capabilities:** Equipment registry, technical knowledge/RAG, evidence-linked AI assistance, maintenance cases, digital-twin-style monitoring/simulation, automation, reporting and analytics.
- **Safety boundary:** Zhero is a decision-support and maintenance-workflow tool. It must not control clinical equipment, replace manufacturer instructions, or autonomously authorise safety-critical maintenance decisions.

## Delivery principles

1. Build a working vertical slice before adding breadth.
2. Keep the API and database as the source of truth; n8n orchestrates workflows but does not own business logic.
3. Every AI technical claim should be traceable to retrieved sources where available. Show uncertainty and say when evidence is insufficient.
4. Separate simulated/demo telemetry from real device data. Never label simulated values as live measurements.
5. Design equipment categories to be extensible; do not hard-code the platform around one machine.
6. Ship in small increments. Keep `main` stable and use feature branches and pull requests for larger changes.

## Architecture at a glance

- **Web app:** Next.js + TypeScript + Tailwind CSS.
- **API:** Python + FastAPI; validation with Pydantic.
- **Database:** PostgreSQL; pgvector for embeddings (managed PostgreSQL/Supabase is an option).
- **Authentication and authorisation:** managed auth or secure API-backed sessions; role-based access for platform admin, facility admin, engineer, and read-only user.
- **AI/RAG:** document ingestion, parsing, chunking, embeddings, retrieval, answer generation, source citations, and evaluation.
- **Automation:** n8n called through authenticated webhooks/API integrations.
- **Digital twin and telemetry:** Python services for simulated equipment state and time-series observations; MQTT/device integrations are a later, separately validated stage.
- **Deployment:** web frontend and API deployed independently; managed PostgreSQL; secrets held in deployment environment variables.

## Repository structure target

```text
Zhero/
├── apps/
│   └── web/                    # Next.js frontend
├── services/
│   └── api/                    # FastAPI backend
├── packages/
│   └── shared/                 # Shared contracts/types when needed
├── infrastructure/
│   ├── docker/                 # Local development containers
│   └── n8n/                    # Exported workflow JSON (no credentials)
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ROADMAP.md
│   ├── DATA_MODEL.md
│   ├── API_CONTRACTS.md
│   └── SAFETY_AND_AI_GOVERNANCE.md
├── tests/
│   └── integration/
├── .env.example
├── .gitignore
├── CONTRIBUTING.md
└── README.md
```

Create directories as their implementation phase begins; do not add empty placeholder applications just to match the diagram.

## Phase 0 — Project foundation

- [ ] Confirm product scope, terminology, and safety boundaries.
- [ ] Add architecture, roadmap, contribution, and security documentation.
- [ ] Choose and document package/runtime versions.
- [ ] Add root `.gitignore` and safe `.env.example`.
- [ ] Create the web app and API service skeletons.
- [ ] Add local development instructions and health-check endpoints.
- [ ] Add formatting, linting, and test commands.
- [ ] Establish feature-branch and pull-request workflow.

**Exit criteria:** A developer can clone the repository, follow the setup guide, start the web app and API locally, and verify the API health endpoint.

## Phase 1 — Identity, facilities and equipment registry

- [ ] Implement sign-up/sign-in and session handling.
- [ ] Implement roles and facility-level access boundaries.
- [ ] Create facility and user records.
- [ ] Create equipment categories and equipment model profiles.
- [ ] Register equipment with asset ID, manufacturer, model, serial number, location, commissioning date, status, and service metadata.
- [ ] Add equipment list, search, filters, and equipment detail pages.
- [ ] Add audit events for important changes.
- [ ] Add API and UI tests for permissions and equipment CRUD.

**Exit criteria:** An authorised user can register and manage multiple equipment types without cross-facility data leakage.

## Phase 2 — Technical document library and evidence-based assistant

- [ ] Upload manuals and service documents with file type/size validation.
- [ ] Store document metadata, ownership, equipment/model associations, and access permissions.
- [ ] Extract text from PDF and supported document formats.
- [ ] Chunk, embed, and index document content.
- [ ] Retrieve relevant passages with document/page references.
- [ ] Build an AI assistant that answers from retrieved evidence.
- [ ] Display citations, document identity, page/section where available, and confidence/limitations.
- [ ] Return an explicit insufficient-evidence response when retrieval is weak.
- [ ] Add ingestion, retrieval, citation, and answer-quality tests.
- [ ] Prevent users from retrieving documents they are not authorised to access.

**Exit criteria:** A user can upload an authorised equipment manual, ask a technical question, and receive a grounded answer with traceable source references—or a clear statement that the available evidence is insufficient.

## Phase 3 — Maintenance cases and work orders

- [ ] Create fault-report intake for equipment.
- [ ] Capture symptoms, observed condition, reporter, time, urgency, and attachments.
- [ ] Create maintenance cases and status lifecycle.
- [ ] Link cases to equipment, users, documents, and prior service history.
- [ ] Add engineer assignment and review/approval steps.
- [ ] Record inspection findings, actions, parts, outcomes, and follow-up.
- [ ] Add notifications and a full case audit trail.
- [ ] Test status transitions, permissions, and duplicate submissions.

**Exit criteria:** A fault report can become a traceable maintenance case that an authorised engineer can review, update, and close.

## Phase 4 — Digital-twin-style status and telemetry

- [ ] Define a common telemetry/event schema with units, timestamps, source, and quality flags.
- [ ] Define equipment-specific profiles and supported parameters.
- [ ] Build a simulator that generates clearly labelled synthetic readings.
- [ ] Display current simulated status and historical trends.
- [ ] Define configurable thresholds with units and provenance.
- [ ] Generate events when configured conditions are met.
- [ ] Link events to equipment and maintenance cases.
- [ ] Test missing, stale, implausible, and out-of-range readings.

**Exit criteria:** Multiple equipment profiles can display simulated operational state and history. The UI clearly distinguishes simulation from connected-device data.

## Phase 5 — Automation engine

- [ ] Define event contracts and idempotent API endpoints.
- [ ] Integrate n8n through authenticated webhooks.
- [ ] Automate fault-intake acknowledgement and case creation.
- [ ] Route cases based on configured equipment/facility rules.
- [ ] Notify responsible engineers and escalate overdue cases.
- [ ] Trigger follow-up reminders and maintenance schedule notifications.
- [ ] Record workflow execution IDs, outcomes, retries, and failures.
- [ ] Add manual review gates for safety-sensitive actions.
- [ ] Export versioned n8n workflow JSON without credentials.

**Exit criteria:** A test fault event can trigger a reliable, observable workflow, create or update a maintenance case, and notify the right role without making an autonomous safety decision.

## Phase 6 — Analytics, reporting and operational intelligence

- [ ] Build equipment availability and service-history views.
- [ ] Report fault frequency, downtime, response time, and maintenance workload.
- [ ] Add filters by facility, equipment type, manufacturer, and date.
- [ ] Generate downloadable maintenance reports.
- [ ] Add trend analysis with clear data-quality caveats.
- [ ] Evaluate AI outputs against a reviewed test set.
- [ ] Track retrieval quality, citation correctness, and unsupported-answer rate.

**Exit criteria:** Users can inspect maintenance performance and understand the data and limitations behind every metric.

## Phase 7 — Public beta, security and reliability

- [ ] Complete privacy and threat review.
- [ ] Verify tenant/facility isolation and role permissions.
- [ ] Add rate limits, upload restrictions, validation, and secure error handling.
- [ ] Store secrets only in environment/secret management; rotate exposed credentials.
- [ ] Add backups, migrations, logging, monitoring, and error reporting.
- [ ] Add CI checks and automated tests.
- [ ] Conduct usability testing with biomedical/clinical engineering users.
- [ ] Publish terms, privacy notice, support and responsible-disclosure guidance.
- [ ] Deploy staging, run acceptance tests, then deploy public beta.
- [ ] Document known limitations and supported equipment profiles.

**Exit criteria:** A tested public beta is deployed with documented limitations, access controls, operational monitoring, and a safe support process.

## First end-to-end demonstration

The first demonstrable workflow should be:

1. A user signs in and registers an item of equipment.
2. The user uploads a manual associated with that equipment/model.
3. The user asks a maintenance question.
4. Zhero retrieves relevant passages and returns a cited, qualified answer.
5. The user submits a fault report.
6. Zhero creates a maintenance case and triggers an n8n workflow.
7. An authorised engineer reviews the case and records the maintenance outcome.
8. Equipment history and the dashboard reflect the completed case.

## How we track progress

- Use this checklist as the canonical phase-level roadmap.
- Open a GitHub Issue for each implementation task that needs independent discussion or assignment.
- Use labels such as `phase-0`, `phase-1`, `frontend`, `backend`, `ai-rag`, `automation`, `documentation`, and `safety`.
- Move work through **Backlog → Ready → In progress → Review → Done** in a GitHub Project.
- Link every pull request to its issue and update this roadmap when work is merged.
- Do not mark a task complete until its acceptance criteria and tests pass.

## Current status

**Current phase:** Phase 0 — Project foundation  
**Current implementation status:** Initial backend and frontend scaffold committed. Local installation, runtime verification, and frontend/backend integration are still pending.
