# VERIFY CYBER RANGE

**Professional Cybersecurity Training & Simulation Platform**

> Learn. Investigate. Simulate. Master.

VERIFY CYBER RANGE is an independent platform for developing practical cybersecurity skills through structured learning, realistic investigations, guided simulations, isolated hands-on laboratories, and competency-based assessments.

It is part of the broader **VERIFY BEFORE YOU TRUST** brand, but it is maintained as a separate product with its own source repository, application deployment, database project, and laboratory infrastructure.

## Product principles

- **Practice over passive consumption:** learners investigate, use tools, make decisions, and explain their findings.
- **Evidence-led assessment:** evaluations consider technical execution, reasoning, evidence handling, decisions, response, and reporting.
- **Safe by design:** offensive exercises run only against authorized, intentionally vulnerable targets in controlled environments.
- **Clear execution provenance:** simulated exercises, synthetic-data tool exercises, and genuine isolated labs are explicitly distinguished.
- **Professional development:** progress demonstrates assessed competencies; XP and achievements are motivational and are not substitutes for professional experience or certification.
- **Independent infrastructure:** this project must not depend on or modify the production infrastructure of the existing VERIFY BEFORE YOU TRUST website.

## Initial release focus

The first complete professional pathway is **SOC Analyst**. The platform architecture is designed to support these ten pathways:

1. SOC Analyst
2. Penetration Tester / Ethical Hacker
3. Digital Forensics Analyst
4. Incident Response Analyst
5. Threat Intelligence Analyst
6. Network Security Engineer
7. Cloud Security Engineer
8. Application & API Security Engineer
9. GRC Analyst
10. Malware Analyst

## Platform environments

1. **Professional Academy** — structured learning and foundational knowledge.
2. **Cyber Operations Centre** — alerts, incidents, telemetry, and investigation workflows.
3. **Cyber Laboratory** — simulated tools, synthetic datasets, and isolated genuine labs.
4. **Cyber Missions** — guided and independent practical scenarios.
5. **Professional Assessment & Portfolio** — evidence-based assessment, reports, and competency records.

## Proposed technology foundation

- Next.js, React, and TypeScript for the application.
- Supabase for PostgreSQL, authentication, and private storage.
- Vercel for application hosting.
- GitHub for source control and review.
- Separate container/VM infrastructure for genuine laboratory execution.

The application host is not the execution environment for untrusted lab workloads. Laboratory sessions require isolation, controlled networking, resource limits, auditable lifecycle management, and reliable teardown.

## Repository structure

The repository will evolve around these top-level areas:

- `src/` — application source code.
- `docs/` — product, architecture, curriculum, security, and delivery specifications.
- `supabase/` — version-controlled database migrations, seed data, and edge functions.
- `infrastructure/` — isolated laboratory and orchestration infrastructure.
- `tests/` — unit, integration, and end-to-end tests.
- `.github/` — repository workflows and contribution conventions.

## Development workflow

- `main` is the stable branch and must remain deployable.
- `development` is the integration branch for ongoing implementation.
- Short-lived feature branches are created from `development`.
- Changes should be reviewed and tested before merging.
- Database changes must be committed as migrations; do not rely on undocumented manual production edits.
- Secrets and credentials must never be committed. Use environment variables and deployment secret stores.

## Safety and scope

All security testing and offensive tooling must be limited to systems the platform owns or the learner is explicitly authorized to test. Genuine malware analysis must run in purpose-built, isolated environments. The platform must not expose unrestricted shell access or unrestricted outbound network access to learners.

## Status

**Project stage:** Foundation and architecture setup.

The product specifications and phased implementation roadmap are maintained in `docs/`. Implementation proceeds incrementally, with each milestone reviewed and tested before the next begins.
