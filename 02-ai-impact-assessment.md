# AI Impact Assessment — AI Recruitment Assistant

**Assessment ID:** AIA-HR-001
**System inventory ID:** AI-HR-001
**Assessment status:** Draft — approval evidence pending
**Decision requested:** Do not deploy beyond a controlled pilot until all launch gates are met.

## 1. Intended use and affected people

The AI Recruitment Assistant supports trained recruiters by organizing CV content and presenting role-relevant evidence. Applicants are affected because an output could influence who receives human attention. The system is not authorized to make or execute an employment decision. Each recruiter remains accountable for an independent, documented assessment against approved, job-related criteria.

## 2. Benefits and foreseeable harms

| Area | Potential benefit | Foreseeable harm |
| --- | --- | --- |
| Efficiency | Faster triage of high application volume | Qualified applicants may be overlooked because of a flawed or over-relied-on score. |
| Consistency | Structured comparison against common criteria | Historic or proxy bias can be scaled across many candidates. |
| Documentation | Reviewer sees cited evidence and audit trail | Opaque explanations can conceal mistakes or create false confidence. |
| Candidate experience | Faster response and clearer workflow | Privacy intrusion, inaccessible process, or inability to contest an outcome. |

## 3. Risk assessment and controls

| ID | Risk | Inherent | Required controls | Residual target | Owner |
| --- | --- | --- | --- | --- | --- |
| F-01 | Differential false-negative rates by protected group or proxy group | High | Job-related criteria only; pre-launch and ongoing outcome analysis; independent bias audit where required; no automatic rejection; pause threshold. | Medium | System owner + RAI |
| F-02 | Proxy discrimination from school, address, employment gaps, names, language, or formatting | High | Feature/proxy review; redaction where feasible; accommodation pathway; reviewer training; sampled QA. | Medium | Product owner + Counsel |
| P-01 | Excessive collection or use of CV personal data | High | Data minimization; field allowlist; masking; retention limits; privacy assessment; candidate notice. | Medium | Privacy Officer |
| P-02 | Unauthorized access, vendor disclosure, or breach | High | Encryption, RBAC, MFA, vendor due diligence, DPA, logging, incident process. | Medium | Security |
| R-01 | Inaccurate extraction/ranking due to nonstandard CVs, language, or model drift | High | Representative test suite; confidence flags; reviewer verification; monitoring; change controls. | Medium | Technical owner |
| T-01 | Insufficient explanation or contestability | High | Evidence-linked output; no unsupported trait inference; candidate inquiry/appeal route; retained decision rationale. | Medium | Talent Acquisition |
| O-01 | Automation bias by recruiters | High | Mandatory human review; override capability; training; QA; performance metrics that do not reward blind acceptance. | Medium | Talent Acquisition |
| A-01 | Exclusion of candidates needing accommodation | High | Accessible alternative process; recruiter escalation; no adverse inference from formatting/gaps; accessibility testing. | Medium | HR + Accessibility lead |

## 4. Fairness and performance evaluation plan

### Pre-deployment evidence

1. Define an approved, role-specific ground truth and test set representing relevant CV formats, career paths, languages, and accommodation-related variations.
2. Test extraction accuracy, recommendation agreement with qualified human reviewers, false positives, false negatives, and explanation quality.
3. Where legally permissible and methodologically sound, evaluate selection/recommendation outcomes for disparate impact or materially different error rates across relevant groups. Counsel must approve the collection and use of demographic data.
4. Have an independent reviewer challenge the dataset, criteria, metrics, and interpretation.
5. Document limitations, failure patterns, and conditions under which the system must not be used.

### Proposed monitoring thresholds

- **Immediate pause:** evidence of systematic incorrect rejection influence, a confirmed material disparate outcome, data breach, unauthorized sensitive-data use, or an unapproved material change.
- **Escalation:** recommendation acceptance/override rate changes by more than 15 percentage points month-over-month without documented business explanation; material degradation against the validated test suite; or a substantiated candidate complaint.
- **Routine review:** monthly sampling of decisions and quarterly fairness/performance review during the first year.

Thresholds are operating proposals. They must be validated with counsel, HR, data science, and the applicable regulatory context before adoption.

## 5. Privacy, transparency, and candidate rights

- Provide a clear candidate notice describing AI-assisted screening where required or appropriate.
- Identify the controller/processor roles, lawful basis, retention periods, data locations, subprocessors, and data-transfer mechanisms.
- Give candidates a usable channel to request accommodation, ask questions, and contest an outcome as required by applicable law and policy.
- Limit data access to authorized roles and retain only the information needed for recruitment, audit, and legal obligations.
- Do not repurpose candidate data for model training or unrelated analytics without documented authorization and an appropriate legal/privacy basis.

## 6. Approval gates

| Gate | Required approver | Go/no-go evidence |
| --- | --- | --- |
| Business need and use boundary | CHRO / System owner | Approved intended-use statement and prohibited-use list. |
| Fairness and reliability | Responsible AI + independent reviewer | Test report, limitations, monitoring plan, and issue disposition. |
| Privacy and legal | Privacy Officer + Employment Counsel | Privacy assessment, notices, jurisdictional analysis, retention/rights process. |
| Security and vendor | CISO delegate + Procurement | Security review, DPA/contract, access design, incident commitments. |
| Operational readiness | Talent Acquisition leader | Training completion, oversight plan, audit log, fallback/manual workflow. |

## 7. Assessment conclusion

**Current decision: No production approval.** A limited pilot may be considered only after completion of the approval gates, with no automated adverse decisions, enhanced monitoring, and a defined candidate remediation process.

## Framework alignment

- **NIST AI RMF:** GOVERN 1.1, GOVERN 4.2; MAP (context and impacted groups); MEASURE (testing/validation); MANAGE 1 (risk prioritization and treatment).
- **ISO/IEC 42001:** Directionally aligns to AI system impact assessment, AI risk assessment, risk treatment, performance evaluation, and continual improvement.