# AI Recruitment Governance Portfolio

> **Portfolio case study — fictional organization and system.** This repository demonstrates practical AI governance artifacts for an AI Recruitment Assistant that screens CVs and recommends candidates for recruiter review. It is not legal advice and is not a production approval package.

## The scenario

**Northstar Services** uses an AI Recruitment Assistant to extract job-relevant information from CVs and produce a ranked shortlist for open roles. The tool may support recruiters; it **must not make an autonomous hiring, rejection, compensation, or employment decision**.

The portfolio applies governance controls to a high-impact employment use case. It assumes Northstar may recruit candidates in the United States and European Union, including New York City. Jurisdiction, deployment facts, vendor terms, and technical evidence must be confirmed before production use.

## Repository contents

| Document | Purpose |
| --- | --- |
| [01-ai-system-inventory.md](01-ai-system-inventory.md) | System record, ownership, data flows, risk classification, and lifecycle controls. |
| [02-ai-impact-assessment.md](02-ai-impact-assessment.md) | Impact assessment covering fairness, privacy, candidate impact, testing, and mitigations. |
| [03-ai-governance-policy.md](03-ai-governance-policy.md) | Policy for acceptable use, accountability, approval, documentation, and monitoring. |
| [04-human-oversight-plan.md](04-human-oversight-plan.md) | Human review roles, intervention points, override process, escalation, and training. |
| [05-ai-incident-register.md](05-ai-incident-register.md) | Incident process and simulated unfair-rejection incident with corrective actions. |
| [06-regulatory-and-framework-mapping.md](06-regulatory-and-framework-mapping.md) | One-page regulatory, NIST AI RMF, and ISO/IEC 42001 applicability map. |
| [assumptions.md](assumptions.md) | Assumptions, boundaries, and evidence still required before deployment. |

## Governance position

- **Risk tier:** High impact / high inherent risk because the system materially influences employment opportunities.
- **Decision boundary:** AI output is decision support only. A trained recruiter independently reviews each adverse or materially consequential recommendation.
- **Default control:** No automatic rejection; AI scores cannot be the sole basis for an employment decision.
- **Go-live gate:** Written approval by the accountable business owner, Privacy, Legal/Employment Counsel, Security, Responsible AI/Governance, and HR leadership after the evidence listed in the impact assessment is complete.
- **Continuous controls:** Drift and fairness monitoring, candidate-facing notice where required, audit logging, incident management, periodic reapproval, and vendor oversight.

## How to review this portfolio

1. Read the [assumptions](assumptions.md) first; they define the fictional case-study boundary.
2. Use the inventory to understand what is being governed.
3. Review the impact assessment before the policy and operational oversight plan.
4. Trace each control to NIST AI RMF and ISO/IEC 42001 using the framework map.
5. Treat the incident register as evidence that governance includes recovery and learning—not only pre-deployment approval.

## Reference materials used

- NIST AI RMF Playbook: Govern and Manage functions
- NIST AI RMF 1.0
- Microsoft Responsible AI Impact Assessment Template
- Microsoft Cloud Adoption Framework: Govern AI
- Microsoft Responsible AI tools and practices
- ISO/IEC 42001:2023 (mapping is directional; the standard itself should be consulted for conformance work)

## Portfolio limitations

This repository contains governance templates and a simulated incident, not empirical validation. Before use in a real organization, complete role-specific data mapping, vendor due diligence, legal review, accessibility review, security testing, a documented bias audit where applicable, and testing with representative data.

## License

This portfolio is licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/) (**CC BY 4.0**).

You may share and adapt these materials for any purpose, including commercially, provided you give appropriate credit to **Alex Hakuzimana**, link to the license, and indicate whether changes were made. See [LICENSE](LICENSE) for the full legal text.

## Suggested interview walkthrough

Explain: **(1)** why hiring is high impact, **(2)** why a score cannot decide alone, **(3)** what evidence is needed before launch, **(4)** how a recruiter can override an output, and **(5)** how an unfair outcome becomes an investigated, remediated incident.