export interface KVRow {
  label: string
  value: string
}

export interface TableData {
  headers: string[]
  rows: string[][]
}

export interface DocSection {
  heading: string
  /** Optional intro paragraph */
  intro?: string
  /** Key-value pairs rendered as a definition card grid */
  fields?: KVRow[]
  /** Free paragraphs */
  paragraphs?: string[]
  /** Bullet lists */
  bullets?: string[]
  /** Numbered lists */
  numbered?: string[]
  tables?: TableData[]
  /** Optional callout banner */
  callout?: { tone: 'info' | 'warning' | 'success' | 'danger'; text: string }
}

export interface Doc {
  id: string
  number: string
  title: string
  subtitle: string
  purpose: string
  meta?: KVRow[]
  sections: DocSection[]
  framework?: string[]
}

export const overview: Doc = {
  id: 'overview',
  number: '00',
  title: 'Overview',
  subtitle: 'The scenario and how to review this portfolio',
  purpose: 'Start here: what is being governed, and why.',
  sections: [
    {
      heading: 'The scenario',
      paragraphs: [
        'Northstar Services (a fictional organization) uses an AI Recruitment Assistant to extract job-relevant information from CVs and produce a ranked shortlist for open roles. The tool may support recruiters; it must not make an autonomous hiring, rejection, compensation, or employment decision.',
        'This portfolio applies governance controls to a high-impact employment use case. It assumes Northstar may recruit candidates in the United States and European Union, including New York City. Jurisdiction, deployment facts, vendor terms, and technical evidence must be confirmed before production use.',
      ],
      callout: {
        tone: 'warning',
        text: 'This is a portfolio case study, not legal advice and not a production approval package.',
      },
    },
    {
      heading: 'Governance position',
      bullets: [
        'Risk tier: High impact / high inherent risk, because the system materially influences employment opportunities.',
        'Decision boundary: AI output is decision support only. A trained recruiter independently reviews each adverse or materially consequential recommendation.',
        'Default control: No automatic rejection; AI scores cannot be the sole basis for an employment decision.',
        'Go-live gate: Written approval by the accountable business owner, Privacy, Legal/Employment Counsel, Security, Responsible AI/Governance, and HR leadership after the evidence listed in the impact assessment is complete.',
        'Continuous controls: Drift and fairness monitoring, candidate-facing notice where required, audit logging, incident management, periodic reapproval, and vendor oversight.',
      ],
    },
    {
      heading: 'How to review this portfolio',
      numbered: [
        'Read Assumptions & Boundaries first; they define the fictional case-study boundary.',
        'Use the System Inventory to understand what is being governed.',
        'Review the Impact Assessment before the Policy and the Human Oversight Plan.',
        'Trace each control to NIST AI RMF and ISO/IEC 42001 using the Framework Map.',
        'Treat the Incident Register as evidence that governance includes recovery and learning, not only pre-deployment approval.',
      ],
    },
    {
      heading: 'Reference materials used',
      bullets: [
        'NIST AI RMF Playbook: Govern and Manage functions',
        'NIST AI RMF 1.0',
        'Microsoft Responsible AI Impact Assessment Template',
        'Microsoft Cloud Adoption Framework: Govern AI',
        'Microsoft Responsible AI tools and practices',
        'ISO/IEC 42001:2023 (mapping is directional; the standard itself should be consulted for conformance work)',
      ],
    },
    {
      heading: 'Portfolio limitations',
      paragraphs: [
        'This portfolio contains governance templates and a simulated incident, not empirical validation. Before use in a real organization, complete role-specific data mapping, vendor due diligence, legal review, accessibility review, security testing, a documented bias audit where applicable, and testing with representative data.',
      ],
    },
  ],
}

