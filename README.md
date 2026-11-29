# modern-javascript-core

> A modular reference architecture and progressive masterclass laboratory covering modern JavaScript (ES6+), DOM component design, Webpack asset compilation, full-stack REST integration, and multi-tier testing.

**Inception (First Commit):** `2024-09-19` • **Batch / Horizon:** `Batch 2024–2025` • **Architecture Domain:** `JavaScript Core / DOM Architecture`

---

## 📌 Architecture & Overview

`modern-javascript-core` is structured as a modular curriculum monorepo designed to systematically deconstruct modern JavaScript from runtime primitives to enterprise production patterns. Rather than a singular monolithic application, the codebase is decomposed into 26 discrete, self-contained architectural modules that isolate specific runtime behaviors, browser APIs, security constraints, and full-stack integration points.

* **Context:** Comprehensive engineering reference and skill-reinforcement sandbox based on advanced JavaScript paradigms. Built to explore deep language internals, browser runtime mechanics, tooling pipelines, and full-stack integration without framework abstractions before benchmarking them against modern frameworks.
* **Key Patterns:**
  * **Prototypal vs Class-Based Inheritance:** Comparative implementations contrasting prototype chains (`Object.create`, constructor prototypes) with ES6 class semantics and field declarations.
  * **Component-Driven DOM Architecture:** Object-oriented UI components (`Component`, `ProjectItem`, `ProjectList`, `Modal`, `Tooltip`) leveraging custom lifecycle methods and event delegation.
  * **Module Bundling & Asset Pipelines:** Production and development compilation pipelines using Webpack 4, Babel transpilation, tree shaking, code splitting, and caching strategies.
  * **Asynchronous Transport & Concurrency:** Microtask vs macrotask event loop execution, Promise chaining, async/await generators, and defensive HTTP request orchestration.
  * **Full-Stack Decoupled Architecture:** Client-side location sharing coordinating with an Express REST service backed by MongoDB persistence.
  * **Defensive Web Security:** DOM XSS sanitization via `sanitize-html`, origin isolation, and secure input handling.
  * **Automated Testing Pyramid:** Unit and integration testing with Jest mocks, complemented by headless browser end-to-end automation with Puppeteer.

### Modular Architecture Map

```
modern-javascript-core/
├── 02_basics ... 09_objects        # Core Language: Types, control flow, functions, memory, DOM, arrays & objects
├── 10_oop-and-classes              # OOP design: Classes, private fields, inheritance, and static methods
├── 11_prototypes-and-constructor   # Prototypal inheritance: Prototype chains, `__proto__`, constructor functions
├── 12_oop-example                  # OOP Component architecture practical project
├── 13_browser-api ... 14_events    # Browser runtime: Location, timers, event delegation, bubbling & capturing
├── 15_functions#2 ... 17_promises  # Advanced functions (closures, pure functions) & Asynchronous event loop
├── 18_http-requests                # Native XMLHttpRequest & Fetch API implementations
├── 19_extra-libraries              # External library integration (Axios, Lodash)
├── 20_modules                      # Native ECMAScript Modules (ESM) architecture
├── 21_bundling-and-tools           # Webpack 4 & Babel build configuration with ESLint
├── 22_browser-storage              # Persistence: Cookies, LocalStorage, and IndexedDB APIs
├── 23_browser-support              # Polyfilling, core-js, and browser compatibility pipelines
├── 24_app-share-place              # Feature App: Full-featured Vanilla JS Google Maps location sharing app
├── 25_js-frameworks                # Framework Refactor: Complete React 16 port of the Share Place application
├── 26_meta-programing              # Metaprogramming: Symbols, Iterators, Generators, Reflect & Proxy API
├── 27_nodejs                       # Backend API: Express.js REST service with MongoDB Atlas driver
├── 28_security                     # Web Security Hardening: XSS protection & input sanitization
├── 30_performance                  # Performance Engineering: Memory leak profiling & render optimization
└── 31_testing                      # Multi-tier testing suite: Jest unit/integration tests & Puppeteer E2E
```

---

## 🛠 Tech Stack

