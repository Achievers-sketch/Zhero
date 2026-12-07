# Zhero

**Intelligent Digital Twin & Evidence-Verified AI for Medical Equipment Maintenance**

Zhero is a public-facing intelligent maintenance platform being developed to help biomedical and clinical engineering teams organise medical equipment, access technical knowledge, manage maintenance cases, monitor equipment status, and coordinate maintenance workflows.

The platform is designed for multiple equipment categories through a shared equipment model and equipment-specific profiles. Its AI features are intended to support engineering decisions with traceable evidence—not replace qualified professionals, manufacturer procedures, or safety checks.

## Project status

Planning and architecture baseline. Application implementation has not yet been scaffolded.

## Core capabilities (planned)

- Multi-equipment registry and equipment profiles.
- Technical document library and evidence-based RAG assistant.
- Maintenance fault reporting, cases, work orders, and service history.
- Digital-twin-style status views using clearly labelled simulated telemetry initially.
- Workflow automation for routing, notifications, reminders, and escalation.
- Maintenance analytics, reporting, audit trails, and role-based access.

## Technology direction

- **Web:** Next.js, TypeScript, Tailwind CSS
- **API:** Python, FastAPI, Pydantic
- **Data:** PostgreSQL, pgvector, private object storage
- **AI:** replaceable LLM and embedding provider integrations; retrieval-augmented generation (RAG)
- **Automation:** n8n through authenticated API/webhook integrations
- **Visualisation:** Recharts or equivalent

## Documentation and project tracking

- [System architecture](docs/ARCHITECTURE.md)
- [Build roadmap and working checklist](docs/ROADMAP.md)

The roadmap is the implementation source of truth. Follow its phases in order and update the checklist as work is completed. Use GitHub Issues for individual tasks and a GitHub Project board to track Backlog → Ready → In progress → Review → Done.

## Safety and scope

Zhero is a maintenance decision-support and workflow platform. It will not autonomously control clinical equipment or authorise safety-critical actions. Synthetic telemetry will be clearly labelled and will not be presented as live device readings. AI-generated technical guidance should include source references and limitations; qualified engineers remain responsible for review and decisions.

## Development

The application code and local setup instructions will be added as the foundation phase is implemented. Do not add real credentials to the repository. Use environment variables and keep local secrets in an untracked `.env` file.

## Contributing

See [GitHub Issues](https://github.com/Achievers-sketch/Zhero/issues) for planned work. Contributions should follow the roadmap and be submitted through focused branches and pull requests.