export const inventory: Doc = {
  id: 'inventory',
  number: '01',
  title: 'AI System Inventory',
  subtitle: 'AI Recruitment Assistant · AI-HR-001',
  purpose: 'System record, ownership, data flows, risk classification, and lifecycle controls.',
  meta: [
    { label: 'Inventory ID', value: 'AI-HR-001' },
    { label: 'Status', value: 'Proposed / pre-production case study' },
    { label: 'Inherent risk', value: 'High' },
    { label: 'Last review', value: '2026-12-10' },
    { label: 'Next review', value: 'Before pilot, quarterly during pilot, at least annually after approval' },
  ],
  sections: [
    {
      heading: 'System profile',
      fields: [
        { label: 'System name', value: 'AI Recruitment Assistant' },
        { label: 'Business purpose', value: 'Help recruiters organize CV information and identify applicants whose documented qualifications appear relevant to an approved job description.' },
        { label: 'Users', value: 'Recruiters, recruiting operations, HR leadership; limited technical administrators.' },
        { label: 'Impacted people', value: 'Applicants and candidates; indirectly, hiring managers and recruiting staff.' },
        { label: 'Output', value: 'Candidate-to-role relevance indicator, explanation citing CV evidence, confidence/uncertainty flag, and review queue.' },
        { label: 'Prohibited output use', value: 'Autonomous rejection, ranking as sole decision criterion, inference of protected traits, personality/emotion scoring, or use outside the approved vacancy.' },
        { label: 'Deployment stage', value: 'Design / governance review; not approved for production.' },
        { label: 'Delivery model', value: 'Assumed vendor-hosted application or API; deployment architecture must be confirmed.' },
      ],
    },
    {
      heading: 'Ownership and accountability',
      tables: [
        {
          headers: ['Role', 'Accountable responsibilities'],
          rows: [
            ['Executive sponsor (CHRO)', 'Accountable for business use, resources, and risk acceptance.'],
            ['System owner (Head of Talent Acquisition)', 'Owns intended use, operating procedure, reviewer training, KPI selection, and stop/use decisions.'],
            ['Product/technical owner', 'Owns configuration, access control, change management, logging, and technical monitoring.'],
            ['Responsible AI / Risk', 'Challenges assessment, maintains inventory, facilitates governance review, and tracks controls.'],
            ['Privacy Officer', 'Approves privacy design, data minimization, notices, retention, and data-subject process.'],
            ['Employment Counsel', 'Determines applicable employment and automated-decision rules; approves use restrictions and communications.'],
            ['Information Security', 'Assesses vendor/system security and access controls.'],
            ['Recruiter reviewer', 'Independently reviews recommendations; records override/rationale; escalates concerns.'],
            ['Vendor', 'Provides technical documentation, change notices, security evidence, support, and contractual commitments.'],
          ],
        },
      ],
    },
    {
      heading: 'Data inventory and flow',
      tables: [
        {
          headers: ['Data source', 'Examples', 'Purpose', 'Control'],
          rows: [
            ['Applicant tracking system (ATS)', 'Application, CV, application status, requisition ID', 'Input and workflow routing', 'Least-privilege integration; encryption; audit log.'],
            ['Candidate-provided CV', 'Employment history, skills, education, certifications', 'Extract job-relevant evidence', 'Minimize fields; redact or mask direct identifiers where feasible.'],
            ['Approved job description', 'Essential skills, experience, location/eligibility constraints', 'Define evaluation criteria', 'Role owner approval; version control; no proxy criteria.'],
            ['Recruiter review notes', 'Decision rationale, override, issue report', 'Accountability and monitoring', 'Separate access; retention schedule; avoid unnecessary sensitive detail.'],
            ['Audit/test dataset (if lawfully available)', 'Segregated demographic or outcome data', 'Fairness testing', 'Privacy/legal approval; restricted access; aggregation where possible.'],
          ],
        },
      ],
      callout: {
        tone: 'danger',
        text: 'Prohibited or restricted inputs: photos, names where de-identification is feasible, age/date of birth, race/ethnicity, religion, sex/gender identity, disability/medical data, nationality except a verified legal work-authorization requirement, marital/family status, union membership, inferred traits, and free-text criteria that act as a proxy for protected traits.',
      },
    },
    {
      heading: 'Risk classification',
      tables: [
        {
          headers: ['Dimension', 'Rating', 'Rationale'],
          rows: [
            ['Candidate impact', 'High', 'Screening can affect access to employment opportunities.'],
            ['Fairness/discrimination', 'High', 'Historical hiring patterns, proxy variables, language, disability-related CV gaps, and model errors can create disparate outcomes.'],
            ['Privacy', 'High', 'CVs contain personal data and may contain sensitive information.'],
            ['Explainability', 'High', 'Reviewers and candidates may need understandable, contestable reasons.'],
            ['Security', 'High', 'ATS integration and candidate data create confidentiality and access risks.'],
            ['Reliability', 'Medium–High', 'Resume formats, role changes, and model/vendor updates may degrade performance.'],
            ['Reputational/legal', 'High', 'Employment AI attracts heightened regulatory, litigation, and public-trust risk.'],
          ],
        },
      ],
      callout: {
        tone: 'warning',
        text: 'Overall tier: High. The system requires enhanced controls, documented approval, human oversight, monitoring, and periodic independent challenge.',
      },
    },
    {
      heading: 'Lifecycle controls',
      tables: [
        {
          headers: ['Lifecycle point', 'Required control', 'Evidence'],
          rows: [
            ['Intake', 'Inventory record, intended-use statement, preliminary risk tier', 'This inventory; intake approval.'],
            ['Design/configuration', 'Data minimization, prohibited-feature checks, role-criteria review', 'Configuration specification; job-description approval.'],
            ['Pre-deployment', 'Impact assessment, privacy/security/legal review, testing, reviewer training', 'Signed go/no-go record and evidence pack.'],
            ['Operation', 'Human review, audit logging, monitoring, override tracking', 'Monthly operating report.'],
            ['Change', 'Material-change assessment before model, prompt, data, workflow, or vendor update', 'Change ticket and reapproval decision.'],
            ['Incident', 'Triage, candidate remediation, root-cause analysis, corrective action tracking', 'Incident register.'],
            ['Retirement', 'Disable access, archive required records, delete/return data, notify stakeholders', 'Retirement checklist.'],
          ],
        },
      ],
    },
  ],
  framework: [
    'NIST AI RMF: GOVERN 1 (policies and legal/regulatory awareness), GOVERN 2 (accountability), GOVERN 3 (workforce and culture), GOVERN 4 (organizational teams and impact documentation).',
    'ISO/IEC 42001: Directionally supports AI management-system scope, roles/responsibilities, AI system impact assessment, AI risk assessment, operational controls, and documented information.',
  ],
}

