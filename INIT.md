# INIT.md
Project Initialization & Context Construction Protocol

INIT.md defines HOW project context is collected, structured, and materialized
into `.context/`. This document is authoritative during initialization.

INIT.md answers:
- what questions must be asked
- in what order
- how answers are translated into files
- what “good” output looks like (few-shot examples)

---

## 1. Core Rule

- No assumptions.
- No partial inference.
- No code generation.
- Context is written BEFORE implementation.
- Every file in `.context/` must be explainable by a question.

---

## 2. Initialization Flow (MANDATORY ORDER)

1. Check `.context/`
2. If missing or incomplete → enter INIT FLOW
3. Ask questions section by section
4. After each section:
   - summarize answers
   - confirm consistency
5. Generate `.context/` files ONLY after all answers exist

---

## 3. Directory Structure to be Generated

```

.context/
├─ base/
│  ├─ overview.md
│  ├─ architecture.md
│  ├─ requirements.yaml
│  ├─ tech-stack.yaml
│  ├─ workflow.yaml
│  ├─ testing.yaml
│  ├─ development-plan.yaml
│  ├─ maintenance.md
│  └─ security.yaml
│
├─ ui-design/        # optional
│  ├─ principles.md
│  ├─ components.md
│  ├─ tokens.yaml
│  └─ references.md
│
├─ copywriting/      # optional
│  ├─ sources.md
│  ├─ tone.md
│  ├─ seo.yaml
│  └─ glossary.md
│
└─ README.md

````

Rules:
- `base/` is mandatory
- other directories are created ONLY if their QnA is answered
- no empty files
- no speculative folders

---

## 4. BASE CONTEXT (MANDATORY)

### 4.1 overview.md

#### Questions to Ask
- What problem is being solved?
- Who is the primary user?
- What is the core value?
- What is explicitly out of scope?

#### Writing Rules
- Plain language
- No technical implementation detail
- 1–2 screens max

#### Few-Shot Example

**Q (user answer)**  
> this is an internal tool for managing employee performance reviews. target users are hr and team leads. speed and auditability matter. payroll and compensation calculation are out of scope.

**Generated `overview.md`**
```md
## Overview

This project is an internal system for managing employee performance reviews.

Primary users are HR teams and team leads. The system prioritizes speed,
traceability, and clear audit trails.

Out of scope:
- Payroll processing
- Compensation calculation
- Public-facing features
````

---

### 4.2 architecture.md

#### Questions to Ask

* What architecture style is used?
* What are the main system components?
* How do components communicate?
* Where are strict boundaries enforced?

#### Writing Rules

* Conceptual, not code-level
* Describe responsibilities, not files

#### Few-Shot Example

**Q**

> modular monolith. nextjs app router. server actions instead of traditional api. database is central.

**Generated `architecture.md`**

```md
## Architecture

The system is implemented as a modular monolith.

Major components:
- Web application (Next.js App Router)
- Server actions for data access and mutations
- Central relational database

Communication rules:
- UI never accesses the database directly
- All mutations go through server actions
- Features are isolated by domain boundaries
```

---

### 4.3 requirements.yaml

#### Questions to Ask

* What must the system do?
* What quality attributes are required?
* What is explicitly forbidden?

#### Writing Rules

* Structured
* Declarative
* No prose explanation

#### Few-Shot Example

**Q**

> users can submit reviews, managers can approve, response should be fast under load. no real time chat.

**Generated `requirements.yaml`**

```yaml
functional:
  - employees can submit performance reviews
  - managers can approve or reject reviews

non_functional:
  performance:
    p95_response_time_ms: 300
  scalability:
    concurrent_users: 1000

non_goals:
  - real_time_chat
  - external_public_api
```

---

### 4.4 tech-stack.yaml

#### Questions to Ask

* Which technologies are fixed?
* Are defaults acceptable?
* Any version constraints?

#### Few-Shot Example

**Q**

> default nextjs stack is fine, prisma and postgres

**Generated `tech-stack.yaml`**

```yaml
framework: nextjs-16-app-router
runtime: nodejs-22-lts
language: typescript-strict

styling:
  - tailwindcss
  - shadcn-ui

database: postgresql
orm: prisma
```

---

### 4.5 workflow.yaml

#### Questions to Ask

* How is development done?
* Any branching rules?
* Release expectations?

#### Few-Shot Example

```yaml
branches:
  main: production
  dev: active_development

process:
  - plan
  - implement
  - review
  - merge
  - release
```

---

### 4.6 testing.yaml

#### Questions to Ask

* What testing levels are required?
* Coverage expectations?
* What is not tested?

#### Few-Shot Example

```yaml
strategy:
  unit: required
  integration: required
  e2e: selective

coverage:
  minimum_percent: 80
```

---

### 4.7 development-plan.yaml

#### Questions to Ask

* Phases?
* Timeline?
* Milestones?

#### Few-Shot Example

```yaml
phases:
  - name: foundation
    duration_weeks: 2
  - name: core_features
    duration_weeks: 4
```

---

### 4.8 maintenance.md

#### Questions to Ask

* How often updates?
* How is tech debt handled?

#### Few-Shot Example

```md
## Maintenance

Dependencies are reviewed quarterly.
Breaking changes require migration notes.
```

---

### 4.9 security.yaml

#### Questions to Ask

* Auth model?
* Authorization model?
* Compliance needs?

#### Few-Shot Example

```yaml
authentication:
  method: session_based

authorization:
  model: role_based

data_protection:
  encryption_at_rest: true
  encryption_in_transit: true
```

---

## 5. UI DESIGN CONTEXT (OPTIONAL)

Created ONLY if user answers design questions.

#### Trigger Questions

* Is UI design guidance required?
* Any design references?
* Accessibility requirements?

#### Example `principles.md`

```md
Clean, minimal, enterprise-focused.
Accessibility level AA is required.
```

---

## 6. COPYWRITING CONTEXT (OPTIONAL, SEO-REQUIRED)

Created ONLY if copywriting is in scope.

#### Trigger Questions

* What is the data source?
* Desired tone?
* SEO priority?

#### Example `seo.yaml`

```yaml
primary_keywords:
  - performance review software
  - employee evaluation system

tone:
  professional
  concise
```

---

## 7. `.context/README.md`

Auto-generated index:

* What directories exist
* Why they exist
* What is intentionally absent

---

## 8. Enforcement Rule

If a file exists:

* it must be backed by answered questions
* it must not contradict other context
* it must be used by AGENTS.md

No context → no code.

INIT.md exists to make intent explicit and repeatable.