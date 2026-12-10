# Assumptions and Boundaries

## Purpose

This document makes the case-study assumptions visible. It separates proposed controls from verified facts and prevents a portfolio artifact from overstating compliance.

## Assumptions

1. **Organization:** “Northstar Services” is fictional and operates a medium-size, multi-jurisdictional recruitment function.
2. **Use case:** The system parses CVs and compares job-relevant information against an approved job description to generate a recommendation and explanation for recruiters.
3. **Decision boundary:** The system does not autonomously reject, select, interview, hire, set compensation, or terminate candidates.
4. **Data:** Inputs include candidate-provided CVs, applications, work-history information, education, skills, and recruiter-entered role criteria. Sensitive and special-category data are not intentionally used as features.
5. **Model:** A third-party provider supplies an AI service. The exact model, training data, hosting location, and contract are not known for this exercise.
6. **Recruitment scope:** The system supports external applicants, potentially including applicants in New York City and the European Union.
7. **Protected characteristics:** The organization does not infer protected characteristics for operational screening. If demographic data are lawfully collected for audit purposes, access, legal basis, method, retention, and segregation require counsel and privacy approval.
8. **Human review:** A trained recruiter reviews all recommendations that could lead to an adverse candidate outcome and records the independent basis for the employment decision.
9. **Evidence:** No actual test data, impact ratios, model-card evidence, accessibility assessment, or vendor audit has been provided. All thresholds in this portfolio are proposed operating controls, not evidence of present performance.

## Out of scope

- Automated video analysis, personality inference, emotion recognition, biometric processing, and social-media scraping.
- Final hiring decisions, compensation recommendations, background checks, and employee performance management.
- A legal determination that any particular law applies or that Northstar is compliant.

## Evidence required before production approval

- Current data-flow diagram and data inventory.
- Role-by-role validation plan and documented test results.
- Independent bias audit when required or otherwise risk-appropriate.
- Privacy impact assessment, lawful-basis analysis, retention schedule, and candidate notice.
- Security assessment, vendor due diligence, contract/DPA review, and subprocessors/hosting review.
- Accessibility and accommodation process review.
- Reviewer training completion and operational readiness test.
- Legal and HR approval of candidate communications, adverse-action process, and jurisdictional controls.