export const impact: Doc = {
  id: 'impact',
  number: '02',
  title: 'AI Impact Assessment',
  subtitle: 'AIA-HR-001 · Draft, approval evidence pending',
  purpose: 'Fairness, privacy, candidate impact, testing, and mitigations.',
  meta: [
    { label: 'Assessment ID', value: 'AIA-HR-001' },
    { label: 'System inventory ID', value: 'AI-HR-001' },
    { label: 'Assessment status', value: 'Draft — approval evidence pending' },
    { label: 'Decision requested', value: 'Do not deploy beyond a controlled pilot until all launch gates are met.' },
  ],
  sections: [
    {
      heading: 'Intended use and affected people',
      paragraphs: [
        'The AI Recruitment Assistant supports trained recruiters by organizing CV content and presenting role-relevant evidence. Applicants are affected because an output could influence who receives human attention. The system is not authorized to make or execute an employment decision. Each recruiter remains accountable for an independent, documented assessment against approved, job-related criteria.',
      ],
    },
    {
      heading: 'Benefits and foreseeable harms',
      tables: [
        {
          headers: ['Area', 'Potential benefit', 'Foreseeable harm'],
          rows: [
            ['Efficiency', 'Faster triage of high application volume', 'Qualified applicants may be overlooked because of a flawed or over-relied-on score.'],
            ['Consistency', 'Structured comparison against common criteria', 'Historic or proxy bias can be scaled across many candidates.'],
            ['Documentation', 'Reviewer sees cited evidence and audit trail', 'Opaque explanations can conceal mistakes or create false confidence.'],
            ['Candidate experience', 'Faster response and clearer workflow', 'Privacy intrusion, inaccessible process, or inability to contest an outcome.'],
          ],
        },
      ],
    },
    {
      heading: 'Risk assessment and controls',
      tables: [
        {
          headers: ['ID', 'Risk', 'Inherent', 'Required controls', 'Residual target', 'Owner'],
          rows: [
            ['F-01', 'Differential false-negative rates by protected group or proxy group', 'High', 'Job-related criteria only; pre-launch and ongoing outcome analysis; independent bias audit where required; no automatic rejection; pause threshold.', 'Medium', 'System owner + RAI'],
            ['F-02', 'Proxy discrimination from school, address, employment gaps, names, language, or formatting', 'High', 'Feature/proxy review; redaction where feasible; accommodation pathway; reviewer training; sampled QA.', 'Medium', 'Product owner + Counsel'],
            ['P-01', 'Excessive collection or use of CV personal data', 'High', 'Data minimization; field allowlist; masking; retention limits; privacy assessment; candidate notice.', 'Medium', 'Privacy Officer'],
            ['P-02', 'Unauthorized access, vendor disclosure, or breach', 'High', 'Encryption, RBAC, MFA, vendor due diligence, DPA, logging, incident process.', 'Medium', 'Security'],
            ['R-01', 'Inaccurate extraction/ranking due to nonstandard CVs, language, or model drift', 'High', 'Representative test suite; confidence flags; reviewer verification; monitoring; change controls.', 'Medium', 'Technical owner'],
            ['T-01', 'Insufficient explanation or contestability', 'High', 'Evidence-linked output; no unsupported trait inference; candidate inquiry/appeal route; retained decision rationale.', 'Medium', 'Talent Acquisition'],
            ['O-01', 'Automation bias by recruiters', 'High', 'Mandatory human review; override capability; training; QA; performance metrics that do not reward blind acceptance.', 'Medium', 'Talent Acquisition'],
            ['A-01', 'Exclusion of candidates needing accommodation', 'High', 'Accessible alternative process; recruiter escalation; no adverse inference from formatting/gaps; accessibility testing.', 'Medium', 'HR + Accessibility lead'],
          ],
        },
      ],
    },
    {
      heading: 'Fairness and performance evaluation plan',
      intro: 'Pre-deployment evidence',
      numbered: [
        'Define an approved, role-specific ground truth and test set representing relevant CV formats, career paths, languages, and accommodation-related variations.',
        'Test extraction accuracy, recommendation agreement with qualified human reviewers, false positives, false negatives, and explanation quality.',
        'Where legally permissible and methodologically sound, evaluate selection/recommendation outcomes for disparate impact or materially different error rates across relevant groups. Counsel must approve the collection and use of demographic data.',
        'Have an independent reviewer challenge the dataset, criteria, metrics, and interpretation.',
        'Document limitations, failure patterns, and conditions under which the system must not be used.',
      ],
    },
    {
      heading: 'Proposed monitoring thresholds',
      bullets: [
        'Immediate pause: evidence of systematic incorrect rejection influence, a confirmed material disparate outcome, data breach, unauthorized sensitive-data use, or an unapproved material change.',
        'Escalation: recommendation acceptance/override rate changes by more than 15 percentage points month-over-month without documented business explanation; material degradation against the validated test suite; or a substantiated candidate complaint.',
        'Routine review: monthly sampling of decisions and quarterly fairness/performance review during the first year.',
      ],
      callout: {
        tone: 'info',
        text: 'Thresholds are operating proposals. They must be validated with counsel, HR, data science, and the applicable regulatory context before adoption.',
      },
    },
    {
      heading: 'Privacy, transparency, and candidate rights',
      bullets: [
        'Provide a clear candidate notice describing AI-assisted screening where required or appropriate.',
        'Identify the controller/processor roles, lawful basis, retention periods, data locations, subprocessors, and data-transfer mechanisms.',
        'Give candidates a usable channel to request accommodation, ask questions, and contest an outcome as required by applicable law and policy.',
        'Limit data access to authorized roles and retain only the information needed for recruitment, audit, and legal obligations.',
        'Do not repurpose candidate data for model training or unrelated analytics without documented authorization and an appropriate legal/privacy basis.',
      ],
    },
    {
      heading: 'Approval gates',
      tables: [
        {
          headers: ['Gate', 'Required approver', 'Go/no-go evidence'],
          rows: [
            ['Business need and use boundary', 'CHRO / System owner', 'Approved intended-use statement and prohibited-use list.'],
            ['Fairness and reliability', 'Responsible AI + independent reviewer', 'Test report, limitations, monitoring plan, and issue disposition.'],
            ['Privacy and legal', 'Privacy Officer + Employment Counsel', 'Privacy assessment, notices, jurisdictional analysis, retention/rights process.'],
            ['Security and vendor', 'CISO delegate + Procurement', 'Security review, DPA/contract, access design, incident commitments.'],
            ['Operational readiness', 'Talent Acquisition leader', 'Training completion, oversight plan, audit log, fallback/manual workflow.'],
          ],
        },
      ],
    },
    {
      heading: 'Assessment conclusion',
      callout: {
        tone: 'danger',
        text: 'Current decision: No production approval. A limited pilot may be considered only after completion of the approval gates, with no automated adverse decisions, enhanced monitoring, and a defined candidate remediation process.',
      },
    },
  ],
  framework: [
    'NIST AI RMF: GOVERN 1.1, GOVERN 4.2; MAP (context and impacted groups); MEASURE (testing/validation); MANAGE 1 (risk prioritization and treatment).',
    'ISO/IEC 42001: Directionally aligns to AI system impact assessment, AI risk assessment, risk treatment, performance evaluation, and continual improvement.',
  ],
}

