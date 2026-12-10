# Human Oversight Plan — AI Recruitment Assistant

**System:** AI-HR-001
**Objective:** Ensure human accountability, meaningful intervention, and prompt remediation for an AI-assisted hiring workflow.

## 1. Oversight principle

The system provides decision support, not an employment decision. A human reviewer must be able to understand the output, inspect cited evidence, disagree with it, override it, and escalate concerns. No output may automatically reject or otherwise determine a candidate’s employment opportunity.

## 2. Roles and responsibilities

| Role | Required action |
| --- | --- |
| Recruiter reviewer | Review job criteria and AI-cited CV evidence; independently assess candidate; record decision and override reason; escalate anomalies. |
| Recruiting manager | Calibrate criteria, review QA results, resolve operational disputes, and ensure reviewers have capacity. |
| System owner | Own monitoring, user training, approval renewal, and pause decisions. |
| Responsible AI / Risk | Review metrics/incidents, challenge control effectiveness, and convene governance escalation. |
| Privacy / Counsel / Security | Handle domain-specific escalations, candidate rights, legal holds, breaches, and regulator-facing actions. |
| Vendor support | Investigate technical defect under contract; may not determine employment outcomes. |

## 3. Mandatory intervention points

| Workflow stage | Human control | Evidence |
| --- | --- | --- |
| Requisition setup | Hiring manager/recruiter approves job-related criteria and removes prohibited proxies. | Versioned requisition criteria. |
| AI output generation | System checks configuration, logs version, and flags low confidence. | Output and audit log. |
| Recommendation review | Recruiter verifies cited CV information and considers full application context. | Reviewer decision record. |
| Potential adverse outcome | A recruiter makes an independent decision; no automated rejection is permitted. | Documented rationale, including why qualified evidence was not sufficient if applicable. |
| Candidate concern/accommodation | Recruiter routes to designated HR/Privacy process; case is not scored as negative. | Case reference and resolution record. |
| Quality assurance | Second-line reviewer samples decisions and overrides. | Monthly QA report. |

## 4. Override procedure

1. The reviewer selects **override** in the workflow—without needing vendor or manager approval.
2. The reviewer records a concise reason: incorrect extraction, irrelevant criterion, insufficient evidence, accommodation/accessibility concern, suspected bias, changed role requirement, or other.
3. The candidate remains eligible for the normal human-led workflow unless a separate lawful, documented reason applies.
4. The system logs the output, reviewer action, model/configuration version, job requisition version, and timestamp.
5. Overrides caused by suspected systemic issues are escalated the same business day.

## 5. Escalation and stop-use criteria

| Trigger | Immediate action | Escalate to | Target timing |
| --- | --- | --- | --- |
| Suspected biased pattern or incorrect adverse influence | Stop using affected workflow; preserve evidence; review impacted candidates. | System owner + RAI + Counsel | Same business day |
| Privacy/security concern | Restrict access as needed; activate security/privacy incident process. | Security + Privacy | Immediately |
| Model output cannot be explained or verified | Do not rely on it; use manual review. | Technical owner + RAI | Same business day |
| Candidate complaint or accommodation request | Provide accessible human route; preserve decision record. | HR + Privacy/Counsel where needed | Promptly per policy/law |
| Material vendor/model/configuration change | Hold deployment until change assessment. | System owner + RAI + Security/Privacy | Before change |

## 6. Training and quality assurance

Before access, reviewers complete training on job-related criteria, automation bias, prohibited factors, CV accessibility and accommodation, explanation limits, overrides, candidate communications, and incident reporting. Training is refreshed annually and following material change.

QA reviews a risk-based sample monthly, including low-confidence outputs, overrides, adverse outcomes, different roles, and candidate complaints. Findings result in coaching, control changes, retraining, or pause/escalation.

## 7. Fallback process

If the tool is unavailable, unreliable, under investigation, or paused, recruiters revert to the documented manual screening workflow. No candidate may receive a less favorable outcome because the AI workflow is unavailable or has been disabled.

## Framework alignment

- **NIST AI RMF:** GOVERN 2 (accountability), GOVERN 3 (training/culture), MANAGE 1 (risk response), MANAGE 4.3 (incident response and recovery).
- **ISO/IEC 42001:** Directionally supports competence, operational control, human oversight, performance evaluation, incident/corrective action, and continual improvement.