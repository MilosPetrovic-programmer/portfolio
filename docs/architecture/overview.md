# System Architecture Overview

> **Document ID:** DOC-ARCH-001  
> **Status:** Approved  
> **Role:** Master System Architecture Blueprint

---

## 1. Architectural Mission & Philosophy

The architecture of this portfolio is designed to solve a dual challenge:
1. Present a sleek, accessible, responsive portfolio experience for engineering leaders, hiring teams, and technical collaborators.
2. Serve as a live, production-grade technical showcase that directly demonstrates the author's core expertise:
   - Modern React & TypeScript scalable architecture.
   - Enterprise backend integration (PHP REST APIs / EduScheduler).
   - Professional Smart TV experience (LightningJS) alongside a separate React navigation demo.

Rather than relying on static mockups or screenshots, the architecture incorporates **interactive micro-applications** and **emulation layers** embedded directly into the frontend.

---

## 2. High-Level System Topology

```mermaid
flowchart TB
    subgraph Client["Browser Client (React 19 + TypeScript)"]
        subgraph Presentation["Presentation Layer (components/)"]
            Shell["App Shell & Navigation"]
            EduUI["EduScheduler Interactive Grid"]
            TVUI["React Smart TV Navigation Demo"]
            DocViewer["Architectural Dossier Viewer"]
        end

        subgraph Domain["Domain & Orchestration Layer (hooks/)"]
            UseScheduler["useEduScheduler (Conflict Engine)"]
            UseSpatial["useTVEmulator (TV D-Pad)"]
            UseTheme["useTheme (Tokens & Modes)"]
        end

        subgraph Infrastructure["Infrastructure & Services Layer (services/)"]
            ApiClient["ApiClient (Typed HTTP / Abort)"]
            ScheduleEngine["ScheduleConflictEngine (Interval Trees)"]
            TVFocus["TV focus and navigation logic"]
            StorageAdapter["LocalStorageAdapter (Typed)"]
        end
    end

    subgraph External["External Services & APIs"]
        BackendAPI["EduScheduler Backend (PHP 8.x REST API)"]
        StaticCDN["Static Portfolio Assets"]
    end

    Shell --> Presentation
    Presentation --> Domain
    Domain --> Infrastructure
    Infrastructure --> External
```

---

## 3. Layered Architectural Boundaries

The application is strictly partitioned into three decoupled horizontal layers:

### 3.1. Presentation Layer (`src/components/`)
* **Role:** Pure projection of state into accessible HTML/DOM or Canvas surfaces.
* **Characteristics:**
  - Zero side-effects or direct external network calls.
  - Composable, isolated, styled strictly via Tailwind CSS utility tokens.
  - Strict typing via explicit props interfaces.
  - Keyboard accessible (ARIA compliant, tab navigation, screen reader friendly).

### 3.2. Domain / Orchestration Layer (`src/hooks/` & `src/context/`)
* **Role:** Encapsulates business logic, reactive state transitions, lifecycle hooks, and interaction coordination.
* **Characteristics:**
  - Manages asynchronous status flows (idle, loading, success, error) via discriminated unions.
  - Binds UI actions to domain operations.
  - Keeps presentation components clean and declarative.

### 3.3. Infrastructure Layer (`src/services/` & `src/utils/`)
* **Role:** Pure TypeScript logic handling network transport, computational algorithms, hardware interfaces, and storage.
* **Characteristics:**
  - **Zero React dependencies:** Can be tested in standalone Node/Vitest environments.
  - Performs simple time-overlap checks for the in-memory EduScheduler portfolio demo; it does not implement an interval tree.
  - Supplies the pure focus-transition logic used by the React TV navigation demo.
  - Implements defensive error handling and network resilience.

---

## 4. Key Architectural Subsystems

### 4.1. EduScheduler Interactive Module
* **Original master's project:** A classroom reservation and scheduling web application with a React frontend, PHP backend, and MariaDB 10.4 database.
* **In-Portfolio Demo:** A separate React interface backed by an in-memory reservation service. It uses sample data, checks time overlaps, and can simulate a conflict; it does not connect to the original backend or database.
* **Scope:** The portfolio demo illustrates the reservation workflow and conflict feedback. It does not implement an interval tree, live backend validation, or institutional bookings.

### 4.2. Smart TV Navigation Demo (React)
* **Professional Experience:** LightningJS 2/3, Blits, SolidJS, and Smart TV application development come from the Shindiri Studio internship.
* **In-Portfolio Implementation:** The demonstration uses React DOM elements and TypeScript. It showcases virtual focus, D-pad and keyboard input, simulated screen navigation, and an auto-scrolling sample movie carousel.
* **Measurement Boundary:** The demo does not run in a LightningJS/SolidJS or physical TV runtime and does not collect FPS, memory, draw-call, or hardware measurements.

---

## 5. Security & Performance Baseline

* **Zero `any` Typing:** Maximum compiler strictness eliminates entire classes of runtime exceptions.
* **Content Security Policy (CSP):** Strict nonce-based scripts and restricted connect-src directives.
* **Bundle Budget:** Core bundle kept under **120 KB gzipped** using route-level code splitting (`React.lazy`) and modern tree-shaking via Vite.
* **Performance Claims:** Browser and device performance claims require repeatable measurements with documented test conditions.