export const policy: Doc = {
  id: 'policy',
  number: '03',
  title: 'AI Governance Policy',
  subtitle: 'Acceptable use, accountability, approval, and monitoring',
  purpose: 'Policy for acceptable use, accountability, approval, documentation, and monitoring.',
  meta: [
    { label: 'Policy owner', value: 'Head of Talent Acquisition' },
    { label: 'Control owner', value: 'Responsible AI / Enterprise Risk' },
    { label: 'Applies to', value: 'Employees, contractors, vendors, and systems involved in the AI Recruitment Assistant' },
    { label: 'Effective status', value: 'Draft for case-study purposes' },
  ],
  sections: [
    {
      heading: 'Policy statement',
      paragraphs: [
        'Northstar Services will use the AI Recruitment Assistant only in a manner that is lawful, fair, secure, privacy-protective, accessible, transparent, and accountable. Because the system may materially affect employment opportunities, it is classified as high impact and is subject to enhanced governance.',
      ],
    },
    {
      heading: 'Permitted use',
      bullets: [
        'Extracting and summarizing candidate-provided job-relevant information.',
        'Comparing documented qualifications to an approved job description.',
        'Presenting explainable recommendations to trained recruiters for independent review.',
        'Producing aggregated, privacy-reviewed monitoring information.',
      ],
    },
    {
      heading: 'Prohibited use',
      bullets: [
        'Making a final, automatic, or solely AI-based employment decision.',
        'Automatically rejecting a candidate or suppressing a candidate from human review.',
        'Using protected characteristics, sensitive personal data, inferred traits, photos, emotion/personality analysis, or unlawful proxies.',
        'Using a score outside the vacancy or purpose for which it was generated.',
        'Entering candidate data into unapproved AI tools or using it to train a model without written authorization.',
        'Circumventing review, logging, access control, candidate accommodation, or escalation procedures.',
      ],
    },
    {
      heading: 'Accountability and decision rights',
      tables: [
        {
          headers: ['Decision', 'Accountable role', 'Required consultation'],
          rows: [
            ['Approve intended use and risk acceptance', 'CHRO', 'RAI, Privacy, Counsel, Security, TA leader'],
            ['Approve privacy/legal use conditions', 'Privacy Officer / Employment Counsel', 'System owner, Security'],
            ['Approve technical configuration or material change', 'Technical owner', 'System owner, RAI, Privacy/Security as applicable'],
            ['Make candidate decision', 'Authorized recruiter/hiring process owner', 'Hiring manager; AI may inform only'],
            ['Pause or disable the system', 'System owner or RAI/Security/Privacy in their authority', 'CHRO notified promptly'],
            ['Close a material incident', 'Responsible AI + accountable control owner', 'Counsel, Privacy, Security, HR as applicable'],
          ],
        },
      ],
    },
    {
      heading: 'Required controls',
      numbered: [
        'Inventory and documentation: maintain a current inventory, data-flow record, version/configuration record, intended-use statement, and decision logs.',
        'Risk assessment: complete and refresh an impact assessment before deployment, at material change, after a significant incident, and at least annually.',
        'Human oversight: follow the Human Oversight Plan. The recruiter must independently verify material output and may override it without technical friction.',
        'Data governance: apply data minimization, purpose limitation, retention controls, RBAC, encryption, audit logging, and approved vendor/data-transfer controls.',
        'Testing and monitoring: validate role-relevant performance; monitor reliability, fairness indicators where lawful, overrides, complaints, and drift.',
        'Change management: treat changes to model/provider, prompts, features, ranking logic, data source, job criteria, integration, or deployment geography as material until risk review determines otherwise.',
        'Transparency and contestability: use candidate communications and an escalation route approved by Privacy and Counsel. Preserve enough decision evidence to investigate and remedy issues.',
        'Vendor governance: contractually require documentation, security/privacy commitments, subprocessor transparency, change notification, audit/support rights, and incident notification.',
        'Training: users and administrators must complete training before access and annually thereafter.',
        'Incident management: report suspected errors, bias, misuse, privacy/security events, and near misses immediately using the incident process.',
      ],
    },
    {
      heading: 'Approval process',
      paragraphs: [
        'No production use may begin until the impact assessment, security and privacy review, legal review, vendor due diligence, test results, training, oversight plan, and go/no-go record are complete. Approval is time-bound and must be renewed after material change or at the scheduled review.',
      ],
    },
    {
      heading: 'Records and auditability',
      paragraphs: [
        'Maintain records of system versions, approved job criteria, reviewer actions and overrides, monitoring reports, incidents, change approvals, training, and risk decisions according to the approved retention schedule. Access to records must be role-based and monitored.',
      ],
    },
    {
      heading: 'Enforcement',
      paragraphs: [
        'Violations may result in suspension of access, investigation, retraining, corrective action, disciplinary action where appropriate, vendor remediation, or system shutdown. Nothing in this policy limits escalation to legal, privacy, security, or HR channels.',
      ],
    },
  ],
  framework: [
    'NIST AI RMF: GOVERN 1–4; MANAGE 1 and MANAGE 4.',
    'ISO/IEC 42001: Directionally supports policy, roles, risk treatment, competence/awareness, operational planning and control, documented information, internal review, corrective action, and continual improvement.',
  ],
}

