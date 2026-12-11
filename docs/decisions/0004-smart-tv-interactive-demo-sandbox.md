# ADR 0004: React-Based Smart TV Navigation Demo

> **Status:** Accepted  
> **Date:** 2026-10-12  
> **Deciders:** Frontend Engineer

---

## 1. Context and Problem Statement

The author's professional Smart TV experience includes LightningJS 2/3, Blits, and related technologies from the Shindiri Studio internship. The portfolio also needs an interactive browser demonstration of TV-style navigation. The demonstration must remain clearly distinct from the professional applications and must not imply it uses their runtime or hardware.

---

## 2. Decision Drivers

* **Interactive Demonstration:** Visitors can try D-pad-style navigation in a desktop or mobile browser.
* **Accurate Representation:** The implementation and its labels must identify React as the demo runtime and avoid unsupported device or performance claims.
* **Accessibility:** Keyboard users can explore the same focus and selection interactions as visitors using the on-screen remote.

---

## 3. Considered Options

1. **Option A: Static Video / GIF Showcase.** Embed recorded screen captures.
2. **Option B: React DOM Demonstration.** Use standard HTML elements, virtual focus state, keyboard input, and an on-screen remote.
3. **Option C: Canvas 2D / WebGL Demonstration.** Implement a separate canvas renderer.

---

## 4. Decision Outcome

**Chosen Option: Option B — React DOM Demonstration.**

### Implementation
1. **React Interface:** Render the TV-style screen and controls as standard browser DOM elements.
2. **Virtual Focus:** Keep the active navigation item or carousel selection in React state and calculate transitions with the TypeScript focus helper.
3. **Input:** Support keyboard navigation and an on-screen remote control.
4. **Demo Status:** Show current React runtime, focus area/item, and last interaction. Do not display simulated FPS, memory, draw calls, or hardware information.

---

## 5. Consequences

### Positive
* Gives visitors an interactive way to explore TV-style navigation and virtual focus.
* Preserves the existing React application architecture and keyboard accessibility.
* Makes the distinction between professional LightningJS experience and the portfolio demo explicit.

### Negative
* The demonstration does not reproduce a native Smart TV runtime, device behavior, or performance characteristics.
* It illustrates navigation patterns only; it is not a production Smart TV application.
