# Product Vision & Scope

> **Document ID:** DOC-PROD-001  
> **Status:** Approved  
> **Role:** Product Strategy & Vision Specification

---

## 1. Product Vision

The primary mission of this portfolio is to serve as a **living technical dossier** that convincingly establishes the author as an elite **Senior Frontend Architect and Systems Engineer**.

Unlike typical portfolio websites that rely on superficial aesthetic templates, this application is engineered as an interactive technical artifact. It showcases the rare convergence of three distinct competencies:
1. **Modern Enterprise Web Architecture:** React 19, strict TypeScript, Tailwind CSS, modular component design, and zero-defect code quality.
2. **Full-Stack Project Experience:** React frontend, PHP backend, and MariaDB 10.4 database use demonstrated in the completed **EduScheduler** master's project.
3. **Smart TV Development:** Professional internship experience with LightningJS and related technologies, accompanied by a separate React demo of TV-style navigation and interaction.

---

## 2. Target Audience & Stakeholders

```
┌─────────────────────────────────────────────────────────────┐
│                   TARGET AUDIENCE SEGMENTS                  │
├─────────────────────────────────────────────────────────────┤
│ 1. Engineering Directors & VP of Engineering                │
│    - Focus: Architectural maturity, standards, scalability  │
├─────────────────────────────────────────────────────────────┤
│ 2. Staff / Principal Frontend Engineers & Tech Leads        │
│    - Focus: Code elegance, strict typing, modularity        │
├─────────────────────────────────────────────────────────────┤
│ 3. Frontend / Smart TV Hiring Teams                         │
│    - Focus: React skills and accurately presented TV work   │
├─────────────────────────────────────────────────────────────┤
│ 4. Executive Technical Recruiters                           │
│    - Focus: Clear project impact, technology stack, metrics │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Scope of the Application

### 3.1. In-Scope Features
* **Hero & Professional Narrative:** High-impact introduction articulating core engineering capabilities and design principles.
* **Interactive Showcase 1 — EduScheduler Interactive Sandbox:**
  - The completed master's project supports classroom selection, timetable viewing, reservation management, and administrative functionality.
  - The separate portfolio demo uses in-memory sample reservations and a simple time-overlap check.
  - Simulated conflicts demonstrate the interface response; the demo is not connected to the original PHP backend or MariaDB database.
* **Interactive Showcase 2 — Smart TV Navigation Demo (React):**
  - React-based browser interface styled as a TV screen.
  - D-pad and keyboard input, virtual focus, simulated screen navigation, and a sample movie carousel.
  - Demo status reflects React application state; no device telemetry or hardware benchmarks are collected.
* **Architecture & Engineering Dossier:** Integrated reader for system ADRs, design patterns, and code standards.
* **Responsive & Accessible Design:** Flawless rendering from mobile phones to 4K desktop displays with WCAG 2.1 AA accessibility.

### 3.2. Out-of-Scope (Non-Goals)
* Generic blog CMS (content is managed statically through markdown documentation).
* Heavy, uncompressed video playback that degrades initial load performance.
* Frivolous 3D particle animations that distract from technical content or impact frame rates.

---

## 4. Key Performance Indicators (KPIs)

* **Performance:** Lighthouse score of **98+** across Performance, Accessibility, Best Practices, and SEO.
* **Performance:** Publish browser or device performance claims only when supported by repeatable measurements and identified test conditions.
* **Type Strictness:** **100% strict TypeScript** with zero `any` types.
* **Bundle Size:** Initial client JavaScript payload `< 120 KB` (brotli/gzip).