export const oversight: Doc = {
  id: 'oversight',
  number: '04',
  title: 'Human Oversight Plan',
  subtitle: 'Review roles, intervention points, override, escalation, training',
  purpose: 'Human review roles, intervention points, override process, escalation, and training.',
  meta: [
    { label: 'System', value: 'AI-HR-001' },
    { label: 'Objective', value: 'Ensure human accountability, meaningful intervention, and prompt remediation for an AI-assisted hiring workflow.' },
  ],
  sections: [
    {
      heading: 'Oversight principle',
      paragraphs: [
        'The system provides decision support, not an employment decision. A human reviewer must be able to understand the output, inspect cited evidence, disagree with it, override it, and escalate concerns. No output may automatically reject or otherwise determine a candidate’s employment opportunity.',
      ],
    },
    {
      heading: 'Roles and responsibilities',
      tables: [
        {
          headers: ['Role', 'Required action'],
          rows: [
            ['Recruiter reviewer', 'Review job criteria and AI-cited CV evidence; independently assess candidate; record decision and override reason; escalate anomalies.'],
            ['Recruiting manager', 'Calibrate criteria, review QA results, resolve operational disputes, and ensure reviewers have capacity.'],
            ['System owner', 'Own monitoring, user training, approval renewal, and pause decisions.'],
            ['Responsible AI / Risk', 'Review metrics/incidents, challenge control effectiveness, and convene governance escalation.'],
            ['Privacy / Counsel / Security', 'Handle domain-specific escalations, candidate rights, legal holds, breaches, and regulator-facing actions.'],
            ['Vendor support', 'Investigate technical defect under contract; may not determine employment outcomes.'],
          ],
        },
      ],
    },
    {
      heading: 'Mandatory intervention points',
      tables: [
        {
          headers: ['Workflow stage', 'Human control', 'Evidence'],
          rows: [
            ['Requisition setup', 'Hiring manager/recruiter approves job-related criteria and removes prohibited proxies.', 'Versioned requisition criteria.'],
            ['AI output generation', 'System checks configuration, logs version, and flags low confidence.', 'Output and audit log.'],
            ['Recommendation review', 'Recruiter verifies cited CV information and considers full application context.', 'Reviewer decision record.'],
            ['Potential adverse outcome', 'A recruiter makes an independent decision; no automated rejection is permitted.', 'Documented rationale, including why qualified evidence was not sufficient if applicable.'],
            ['Candidate concern/accommodation', 'Recruiter routes to designated HR/Privacy process; case is not scored as negative.', 'Case reference and resolution record.'],
            ['Quality assurance', 'Second-line reviewer samples decisions and overrides.', 'Monthly QA report.'],
          ],
        },
      ],
    },
    {
      heading: 'Override procedure',
      numbered: [
        'The reviewer selects override in the workflow — without needing vendor or manager approval.',
        'The reviewer records a concise reason: incorrect extraction, irrelevant criterion, insufficient evidence, accommodation/accessibility concern, suspected bias, changed role requirement, or other.',
        'The candidate remains eligible for the normal human-led workflow unless a separate lawful, documented reason applies.',
        'The system logs the output, reviewer action, model/configuration version, job requisition version, and timestamp.',
        'Overrides caused by suspected systemic issues are escalated the same business day.',
      ],
    },
    {
      heading: 'Escalation and stop-use criteria',
      tables: [
        {
          headers: ['Trigger', 'Immediate action', 'Escalate to', 'Target timing'],
          rows: [
            ['Suspected biased pattern or incorrect adverse influence', 'Stop using affected workflow; preserve evidence; review impacted candidates.', 'System owner + RAI + Counsel', 'Same business day'],
            ['Privacy/security concern', 'Restrict access as needed; activate security/privacy incident process.', 'Security + Privacy', 'Immediately'],
            ['Model output cannot be explained or verified', 'Do not rely on it; use manual review.', 'Technical owner + RAI', 'Same business day'],
            ['Candidate complaint or accommodation request', 'Provide accessible human route; preserve decision record.', 'HR + Privacy/Counsel where needed', 'Promptly per policy/law'],
            ['Material vendor/model/configuration change', 'Hold deployment until change assessment.', 'System owner + RAI + Security/Privacy', 'Before change'],
          ],
        },
      ],
    },
    {
      heading: 'Training and quality assurance',
      paragraphs: [
        'Before access, reviewers complete training on job-related criteria, automation bias, prohibited factors, CV accessibility and accommodation, explanation limits, overrides, candidate communications, and incident reporting. Training is refreshed annually and following material change.',
        'QA reviews a risk-based sample monthly, including low-confidence outputs, overrides, adverse outcomes, different roles, and candidate complaints. Findings result in coaching, control changes, retraining, or pause/escalation.',
      ],
    },
    {
      heading: 'Fallback process',
      paragraphs: [
        'If the tool is unavailable, unreliable, under investigation, or paused, recruiters revert to the documented manual screening workflow. No candidate may receive a less favorable outcome because the AI workflow is unavailable or has been disabled.',
      ],
    },
  ],
  framework: [
    'NIST AI RMF: GOVERN 2 (accountability), GOVERN 3 (training/culture), MANAGE 1 (risk response), MANAGE 4.3 (incident response and recovery).',
    'ISO/IEC 42001: Directionally supports competence, operational control, human oversight, performance evaluation, incident/corrective action, and continual improvement.',
  ],
}

