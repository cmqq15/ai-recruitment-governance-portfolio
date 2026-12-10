# AI Governance Policy — AI Recruitment Assistant

**Policy owner:** Head of Talent Acquisition
**Control owner:** Responsible AI / Enterprise Risk
**Applies to:** Employees, contractors, vendors, and systems involved in the AI Recruitment Assistant
**Effective status:** Draft for case-study purposes

## 1. Policy statement

Northstar Services will use the AI Recruitment Assistant only in a manner that is lawful, fair, secure, privacy-protective, accessible, transparent, and accountable. Because the system may materially affect employment opportunities, it is classified as high impact and is subject to enhanced governance.

## 2. Acceptable and prohibited use

### Permitted use

- Extracting and summarizing candidate-provided job-relevant information.
- Comparing documented qualifications to an approved job description.
- Presenting explainable recommendations to trained recruiters for independent review.
- Producing aggregated, privacy-reviewed monitoring information.

### Prohibited use

- Making a final, automatic, or solely AI-based employment decision.
- Automatically rejecting a candidate or suppressing a candidate from human review.
- Using protected characteristics, sensitive personal data, inferred traits, photos, emotion/personality analysis, or unlawful proxies.
- Using a score outside the vacancy or purpose for which it was generated.
- Entering candidate data into unapproved AI tools or using it to train a model without written authorization.
- Circumventing review, logging, access control, candidate accommodation, or escalation procedures.

## 3. Accountability and decision rights

| Decision | Accountable role | Required consultation |
| --- | --- | --- |
| Approve intended use and risk acceptance | CHRO | RAI, Privacy, Counsel, Security, TA leader |
| Approve privacy/legal use conditions | Privacy Officer / Employment Counsel | System owner, Security |
| Approve technical configuration or material change | Technical owner | System owner, RAI, Privacy/Security as applicable |
| Make candidate decision | Authorized recruiter/hiring process owner | Hiring manager; AI may inform only |
| Pause or disable the system | System owner or RAI/Security/Privacy in their authority | CHRO notified promptly |
| Close a material incident | Responsible AI + accountable control owner | Counsel, Privacy, Security, HR as applicable |

## 4. Required controls

1. **Inventory and documentation:** Maintain a current inventory, data-flow record, version/configuration record, intended-use statement, and decision logs.
2. **Risk assessment:** Complete and refresh an impact assessment before deployment, at material change, after a significant incident, and at least annually.
3. **Human oversight:** Follow the Human Oversight Plan. The recruiter must independently verify material output and may override it without technical friction.
4. **Data governance:** Apply data minimization, purpose limitation, retention controls, RBAC, encryption, audit logging, and approved vendor/data-transfer controls.
5. **Testing and monitoring:** Validate role-relevant performance; monitor reliability, fairness indicators where lawful, overrides, complaints, and drift.
6. **Change management:** Treat changes to model/provider, prompts, features, ranking logic, data source, job criteria, integration, or deployment geography as material until risk review determines otherwise.
7. **Transparency and contestability:** Use candidate communications and an escalation route approved by Privacy and Counsel. Preserve enough decision evidence to investigate and remedy issues.
8. **Vendor governance:** Contractually require documentation, security/privacy commitments, subprocessor transparency, change notification, audit/support rights, and incident notification.
9. **Training:** Users and administrators must complete training before access and annually thereafter.
10. **Incident management:** Report suspected errors, bias, misuse, privacy/security events, and near misses immediately using the incident process.

## 5. Approval process

No production use may begin until the impact assessment, security and privacy review, legal review, vendor due diligence, test results, training, oversight plan, and go/no-go record are complete. Approval is time-bound and must be renewed after material change or at the scheduled review.

## 6. Records and auditability

Maintain records of system versions, approved job criteria, reviewer actions and overrides, monitoring reports, incidents, change approvals, training, and risk decisions according to the approved retention schedule. Access to records must be role-based and monitored.

## 7. Enforcement

Violations may result in suspension of access, investigation, retraining, corrective action, disciplinary action where appropriate, vendor remediation, or system shutdown. Nothing in this policy limits escalation to legal, privacy, security, or HR channels.

## Framework alignment

- **NIST AI RMF:** GOVERN 1–4; MANAGE 1 and MANAGE 4.
- **ISO/IEC 42001:** Directionally supports policy, roles, risk treatment, competence/awareness, operational planning and control, documented information, internal review, corrective action, and continual improvement.