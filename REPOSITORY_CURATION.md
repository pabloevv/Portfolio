# Repository curation report

Audit date: 7 December 2026. Account: [pabloevv](https://github.com/pabloevv).

22 connected repositories were inventoried. Five were selected for their engineering depth and complementary stories. The shortlist was inspected at README, dependency manifest and source level. This is a curation audit, not a security certification or execution of the upstream test suites.

| Project | Why selected | Scope |
| --- | --- | --- |
| [OpenLM](https://github.com/pabloevv/v2Proyecto_final) | Document ingestion, retrieval orchestration, model integration and citations. Mandatory flagship. | Co-developed. Current source uses BM25 and optional semantic fusion; positive-match and summary fallbacks mean the configured threshold is not universally enforced. Local JSON/disk storage. |
| [Pulso Training](https://github.com/pabloevv/APP-GYM) | Independent API, relational modeling, account isolation and concrete authentication implementation. | Private repository. PostgreSQL required for authentication. Test suites identified, not executed. |
| [Corazón Moraviano](https://github.com/pabloevv/corazon-moraviano-web) | Club publishing platform with database policies, approval controls and reviewable OCR. | Private repository. OCR requires staff review. Website URL documented in source; uptime and usage not measured. |
| [Nébula Reservas](https://github.com/pabloevv/AAA-ScheduleSaaS) | Scheduling rules, employee eligibility, overlap checks and tenant-aware modeling. | Private repository. Functional beta uses in-memory persistence and demo authentication; Prisma describes planned PostgreSQL persistence. |
| [Packet Tracer MCP Bridge V3](https://github.com/pabloevv/V3EXTENSION-MCP-FOR-PACKET-TRACER-MCPCREATION-CLAUDE-OR-CODEX) | Python/JavaScript integration, structured MCP tools, operation correlation and input catalogs. | Private repository. Prototype with basic validation and device-dependent CLI capture. |

Evidence paths and implementation notes for each case study are maintained in `src/data/projects.ts` and linked from its detail view. Private repository links require access. No private code excerpts, credentials or ICE internal source are included.

The other 17 repositories were excluded from featured work because they were overlapping versions, personal pages, exercises, narrower prototypes, an existing presentation site, an empty repository, or reserve candidates for a future deeper review. A detailed owner-only inventory is retained locally and excluded from publication.

ICE experience, education, certifications and research come from the supplied professional profile. No usage numbers, model accuracy, performance percentages or upstream test pass claims were invented. Architecture diagrams are explanatory; the retrieval walkthrough is illustrative and makes no live model call.
