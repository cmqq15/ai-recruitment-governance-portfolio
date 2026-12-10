# AI System Inventory — AI Recruitment Assistant

**Inventory ID:** AI-HR-001
**Status:** Proposed / pre-production case study
**Inherent risk:** High
**Last review:** 2026-12-10
**Next review:** Before pilot, quarterly during pilot, and at least annually after approval

## 1. System profile

| Field | Record |
| --- | --- |
| System name | AI Recruitment Assistant |
| Business purpose | Help recruiters organize CV information and identify applicants whose documented qualifications appear relevant to an approved job description. |
| Users | Recruiters, recruiting operations, HR leadership; limited technical administrators. |
| Impacted people | Applicants and candidates; indirectly, hiring managers and recruiting staff. |
| Output | Candidate-to-role relevance indicator, explanation citing CV evidence, confidence/uncertainty flag, and review queue. |
| Prohibited output use | Autonomous rejection, ranking as sole decision criterion, inference of protected traits, personality/emotion scoring, or use outside the approved vacancy. |
| Deployment stage | Design / governance review; not approved for production. |
| Delivery model | Assumed vendor-hosted application or API; deployment architecture must be confirmed. |

## 2. Ownership and accountability

| Role | Accountable responsibilities |
| --- | --- |
| Executive sponsor (CHRO) | Accountable for business use, resources, and risk acceptance. |
| System owner (Head of Talent Acquisition) | Owns intended use, operating procedure, reviewer training, KPI selection, and stop/use decisions. |
| Product/technical owner | Owns configuration, access control, change management, logging, and technical monitoring. |
| Responsible AI / Risk | Challenges assessment, maintains inventory, facilitates governance review, and tracks controls. |
| Privacy Officer | Approves privacy design, data minimization, notices, retention, and data-subject process. |
| Employment Counsel | Determines applicable employment and automated-decision rules; approves use restrictions and communications. |
| Information Security | Assesses vendor/system security and access controls. |
| Recruiter reviewer | Independently reviews recommendations; records override/rationale; escalates concerns. |
| Vendor | Provides technical documentation, change notices, security evidence, support, and contractual commitments. |

## 3. Data inventory and flow

| Data source | Examples | Purpose | Control |
| --- | --- | --- | --- |
| Applicant tracking system (ATS) | Application, CV, application status, requisition ID | Input and workflow routing | Least-privilege integration; encryption; audit log. |
| Candidate-provided CV | Employment history, skills, education, certifications | Extract job-relevant evidence | Minimize fields; redact or mask direct identifiers where feasible. |
| Approved job description | Essential skills, experience, location/eligibility constraints | Define evaluation criteria | Role owner approval; version control; no proxy criteria. |
| Recruiter review notes | Decision rationale, override, issue report | Accountability and monitoring | Separate access; retention schedule; avoid unnecessary sensitive detail. |
| Audit/test dataset (if lawfully available) | Segregated demographic or outcome data | Fairness testing | Privacy/legal approval; restricted access; aggregation where possible. |

**Prohibited or restricted inputs:** photos, names where de-identification is feasible, age/date of birth, race/ethnicity, religion, sex/gender identity, disability/medical data, nationality except a verified legal work-authorization requirement, marital/family status, union membership, inferred traits, and free-text criteria that act as a proxy for protected traits.

## 4. Risk classification

| Dimension | Rating | Rationale |
| --- | --- | --- |
| Candidate impact | High | Screening can affect access to employment opportunities. |
| Fairness/discrimination | High | Historical hiring patterns, proxy variables, language, disability-related CV gaps, and model errors can create disparate outcomes. |
| Privacy | High | CVs contain personal data and may contain sensitive information. |
| Explainability | High | Reviewers and candidates may need understandable, contestable reasons. |
| Security | High | ATS integration and candidate data create confidentiality and access risks. |
| Reliability | Medium–High | Resume formats, role changes, and model/vendor updates may degrade performance. |
| Reputational/legal | High | Employment AI attracts heightened regulatory, litigation, and public-trust risk. |

**Overall tier:** High. The system requires enhanced controls, documented approval, human oversight, monitoring, and periodic independent challenge.

## 5. Lifecycle controls

| Lifecycle point | Required control | Evidence |
| --- | --- | --- |
| Intake | Inventory record, intended-use statement, preliminary risk tier | This inventory; intake approval. |
| Design/configuration | Data minimization, prohibited-feature checks, role-criteria review | Configuration specification; job-description approval. |
| Pre-deployment | Impact assessment, privacy/security/legal review, testing, reviewer training | Signed go/no-go record and evidence pack. |
| Operation | Human review, audit logging, monitoring, override tracking | Monthly operating report. |
| Change | Material-change assessment before model, prompt, data, workflow, or vendor update | Change ticket and reapproval decision. |
| Incident | Triage, candidate remediation, root-cause analysis, corrective action tracking | Incident register. |
| Retirement | Disable access, archive required records, delete/return data, notify stakeholders | Retirement checklist. |

## Framework alignment

- **NIST AI RMF:** GOVERN 1 (policies and legal/regulatory awareness), GOVERN 2 (accountability), GOVERN 3 (workforce and culture), GOVERN 4 (organizational teams and impact documentation).
- **ISO/IEC 42001:** Directionally supports AI management-system scope, roles/responsibilities, AI system impact assessment, AI risk assessment, operational controls, and documented information.