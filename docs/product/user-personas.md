# User Personas & Audience Analysis

> **Document ID:** DOC-PROD-003  
> **Status:** Approved  
> **Role:** Target Audience Personas & User Journey Definitions

---

## 1. Overview

To ensure the portfolio delivers immediate impact and converts visits into high-caliber engineering opportunities, the interface and technical content are tailored around four distinct personas.

---

## 2. Core Personas

### Persona 1: Elena — Director of Frontend Engineering
* **Role:** VP or Director of Engineering at a fast-growing tech enterprise.
* **Goals:**
  - Evaluate whether the candidate can design scalable, fault-tolerant frontend architectures.
  - Assess whether the candidate enforces strict code hygiene, testing discipline, and maintainable systems.
* **Key Pain Points:**
  - Portfolios with pretty templates but messy, untyped spaghetti code under the hood.
  - Candidates who cannot articulate backend trade-offs or domain-level algorithms.
* **Portfolio Journey:**
  - Scans the Architecture Overview and ADRs.
  - Reviews the EduScheduler conflict detection and optimistic concurrency flow.
  - Checks `AGENTS.md` and `conventions.md` to see strict engineering standards.

### Persona 2: Marcus — Staff Frontend Architect & Tech Lead
* **Role:** Principal or Staff Engineer evaluating technical depth for senior roles.
* **Goals:**
  - Verify code quality: Is TypeScript truly strict? Are types clean? Is there zero `any`?
  - Examine component modularity: Are UI components separated from hooks and service clients?
* **Key Pain Points:**
  - Excessive boilerplate, untyped `any` shortcuts, and lack of automated error handling.
  - Over-reliance on third-party heavyweight libraries for trivial UI tasks.
* **Portfolio Journey:**
  - Inspects code patterns, hooks, and services in the repository.
  - Tests keyboard accessibility, focus rings, and responsiveness.
  - Reviews how scheduling conflicts are detected and reported.

### Persona 3: Stefan — Smart TV Frontend Hiring Lead
* **Role:** Hiring lead evaluating frontend candidates with Smart TV experience.
* **Goals:**
  - Understand the candidate's professional LightningJS and Smart TV experience.
  - Review a clearly identified React demonstration of D-pad navigation and virtual focus.
* **Portfolio Journey:**
  - Uses keyboard input or the on-screen remote to explore the React-based TV interface.
  - Reviews its current focus and interaction state without interpreting it as device telemetry.
  - Reads how the browser demo differs from the candidate's professional Smart TV work.

### Persona 4: Sarah — Senior Technical Recruiter
* **Role:** Executive Technical Talent Partner specializing in Senior/Staff engineering hires.
* **Goals:**
  - Rapidly identify core technologies (React, TypeScript, Tailwind, PHP, LightningJS).
  - Extract measurable career achievements and metrics.
  - Obtain contact information and resume quickly.
* **Key Pain Points:**
  - Overly cryptic or slow-loading websites that hide key skills.
* **Portfolio Journey:**
  - Reviews Hero section and Featured Projects cards with impact metrics.
  - Downloads PDF resume or clicks direct contact links.
