# Showcase Technical Architecture Deep-Dives

> **Document ID:** DOC-ARCH-004  
> **Status:** Approved  
> **Role:** Architecture Deep-Dive for EduScheduler and the React Smart TV Navigation Demo

---

## 1. Executive Context

This document provides deep technical architectural analyses of the two flagship engineering achievements featured in this portfolio:
1. **EduScheduler:** A completed master's project for classroom reservations and scheduling, with a separate in-memory portfolio demo.
2. **Smart TV Development:** Professional LightningJS experience from the Shindiri Studio internship, presented separately from the React-based portfolio demonstration.

---

## 2. Showcase Deep-Dive 1: EduScheduler

### 2.1. Original Master's Project
EduScheduler is a completed master's project: a web application for classroom selection, timetable viewing, reservation management, and administrative functionality. The thesis identifies a React 19/TypeScript frontend, PHP 8.2 backend, and MariaDB 10.4 database.

### 2.2. Portfolio Demonstration
The interactive widget in this repository is a separate React demonstration of the reservation workflow. Its reservation service stores sample records in memory, and the conflict check compares time ranges for the selected room and day. The demo can simulate a conflict for interface feedback; it does not connect to the original PHP backend or MariaDB database and does not represent institutional bookings.

The demo's overlap check is a straightforward interval comparison. It is not an interval tree, and this portfolio does not claim a measured performance benchmark for it. The original thesis describes the project stack and features; no more advanced conflict algorithm is attributed here.

---

## 3. Showcase Deep-Dive 2: Smart TV Navigation Demo — React

### 3.1. Professional Experience
The author's Smart TV application experience comes from a Front-end Developer internship at Shindiri Studio, including work with LightningJS 2, LightningJS 3, Blits, SolidJS, and related technologies. The portfolio demonstration is a separate implementation and is not presented as that internship work.

### 3.2. React-Based Demonstration
The embedded interface is built with React and TypeScript using standard browser DOM elements. It demonstrates:
* Virtual focus management across screen navigation controls and a movie carousel.
* D-pad-style interaction through keyboard arrows and an on-screen remote, with Enter and Escape actions.
* Automatic carousel scrolling to keep the focused sample item visible.
* A simulated TV-style layout with sample movie information.

The demo does not use LightningJS or SolidJS, connect to TMDB, or run on physical TV hardware. Its status panel shows application state (runtime, focused area/item, and last interaction) only. It does not measure FPS, memory, draw calls, or device performance.