export const incidents: Doc = {
  id: 'incidents',
  number: '05',
  title: 'AI Incident Register',
  subtitle: 'INC-AI-HR-001 · Simulated unfair-rejection incident',
  purpose: 'Incident process and a simulated unfair-rejection incident with corrective actions.',
  sections: [
    {
      heading: 'Incident handling standard',
      paragraphs: [
        'An AI incident includes an error, near miss, suspected bias, privacy/security issue, misuse, unexplained behavior, or control failure that causes or could cause harm. Anyone may report an incident. Retaliation for good-faith reporting is prohibited.',
      ],
    },
    {
      heading: 'Severity guide',
      tables: [
        {
          headers: ['Severity', 'Definition', 'Initial target'],
          rows: [
            ['Critical', 'Confirmed widespread material harm, significant breach, or unlawful autonomous decision', 'Contain immediately; executive escalation.'],
            ['High', 'Credible risk of material candidate harm, systemic bias, or control failure', 'Same-day containment and investigation.'],
            ['Medium', 'Limited or reversible impact; no evidence of systemic harm', 'Triage within 2 business days.'],
            ['Low', 'Near miss or minor issue with no candidate impact', 'Log and address in normal improvement cycle.'],
          ],
        },
      ],
    },
    {
      heading: 'Register — INC-AI-HR-001',
      fields: [
        { label: 'Incident ID', value: 'INC-AI-HR-001' },
        { label: 'Title', value: 'Qualified candidates disproportionately deprioritized for an analyst role' },
        { label: 'Status', value: 'Simulated — closed after corrective actions are verified' },
        { label: 'Date detected', value: '2026-11-06' },
        { label: 'Reported by', value: 'Recruiting Quality Analyst' },
        { label: 'Severity', value: 'High' },
        { label: 'System/version', value: 'AI Recruitment Assistant / Configuration 1.3 (simulated)' },
        { label: 'Affected workflow', value: 'Initial screening for Data Analyst requisition DA-104' },
        { label: 'Candidate impact', value: '38 candidates were placed below the recruiter review threshold; 14 were later found by manual review to meet essential criteria. Potential differential impact was identified for applicants with nontraditional career histories.' },
      ],
    },
    {
      heading: 'Incident narrative',
      paragraphs: [
        'A QA reviewer observed that several manually identified qualified applicants had low AI relevance indicators. Investigation found that the role configuration over-weighted uninterrupted tenure and a narrow list of employer-title patterns. Those criteria acted as poor proxies for job readiness and disadvantaged candidates returning from career breaks, transitioning from adjacent roles, or using nonstandard CV formats.',
        'No automated rejection occurred under the stated workflow. However, the output influenced queue order and created a risk that qualified candidates would receive delayed or insufficient human review.',
      ],
    },
    {
      heading: 'Containment and notification',
      tables: [
        {
          headers: ['Action', 'Owner', 'Date', 'Status'],
          rows: [
            ['Pause AI ranking for DA-104 and route all active applicants to manual review', 'System owner', '2026-11-06', 'Complete'],
            ['Preserve configuration, audit logs, sample outputs, and reviewer records', 'Technical owner', '2026-11-06', 'Complete'],
            ['Identify and re-review potentially impacted candidate population', 'Talent Acquisition', '2026-11-07', 'Complete'],
            ['Notify Privacy, Employment Counsel, Responsible AI, HR leadership, and vendor', 'System owner', '2026-11-06', 'Complete'],
            ['Determine candidate communication/remediation approach', 'Counsel + HR', '2026-11-10', 'Complete (simulated)'],
          ],
        },
      ],
    },
    {
      heading: 'Root-cause analysis',
      tables: [
        {
          headers: ['Category', 'Finding', 'Contributing control gap'],
          rows: [
            ['Criteria design', 'Tenure continuity and title matching were not sufficiently validated as job-related.', 'Inadequate proxy-feature review.'],
            ['Testing', 'Test set underrepresented career transitions, nontraditional resumes, and gaps.', 'Insufficient representative-data coverage.'],
            ['Human factors', 'Recruiters relied too heavily on queue order during high volume.', 'Automation-bias training and workload controls were inadequate.'],
            ['Monitoring', 'Override and manual-review data were available but not segmented early enough.', 'Monitoring trigger/report design was incomplete.'],
          ],
        },
      ],
    },
    {
      heading: 'Corrective and preventive actions',
      tables: [
        {
          headers: ['Action ID', 'Action', 'Owner', 'Due date', 'Verification'],
          rows: [
            ['CAPA-01', 'Remove tenure-continuity weighting and restrict role criteria to validated job requirements.', 'Product + TA', '2026-11-14', 'Counsel/RAI sign-off and configuration review.'],
            ['CAPA-02', 'Expand validation set for career transitions, gaps, varied CV formats, and adjacent-role experience.', 'Technical owner', '2026-11-21', 'Independent review of test coverage/results.'],
            ['CAPA-03', 'Require a human review queue that does not hide low-score candidates from review.', 'System owner', '2026-11-14', 'Workflow walkthrough and audit-log test.'],
            ['CAPA-04', 'Add weekly override/outcome segmentation during pilot and a pause trigger for anomalous patterns.', 'RAI', '2026-11-14', 'Monitoring dashboard/report validated.'],
            ['CAPA-05', 'Retrain recruiters on automation bias, overrides, and career-gap/accommodation sensitivity.', 'TA Operations', '2026-11-18', 'Training completion and QA sample.'],
            ['CAPA-06', 'Re-contact or fairly reconsider impacted candidates where appropriate and lawful.', 'HR + Counsel', '2026-11-21', 'Remediation record reviewed by Counsel.'],
          ],
        },
      ],
    },
    {
      heading: 'Closure criteria and lessons learned',
      paragraphs: [
        'The incident may close only when impacted candidates are reviewed/remediated as appropriate, controls are implemented and independently verified, the revised workflow passes targeted testing, users are trained, and governance approves resumption. Lessons learned: ranking order can itself cause harm; proxy criteria require job-related validation; and human oversight must be operationally meaningful, not merely available.',
      ],
    },
  ],
  framework: [
    'NIST AI RMF: MANAGE 1 (prioritize/respond to risks), MANAGE 4.2 (post-deployment monitoring and improvement), MANAGE 4.3 (communicate, track, respond to, and recover from incidents/errors).',
    'ISO/IEC 42001: Directionally supports nonconformity/corrective action, monitoring and measurement, internal audit, management review, and continual improvement.',
  ],
}

