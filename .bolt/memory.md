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
- Interactive Go/No-Go Checklist page: tickable approval gates with a progress bar; states are "No production approval yet" → "eligible for governance review". Now backed by Supabase (shared record) instead of localStorage.
- Checklist page includes a "Your name" reviewer field, a "Last updated [date] by [name]" line, and a save-state indicator ("Saving…", "Saved", "Save failed — try again"); friendly error message on connection failure.
- Collapsible framework-alignment notes per document; subtle animations; fully responsive with slide-in mobile menu.

## Decisions, constraints & rationale

- Checklist state migrated from per-browser localStorage to a shared Supabase record (user confirmed); reset clears it for everyone.
- Supabase client reads connection details from Vite env vars; table is provisioned with protective policies (RLS); no credentials stored in the repo or memory.
- Ticks save to the database immediately on change; loads pull the shared record on page open.
- Conclusion and warnings are emphasized deliberately because production approval status is the pivotal message of the case study.

## Open questions & assumptions

- Assumed the eight source documents fully define the app's content; no additional pages requested yet.
- Checklist edits are shared and not user-account-gated; may need auth if the audience grows (not requested).