* **Runtime & Languages:** Node.js (>= 18), JavaScript (ES6+ / ESNext), HTML5, CSS3
* **Build Tools & Transpilation:** Webpack 4, `@babel/core`, `@babel/preset-env`, `babel-loader`, `clean-webpack-plugin`, ESLint
* **Frontend Framework & Libraries:** React 16.10, `react-dom`, `react-router-dom` 5.1, Axios, Lodash
* **Backend & Persistence:** Express 4.17, MongoDB Node.js Driver 3.3, EJS, `body-parser`
* **Browser APIs:** Google Maps JavaScript API, Geolocation API, IndexedDB, Web Storage, Fetch API
* **Security & Testing:** `sanitize-html`, Jest 23.6, Puppeteer 1.8

---

## ✨ Features & Endpoints

* **Vanilla JS "Share Place" Application (`24_app-share-place` & `28_security`):**
  * Geolocation discovery and address geocoding via Google Maps API.
  * Modal dialogs and interactive map rendering without UI framework dependencies.
  * Shareable URL generation for peer-to-peer location exchange.
  * Strict DOM input sanitization against Cross-Site Scripting (XSS).
* **React SPA Refactoring (`25_js-frameworks`):**
  * Declarative component re-implementation using React 16 functional/class components and `react-router-dom`.
* **Metaprogramming & Runtime Reflection (`26_meta-programing`):**
  * Custom object traps and validation via `Proxy` and `Reflect`.
  * Custom collection iteration using `Symbol.iterator` and generator functions (`function*`).
* **Performance Profiling Sandbox (`30_performance`):**
  * Side-by-side benchmark between non-optimized DOM mutations and batched/memoized rendering strategies.
* **Automated Testing Suite (`31_testing`):**
  * Isolated unit validation and asynchronous HTTP mocking via Jest.
  * Headless browser integration and UI workflow validation with Puppeteer.

### Key API Routes (Backend Service: `27_nodejs`)

| Method / Protocol | Route / Event / Topic | Description |
|---|---|---|
| `POST` | `/add-location` | Accepts `{ address: string, lat: number, lng: number }`, inserts coordinate document into MongoDB `locations.user-locations`, and returns `{ message: string, locId: ObjectId }`. |
| `GET` | `/location/:lid` | Fetches a stored location by MongoDB `ObjectId` parameter, returning `{ address: string, coordinates: { lat: number, lng: number } }` or HTTP 404. |

---

## 🚀 Getting Started

### Prerequisites

* Node.js `>= 18.0.0`
* `npm` or `pnpm`
* Google Maps JavaScript API Key (required for `24_app-share-place` and `25_js-frameworks` map rendering)
* MongoDB connection string (local MongoDB daemon or MongoDB Atlas instance)

---

### Installation

Clone the repository and inspect the modular workspaces:

```bash
# Clone the repository
git clone https://github.com/fabogit/study-modern-javascript-core.git
cd study-modern-javascript-core
```

---

### Running the Subprojects

Because the repository operates as an architectural reference suite with independent modules, each primary subproject contains its own configuration and dependencies.

#### 1. Running the "Share Place" Webpack Application (`24_app-share-place`)

```bash
cd 24_app-share-place

# Install dependencies
npm install

# Start development server with live reload
npm run build:dev

# Create production build
npm run build:prod
```

#### 2. Running the Express & MongoDB Location Backend (`27_nodejs`)

```bash
cd 27_nodejs

# Install dependencies
npm install

# Configure environment variables (recommended over hardcoded credentials)
export MONGO_URI="mongodb://localhost:27017/locations"
export PORT=3000

# Start server
node app.js
```

#### 3. Running the React Framework Implementation (`25_js-frameworks`)

```bash
cd 25_js-frameworks

# Install dependencies
npm install

# Start React development server
npm start
```

---

### Running Tests

The test suite is isolated under `31_testing/`, covering unit testing, asynchronous API mocking, and end-to-end browser automation.

#### Unit & Asynchronous Mock Tests (`31_testing/async`)

```bash
cd 31_testing/async

npm install
npm test
```

#### Unit, Integration & E2E Puppeteer Tests (`31_testing/unit-integration-e2e`)

```bash
cd 31_testing/unit-integration-e2e

npm install

# Run Jest unit, integration, and headless Puppeteer tests
npm test
```

---

## 📄 License & Author

Developed by [@fabogit](https://github.com/fabogit).
