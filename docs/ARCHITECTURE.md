# Zhero — System Architecture

## 1. Product definition

Zhero is a public web platform for biomedical and clinical engineering teams to organise medical equipment information, retrieve technical knowledge, manage maintenance work, inspect equipment status, and automate operational follow-up.

It is a maintenance decision-support platform—not a medical device controller, clinical diagnostic system, or replacement for manufacturer service procedures or qualified engineering judgement.

## 2. System boundaries

### Core platform responsibilities

- Manage users, facilities, roles, equipment, documents, cases, maintenance history, and audit records.
- Provide a permission-aware technical knowledge retrieval service.
- Generate AI-assisted explanations with source references and explicit limitations.
- Display simulated or explicitly integrated telemetry.
- Coordinate notifications, assignments, reminders, and case workflows.

### Explicit non-goals for the initial releases

- Sending commands to clinical equipment.
- Changing device operating parameters or safety limits automatically.
- Claiming predictive accuracy without validated datasets and evaluation.
- Treating synthetic telemetry as live equipment data.
- Giving service instructions unsupported by the uploaded/approved evidence.

## 3. Logical architecture

```text
                    Public Web Client
                   Next.js / TypeScript
                            |
                     HTTPS / API
                            |
                      FastAPI API
        ____________________|____________________
       |          |          |         |          |
    Identity   Equipment   Documents  Cases    Telemetry
       |          |          |         |          |
       |          |      Ingestion    |      Twin/Simulator
       |          |          |         |          |
       |          |     Embeddings    |          |
       |          |          |         |          |
       |          |       pgvector    |          |
       |__________|__________|_________|__________|
                            |
                      PostgreSQL
                            |
                 Event / Workflow Outbox
                            |
                    Authenticated API
                            |
                           n8n
                /            |            \
          Notifications   Assignment   Reminders
                            |
                    Workflow audit log
```

The API remains the authority for business rules and persisted state. n8n receives events and calls authenticated API endpoints; it should not connect directly to production tables or become the only place where business logic exists.

## 4. Recommended technology choices

| Layer | Initial choice | Responsibility |
|---|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS | Public web interface and authenticated dashboards |
| Backend | Python, FastAPI, Pydantic | API, validation, permissions, domain services |
| Relational data | PostgreSQL | Users, facilities, assets, documents, cases, events |
| Vector search | pgvector | Embedding storage and similarity retrieval |
| File storage | S3-compatible object storage | Manuals and attachments; private access |
| AI provider | Provider adapter for Groq/OpenAI-compatible APIs | Model inference behind a replaceable interface |
| Embeddings | Configurable embedding model | Document and query vectors |
| Document parsing | PyMuPDF and python-docx where appropriate | Text extraction and page/section metadata |
| Workflow automation | n8n | Notifications, routing, reminders, escalation |
| Charts | Recharts or equivalent | Equipment and maintenance dashboards |
| Testing | Pytest, frontend test tooling | Unit, integration, and acceptance tests |
| Deployment | Vercel or equivalent + API hosting + managed PostgreSQL | Public deployment |

Keep provider-specific code behind interfaces so model, embedding, database-hosting, and deployment choices can change without rewriting domain logic.

## 5. Domain modules

1. **Identity and access:** users, facilities, memberships, roles, permissions, sessions.
2. **Equipment registry:** categories, equipment models, assets, locations, service metadata.
3. **Knowledge library:** documents, versions, access controls, extraction jobs, chunks, embeddings.
4. **AI assistant:** retrieval, reranking where needed, prompt construction, answer generation, citations, feedback, evaluation.
5. **Maintenance management:** fault reports, cases, work orders, assignments, inspections, parts, outcomes.
6. **Digital twin and telemetry:** equipment profiles, synthetic/real data source metadata, observations, thresholds, events.
7. **Automation:** event outbox, webhook delivery, workflow runs, retry state, notification records.
8. **Analytics and audit:** derived metrics, activity history, access and change audit.

## 6. Multi-equipment design

