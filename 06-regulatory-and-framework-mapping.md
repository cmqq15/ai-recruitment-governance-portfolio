# Regulatory and Framework Mapping — One-Page View

> **Important:** This is an educational applicability screen, not legal advice or a compliance determination. Counsel must assess actual jurisdiction, dates, thresholds, exemptions, vendor role, and deployment facts.

| Authority / framework | Why it may matter for this scenario | Portfolio evidence/control | Owner |
| --- | --- | --- | --- |
| **EU AI Act** | Employment/recruitment AI is treated as a high-risk use case when the Act applies. Obligations may include risk management, data governance, technical documentation, logging, transparency, human oversight, accuracy/robustness/cybersecurity, and post-market monitoring. | Inventory; impact assessment; governance policy; oversight plan; incident register; vendor controls. | Counsel + RAI + System owner |
| **NYC Local Law 144** | May apply to an automated employment decision tool used for candidates/employees in NYC. It includes requirements around bias audit, public summary, and notices, subject to scope and legal interpretation. | Pre-use jurisdiction screen; independent bias-audit plan; candidate notice process; audit record. | Employment Counsel + TA |
| **GDPR** | CV screening processes personal data. Key issues can include lawful basis, transparency, data minimization, security, data-subject rights, DPIA, processors/transfers, retention, and safeguards concerning solely automated decisions. | Privacy assessment; data inventory; notice/rights path; human intervention; DPA/vendor due diligence; retention/access controls. | Privacy Officer |
| **US employment nondiscrimination law** | Hiring criteria and AI-assisted processes may create disparate treatment or disparate impact risks, depending on facts and jurisdiction. | Job-related criteria; proxy review; testing and monitoring; human review; incident response. | Employment Counsel + HR |
| **NIST AI RMF — GOVERN** | Calls for organizational policies, accountability, legal/regulatory awareness, culture/training, and impact documentation. | Inventory, policy, ownership matrix, assessment, training, approval gates. | RAI / Enterprise Risk |
| **NIST AI RMF — MAP / MEASURE** | Frames context, affected groups, risks, testing, evaluation, and documentation. | Impact assessment, data/process mapping, validation plan, representative test coverage, monitoring metrics. | Technical owner + RAI |
| **NIST AI RMF — MANAGE** | Calls for risk prioritization/treatment, monitoring, communication, incident response, recovery, and continual improvement. | Mitigation register, pause criteria, incident register, CAPAs, reapproval/change control. | System owner + RAI |
| **ISO/IEC 42001:2023** | Provides an AI management-system framework: policy, roles, risk/impact assessment, lifecycle operation, documentation, performance evaluation, corrective action, and improvement. | All six governance artifacts form a directional evidence set; a full ISO implementation needs organization-wide AIMS scope and audit evidence. | AI Management System owner |

## Document-to-framework crosswalk

| Portfolio artifact | NIST AI RMF focus | ISO/IEC 42001 directional focus |
| --- | --- | --- |
| AI System Inventory | GOVERN; MAP | Context, roles, documented information, operational control |
| AI Impact Assessment | GOVERN 4.2; MAP; MEASURE; MANAGE 1 | AI impact/risk assessment and treatment |
| AI Governance Policy | GOVERN 1–3 | Policy, leadership, competence, operational control |
| Human Oversight Plan | GOVERN 2–3; MANAGE 1 | Human oversight, competence, operation |
| AI Incident Register | MANAGE 4.2–4.3 | Monitoring, nonconformity/corrective action, improvement |

## Practical compliance questions before launch

1. Where are candidates located and where is the tool used?
2. Does the workflow meet the definition of an automated employment decision tool or high-risk AI system in each relevant jurisdiction?
3. What notices, assessments, bias audits, documentation, human-review rights, and reporting are required before use?
4. Does the vendor contract support the organization’s security, privacy, audit, change-notice, and incident obligations?
5. Can Northstar demonstrate that every operational criterion is necessary, job-related, validated, and accessible?