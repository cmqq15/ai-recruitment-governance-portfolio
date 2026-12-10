# AI Incident Register — AI Recruitment Assistant

## Incident handling standard

An AI incident includes an error, near miss, suspected bias, privacy/security issue, misuse, unexplained behavior, or control failure that causes or could cause harm. Anyone may report an incident. Retaliation for good-faith reporting is prohibited.

### Severity guide

| Severity | Definition | Initial target |
| --- | --- | --- |
| Critical | Confirmed widespread material harm, significant breach, or unlawful autonomous decision | Contain immediately; executive escalation. |
| High | Credible risk of material candidate harm, systemic bias, or control failure | Same-day containment and investigation. |
| Medium | Limited or reversible impact; no evidence of systemic harm | Triage within 2 business days. |
| Low | Near miss or minor issue with no candidate impact | Log and address in normal improvement cycle. |

## Register

| Field | Record |
| --- | --- |
| Incident ID | INC-AI-HR-001 |
| Title | Qualified candidates disproportionately deprioritized for an analyst role |
| Status | Simulated — closed after corrective actions are verified |
| Date detected | 2026-11-06 |
| Reported by | Recruiting Quality Analyst |
| Severity | High |
| System/version | AI Recruitment Assistant / Configuration 1.3 (simulated) |
| Affected workflow | Initial screening for Data Analyst requisition DA-104 |
| Candidate impact | 38 candidates were placed below the recruiter review threshold; 14 were later found by manual review to meet essential criteria. Potential differential impact was identified for applicants with nontraditional career histories. |

## Incident narrative

A QA reviewer observed that several manually identified qualified applicants had low AI relevance indicators. Investigation found that the role configuration over-weighted uninterrupted tenure and a narrow list of employer-title patterns. Those criteria acted as poor proxies for job readiness and disadvantaged candidates returning from career breaks, transitioning from adjacent roles, or using nonstandard CV formats.

No automated rejection occurred under the stated workflow. However, the output influenced queue order and created a risk that qualified candidates would receive delayed or insufficient human review.

## Containment and notification

| Action | Owner | Date | Status |
| --- | --- | --- | --- |
| Pause AI ranking for DA-104 and route all active applicants to manual review | System owner | 2026-11-06 | Complete |
| Preserve configuration, audit logs, sample outputs, and reviewer records | Technical owner | 2026-11-06 | Complete |
| Identify and re-review potentially impacted candidate population | Talent Acquisition | 2026-11-07 | Complete |
| Notify Privacy, Employment Counsel, Responsible AI, HR leadership, and vendor | System owner | 2026-11-06 | Complete |
| Determine candidate communication/remediation approach | Counsel + HR | 2026-11-10 | Complete (simulated) |

## Root-cause analysis

| Category | Finding | Contributing control gap |
| --- | --- | --- |
| Criteria design | Tenure continuity and title matching were not sufficiently validated as job-related. | Inadequate proxy-feature review. |
| Testing | Test set underrepresented career transitions, nontraditional resumes, and gaps. | Insufficient representative-data coverage. |
| Human factors | Recruiters relied too heavily on queue order during high volume. | Automation-bias training and workload controls were inadequate. |
| Monitoring | Override and manual-review data were available but not segmented early enough. | Monitoring trigger/report design was incomplete. |

## Corrective and preventive actions

| Action ID | Action | Owner | Due date | Verification |
| --- | --- | --- | --- | --- |
| CAPA-01 | Remove tenure-continuity weighting and restrict role criteria to validated job requirements. | Product + TA | 2026-11-14 | Counsel/RAI sign-off and configuration review. |
| CAPA-02 | Expand validation set for career transitions, gaps, varied CV formats, and adjacent-role experience. | Technical owner | 2026-11-21 | Independent review of test coverage/results. |
| CAPA-03 | Require a human review queue that does not hide low-score candidates from review. | System owner | 2026-11-14 | Workflow walkthrough and audit-log test. |
| CAPA-04 | Add weekly override/outcome segmentation during pilot and a pause trigger for anomalous patterns. | RAI | 2026-11-14 | Monitoring dashboard/report validated. |
| CAPA-05 | Retrain recruiters on automation bias, overrides, and career-gap/accommodation sensitivity. | TA Operations | 2026-11-18 | Training completion and QA sample. |
| CAPA-06 | Re-contact or fairly reconsider impacted candidates where appropriate and lawful. | HR + Counsel | 2026-11-21 | Remediation record reviewed by Counsel. |

## Closure criteria and lessons learned

The incident may close only when impacted candidates are reviewed/remediated as appropriate, controls are implemented and independently verified, the revised workflow passes targeted testing, users are trained, and governance approves resumption. Lessons learned: ranking order can itself cause harm; proxy criteria require job-related validation; and human oversight must be operationally meaningful, not merely available.

## Framework alignment

- **NIST AI RMF:** MANAGE 1 (prioritize/respond to risks), MANAGE 4.2 (post-deployment monitoring and improvement), MANAGE 4.3 (communicate, track, respond to, and recover from incidents/errors).
- **ISO/IEC 42001:** Directionally supports nonconformity/corrective action, monitoring and measurement, internal audit, management review, and continual improvement.