Support multiple equipment types through shared entities and equipment-specific profiles.

A shared equipment asset should hold identity and lifecycle data such as facility, asset tag, manufacturer, model, serial number, location, installation date, and service status.

An equipment profile defines category-specific parameters, units, expected telemetry schema, document associations, and applicable maintenance templates. Do not assume every device has the same sensors or operating parameters.

Initial categories can include ultrasound systems, incubators, ventilators, ECG systems, CT, MRI, and laboratory equipment. Availability of a category in the registry does not mean Zhero has validated troubleshooting content or telemetry models for it. Show support/validation status per profile.

## 7. Data model — initial entities

- `users`
- `facilities`
- `facility_memberships`
- `roles` / `permissions`
- `equipment_categories`
- `equipment_models`
- `equipment_assets`
- `equipment_profiles`
- `documents`
- `document_versions`
- `document_chunks`
- `maintenance_cases`
- `work_orders`
- `case_events`
- `maintenance_actions`
- `telemetry_sources`
- `telemetry_observations`
- `equipment_events`
- `workflow_runs`
- `notifications`
- `audit_logs`

Use UUID primary keys, timestamps, foreign keys, explicit units, and facility-scoped authorisation. Store document access metadata alongside each document and enforce permissions during retrieval, not just in the UI.

## 8. RAG request lifecycle

1. Authenticate the user and establish facility/document permissions.
2. Validate the question and selected equipment context.
3. Embed the query using the configured embedding model.
4. Retrieve only chunks the user is permitted to access.
5. Rank/filter passages and retain document/page/section metadata.
6. Generate an answer constrained to the retrieved evidence.
7. Return answer, source references, limitations, and an insufficient-evidence signal where applicable.
8. Log model/provider, retrieval identifiers, latency, and user feedback without unnecessarily storing sensitive content.

Evaluate retrieval relevance, citation correctness, groundedness, and abstention behaviour with a reviewed question set before relying on the assistant for operational use.

## 9. Automation event lifecycle

1. A domain action occurs in the API, such as a new fault report.
2. The API commits the case change and an outbox event together.
3. A dispatcher delivers the event to an authenticated n8n webhook.
4. n8n applies routing and notification logic.
5. n8n calls API endpoints for permitted updates; endpoints enforce permissions and valid state transitions.
6. The workflow run ID, attempt, result, and errors are recorded.
7. Retries use idempotency keys to avoid duplicate cases or notifications.

Human approval is required for safety-sensitive decisions and maintenance actions.

## 10. Digital twin and telemetry lifecycle

- Every observation includes equipment ID, parameter, value, unit, timestamp, source, and quality/status metadata.
- Data source must be labelled as `simulated`, `test_rig`, or `connected_device`.
- Simulated data is visibly labelled in the interface and excluded from claims about real equipment performance.
- Validate units, ranges, timestamps, missing values, and stale readings.
- Thresholds must be equipment-profile-specific and documented; do not apply generic thresholds across device types.
- Real device connectivity is a later phase requiring device-specific interfaces, security review, and validation.

## 11. Security and safety controls

- Enforce facility-level access on every API operation.
- Keep uploaded manuals private by default and use short-lived authorised download links.
- Validate file type, file size, and parsing boundaries.
- Never commit API keys, tokens, database URLs, or n8n credentials.
- Apply rate limiting, input validation, secure session handling, and audit logging.
- Treat retrieved documents as untrusted content; documents must not be allowed to override system safety rules or access controls.
- Display AI output as assistance, not an approved service instruction.
- Require qualified human review for maintenance decisions and case closure where configured.
- Do not provide device-control pathways in the initial architecture.

## 12. Deployment shape

- Deploy frontend and API as separate services.
- Use managed PostgreSQL with migrations and backups.
- Use private object storage for manuals and attachments.
- Run n8n as a separately secured service with restricted webhook access.
- Configure secrets in hosting-provider secret stores.
- Maintain separate development, staging, and production environments.
- Add health checks, structured logs, monitoring, and error reporting before public beta.