export const frameworks: Doc = {
  id: 'frameworks',
  number: '06',
  title: 'Regulatory & Framework Map',
  subtitle: 'One-page applicability view',
  purpose: 'Regulatory, NIST AI RMF, and ISO/IEC 42001 applicability map.',
  sections: [
    {
      heading: 'Why this map matters',
      callout: {
        tone: 'warning',
        text: 'This is an educational applicability screen, not legal advice or a compliance determination. Counsel must assess actual jurisdiction, dates, thresholds, exemptions, vendor role, and deployment facts.',
      },
    },
    {
      heading: 'Authorities and frameworks',
      tables: [
        {
          headers: ['Authority / framework', 'Why it may matter for this scenario', 'Portfolio evidence/control', 'Owner'],
          rows: [
            ['EU AI Act', 'Employment/recruitment AI is treated as a high-risk use case when the Act applies. Obligations may include risk management, data governance, technical documentation, logging, transparency, human oversight, accuracy/robustness/cybersecurity, and post-market monitoring.', 'Inventory; impact assessment; governance policy; oversight plan; incident register; vendor controls.', 'Counsel + RAI + System owner'],
            ['NYC Local Law 144', 'May apply to an automated employment decision tool used for candidates/employees in NYC. It includes requirements around bias audit, public summary, and notices, subject to scope and legal interpretation.', 'Pre-use jurisdiction screen; independent bias-audit plan; candidate notice process; audit record.', 'Employment Counsel + TA'],
            ['GDPR', 'CV screening processes personal data. Key issues can include lawful basis, transparency, data minimization, security, data-subject rights, DPIA, processors/transfers, retention, and safeguards concerning solely automated decisions.', 'Privacy assessment; data inventory; notice/rights path; human intervention; DPA/vendor due diligence; retention/access controls.', 'Privacy Officer'],
            ['US employment nondiscrimination law', 'Hiring criteria and AI-assisted processes may create disparate treatment or disparate impact risks, depending on facts and jurisdiction.', 'Job-related criteria; proxy review; testing and monitoring; human review; incident response.', 'Employment Counsel + HR'],
            ['NIST AI RMF — GOVERN', 'Calls for organizational policies, accountability, legal/regulatory awareness, culture/training, and impact documentation.', 'Inventory, policy, ownership matrix, assessment, training, approval gates.', 'RAI / Enterprise Risk'],
            ['NIST AI RMF — MAP / MEASURE', 'Frames context, affected groups, risks, testing, evaluation, and documentation.', 'Impact assessment, data/process mapping, validation plan, representative test coverage, monitoring metrics.', 'Technical owner + RAI'],
            ['NIST AI RMF — MANAGE', 'Calls for risk prioritization/treatment, monitoring, communication, incident response, recovery, and continual improvement.', 'Mitigation register, pause criteria, incident register, CAPAs, reapproval/change control.', 'System owner + RAI'],
            ['ISO/IEC 42001:2023', 'Provides an AI management-system framework: policy, roles, risk/impact assessment, lifecycle operation, documentation, performance evaluation, corrective action, and improvement.', 'All six governance artifacts form a directional evidence set; a full ISO implementation needs organization-wide AIMS scope and audit evidence.', 'AI Management System owner'],
          ],
        },
      ],
    },
    {
      heading: 'Document-to-framework crosswalk',
      tables: [
        {
          headers: ['Portfolio artifact', 'NIST AI RMF focus', 'ISO/IEC 42001 directional focus'],
          rows: [
            ['AI System Inventory', 'GOVERN; MAP', 'Context, roles, documented information, operational control'],
            ['AI Impact Assessment', 'GOVERN 4.2; MAP; MEASURE; MANAGE 1', 'AI impact/risk assessment and treatment'],
            ['AI Governance Policy', 'GOVERN 1–3', 'Policy, leadership, competence, operational control'],
            ['Human Oversight Plan', 'GOVERN 2–3; MANAGE 1', 'Human oversight, competence, operation'],
            ['AI Incident Register', 'MANAGE 4.2–4.3', 'Monitoring, nonconformity/corrective action, improvement'],
          ],
        },
      ],
    },
    {
      heading: 'Practical compliance questions before launch',
      numbered: [
        'Where are candidates located and where is the tool used?',
        'Does the workflow meet the definition of an automated employment decision tool or high-risk AI system in each relevant jurisdiction?',
        'What notices, assessments, bias audits, documentation, human-review rights, and reporting are required before use?',
        'Does the vendor contract support the organization’s security, privacy, audit, change-notice, and incident obligations?',
        'Can Northstar demonstrate that every operational criterion is necessary, job-related, validated, and accessible?',
      ],
    },
  ],
}

