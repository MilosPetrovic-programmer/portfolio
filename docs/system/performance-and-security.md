# Performance & Security Architecture

> **Document ID:** DOC-SYS-002  
> **Status:** Active  
> **Role:** Performance Optimization & Defensive Security Standards

---

## 1. High-Performance Engineering Philosophy

Engineering high-performance web applications requires measured improvements and clear reporting:
1. **Avoid Unnecessary Work:** Reduce redundant rendering and expensive operations where profiling identifies them.
2. **Measure Before Claiming:** Report browser or device performance only with repeatable measurements and documented conditions.
3. **Lean Bundles:** Minimize initial asset weight and validate loading performance with appropriate tools.

The React-based TV navigation demo does not reproduce the LightningJS runtime and does not collect device performance metrics.

---

## 2. Performance Engineering Rules

### 2.1. Rendering & Animation Rules
* Prefer `transform` and `opacity` for frequent visual transitions; profile before making rendering-performance claims.
* Avoid animating layout properties such as `width`, `height`, `top`, `left`, `margin`, or `padding` when they cause unnecessary layout work.
* The React TV navigation demo uses browser DOM rendering and does not have a dedicated canvas or LightningJS render loop.

### 2.2. Resource & Lifecycle Cleanup
* Do not claim texture pooling, device memory budgets, or garbage-collection behavior unless the implementation and measurements support those claims.
* Clear timers and remove event listeners when their owning component or hook unmounts.

### 2.3. Code Splitting & Bundle Optimization
* **Route & Feature Lazy-Loading:** The EduScheduler interactive sandbox and the Smart TV canvas emulator are loaded via `React.lazy()` with suspense boundaries:
  ```tsx
  const EduSchedulerInteractive = React.lazy(() => 
    import('@/components/showcase/eduscheduler/EduSchedulerInteractive')
  );
  const SmartTVEmulator = React.lazy(() => 
    import('@/components/showcase/tv-emulator/SmartTVEmulator')
  );
  ```
* **Tree-Shaking:** Import only specific module exports (e.g., `import { Calendar } from 'lucide-react'`, never `import * as Icons from 'lucide-react'`).

---

## 3. Security Standards & Defense-in-Depth

### 3.1. Content Security Policy (CSP)
The application enforces a strict Content Security Policy delivered via HTTP response headers:

```http
Content-Security-Policy: 
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://api.portfolio.domain;
  frame-ancestors 'none';
  object-src 'none';
  base-uri 'self';
```

### 3.2. Cross-Site Scripting (XSS) Prevention
* **Zero `dangerouslySetInnerHTML`:** The use of `dangerouslySetInnerHTML` is prohibited. Markdown documents and descriptions are parsed through sanitized abstract syntax tree (AST) renderers with strict schema sanitizers.
* **Input Sanitization:** All user inputs (such as booking title fields in EduScheduler) are sanitized and validated against Zod schemas before processing.

### 3.3. Secure Storage Practices
* Sensitive tokens or credentials must never be stored in `localStorage` or `sessionStorage` in plain text.
* Authentication and role verification for demo features are stateless and run in-memory.
