# Project memory

## Product intent & audience

- Portfolio-style web app presenting an AI governance case study: an AI recruitment assistant, documented across eight documents (Overview, System Inventory, Impact Assessment, Governance Policy, Human Oversight Plan, Incident Register, Framework Map, Assumptions).
- Audience: governance reviewers / stakeholders who need to browse documents, see key warnings, and work through approval gates.
- Authoritative content lives in the user's markdown documents, converted to structured data; content fidelity matters.

## Brand personality & voice

- Formal, compliance-oriented tone fitting an audit/governance context; clarity and trustworthiness prioritized.

## Visual design & UX direction

- Dark green sidebar navigation listing all documents with one-line descriptions; app shell with sidebar + document views.
- Key content rendered with intent: tables as styled tables, ownership/metadata as cards, critical warnings (e.g. "No production approval", prohibited data inputs) in colored highlight boxes.
- Interactive Go/No-Go Checklist page: tickable approval gates with a progress bar; states are "No production approval yet" → "eligible for governance review"; progress persisted in browser (localStorage) with reset option.
- Collapsible framework-alignment notes per document; subtle animations; fully responsive with slide-in mobile menu.

## Decisions, constraints & rationale

- Checklist state is per-browser by design so far; user may want shared state via Supabase (offered, not confirmed).
- Conclusion and warnings are emphasized deliberately because production approval status is the pivotal message of the case study.

## Open questions & assumptions

- Should checklist progress be shared across a team (Supabase) instead of local-only? Awaiting user decision.
- Assumed the eight source documents fully define the app's content; no additional pages requested yet.