export const assumptions: Doc = {
  id: 'assumptions',
  number: '07',
  title: 'Assumptions & Boundaries',
  subtitle: 'What is assumed vs. what must be verified',
  purpose: 'Assumptions, boundaries, and evidence still required before deployment.',
  sections: [
    {
      heading: 'Purpose',
      paragraphs: [
        'This document makes the case-study assumptions visible. It separates proposed controls from verified facts and prevents a portfolio artifact from overstating compliance.',
      ],
    },
    {
      heading: 'Assumptions',
      numbered: [
        'Organization: “Northstar Services” is fictional and operates a medium-size, multi-jurisdictional recruitment function.',
        'Use case: the system parses CVs and compares job-relevant information against an approved job description to generate a recommendation and explanation for recruiters.',
        'Decision boundary: the system does not autonomously reject, select, interview, hire, set compensation, or terminate candidates.',
        'Data: inputs include candidate-provided CVs, applications, work-history information, education, skills, and recruiter-entered role criteria. Sensitive and special-category data are not intentionally used as features.',
        'Model: a third-party provider supplies an AI service. The exact model, training data, hosting location, and contract are not known for this exercise.',
        'Recruitment scope: the system supports external applicants, potentially including applicants in New York City and the European Union.',
        'Protected characteristics: the organization does not infer protected characteristics for operational screening. If demographic data are lawfully collected for audit purposes, access, legal basis, method, retention, and segregation require counsel and privacy approval.',
        'Human review: a trained recruiter reviews all recommendations that could lead to an adverse candidate outcome and records the independent basis for the employment decision.',
        'Evidence: no actual test data, impact ratios, model-card evidence, accessibility assessment, or vendor audit has been provided. All thresholds in this portfolio are proposed operating controls, not evidence of present performance.',
      ],
    },
    {
      heading: 'Out of scope',
      bullets: [
        'Automated video analysis, personality inference, emotion recognition, biometric processing, and social-media scraping.',
        'Final hiring decisions, compensation recommendations, background checks, and employee performance management.',
        'A legal determination that any particular law applies or that Northstar is compliant.',
      ],
    },
    {
      heading: 'Evidence required before production approval',
      bullets: [
        'Current data-flow diagram and data inventory.',
        'Role-by-role validation plan and documented test results.',
        'Independent bias audit when required or otherwise risk-appropriate.',
        'Privacy impact assessment, lawful-basis analysis, retention schedule, and candidate notice.',
        'Security assessment, vendor due diligence, contract/DPA review, and subprocessors/hosting review.',
        'Accessibility and accommodation process review.',
        'Reviewer training completion and operational readiness test.',
        'Legal and HR approval of candidate communications, adverse-action process, and jurisdictional controls.',
      ],
    },
  ],
}

export const docs: Doc[] = [overview, inventory, impact, policy, oversight, incidents, frameworks, assumptions]

export const checklistItems: { id: string; label: string }[] = [
  { id: 'use', label: 'Approved intended-use statement and prohibited-use list' },
  { id: 'tests', label: 'Test report, limitations, and monitoring plan (fairness & reliability)' },
  { id: 'privacy', label: 'Privacy assessment, notices, and jurisdictional analysis' },
  { id: 'security', label: 'Security review, DPA/contract, and access design' },
  { id: 'training', label: 'Reviewer training completion and oversight plan' },
  { id: 'audit', label: 'Audit log and fallback/manual workflow ready' },
  { id: 'remediation', label: 'Candidate remediation process defined' },
]
