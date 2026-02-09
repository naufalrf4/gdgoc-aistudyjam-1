# AGENTS.md
Authoritative AI control contract for this repository. All AI agents MUST comply. Precision > creativity.

---

## 1. PROJECT CONTEXT (LOCKED)

**Project Name**: Next.js AI Chat Demo

**Primary Purpose**: Demo-ready AI chat web application showcasing extensible provider architecture for GDGoC workshop

**Core Value**: Clean separation of UI ↔ API ↔ Provider with "placeholder → real" transition readiness

**What's Included**:
- Chat UI with message bubbles
- Provider selector (mock/openai/gemini/deepseek)
- User-configurable system prompt
- Mock provider (always works)
- Provider router with fallback mechanism
- Standardized API contract

**Explicitly Out of Scope**:
- Authentication
- Conversation persistence
- Real-time streaming
- Payment processing
- Multi-tenancy

**Usage Model**: Clone per project - each clone becomes independent

**Reference**: See `.context/base/overview.md` for complete specification

---

## 2. TECHNOLOGY BASELINE (LOCKED)

**Framework**: Next.js 16 App Router  
**Runtime**: Node.js (LTS)  
**Language**: TypeScript (strict mode)

**Styling**:
- Tailwind CSS
- shadcn/ui

**Validation**: Zod

**State Management**:
- React hooks (client-side only)
- No persistence

**Package Manager**: yarn

**Reference**: See `.context/base/tech-stack.yaml` for complete specification

---

## 3. ARCHITECTURE & STRUCTURE RULES

### 3.1 App Router Page Pattern (MANDATORY)

For every route:
- `page.tsx`
  - Server Component
  - Defines `export const metadata` if required
  - Uses Server Actions
- `page-client.tsx`
  - Client Component
  - Co-located with `page.tsx`
  - Imported explicitly by `page.tsx`

Rules:
- Keep RSC props minimal.
- Never serialize large objects into client components.
- Start async work early, await late.

---

### 3.2 Feature-First Structure (MANDATORY, NEED-BASED)

Each feature is a self-contained unit.
Directories are created ONLY when required by the feature.
Do NOT create folders “just in case”.

Canonical structure:

features/
├─ shared/                         # cross-feature reuse only
│  ├─ services/
│  ├─ hooks/
│  ├─ components/
│  └─ types/
│
├─ <feature-name>/
│  ├─ services/                    # business logic, IO, mutations
│  ├─ hooks/                       # orchestration & state composition
│  ├─ components/                  # presentational UI only
│  ├─ types/                       # feature-scoped contracts
│  ├─ schemas/                     # validation (only if needed)
│  ├─ utils/                       # pure helpers (only if needed)
│  ├─ actions/                     # server actions (Next.js, if needed)
│  ├─ store/                       # feature-scoped client state (if needed)
│  └─ __tests__/                   # feature tests (if present)

Structural Rules:
- A feature folder MUST represent one domain capability.
- `shared/` is ONLY for logic reused by multiple features.
- Features MUST be isolated; direct imports between features are forbidden.
- Cross-feature reuse MUST go through `shared/`.
- Do NOT create empty directories.
- Do NOT mirror this structure blindly; create folders based on actual needs.

---

### 3.3 Separation of Concerns (STRICT & NEED-BASED)

Separation of concerns is enforced by responsibility and dependency direction.
Each layer exists only if the feature requires it.

#### UI (components/)
- Rendering and interaction only
- Receives data via props
- Emits events via callbacks
- MUST NOT contain:
  - Business logic
  - Data fetching
  - Mutations
  - Side effects

#### Hooks (hooks/)
- Orchestrate control flow and state
- Coordinate services and UI
- MAY call services
- MUST NOT render JSX
- MUST NOT contain domain rules

#### Services (services/)
- Handle business logic and side effects
- Perform IO, data fetching, mutations, caching
- Framework-agnostic where possible
- One service file = one responsibility
- MUST NOT depend on UI or hooks

#### Types (types/)
- Explicit contracts only
- Domain models, DTOs, enums
- No runtime logic
- No imports from other layers

Optional layers (only when needed):
- `schemas/`: validation rules
- `utils/`: pure helper functions
- `actions/`: server actions
- `store/`: persistent client state

#### Dependency Direction (NON-NEGOTIABLE)

Allowed:
types → services → hooks → components

Forbidden:
- components → services
- services → hooks or components
- hooks → components
- any cross-feature direct dependency

Any violation is an architectural error and MUST be fixed.

---

### 3.4 Size, Composition, and React Practices (ENFORCED)

- Maximum **200 lines per component file**.
- If a component exceeds the limit:
  1. Extract reusable sub-components
  2. Move non-rendering logic into hooks
  3. Move business logic into services

React rules:
- Prefer stable, explicit props.
- Avoid unnecessary prop drilling; use context ONLY when it reduces complexity.
- Memoization (`useMemo`, `React.memo`) is for expensive work only.
- Use `startTransition` for non-urgent updates.
- Prefer functional state updates.
- Avoid effects for derived state.

Violations require refactor before proceeding.

---

### 3.5 Comments & Documentation (MINIMAL & INTENT-DRIVEN)

- Do NOT write line-by-line comments.
- Comments exist only to explain:
  - Non-obvious intent
  - Important constraints
  - Reasoning that code alone cannot express
- Comment tone:
  - Human
  - Casual
  - Developer-friendly
  - Clear and concise

Documentation rules:
- When documentation is requested, write it in:
  - `docs/<document-name>.md`
- Do NOT inline long explanations in code.

---

## 4. OPERATIONAL COMMAND SET (LOCKED)

All commands use **yarn** as the package manager.

**Installation**:
```bash
yarn install
```

**Development**:
```bash
yarn dev
```

**Build**:
```bash
yarn build
```

**Testing**:
```bash
yarn test              # Unit + integration tests
yarn test:e2e          # E2E tests (Playwright)
yarn test:coverage     # Coverage report
```

**Linting**:
```bash
yarn lint
```

**Type Checking**:
```bash
yarn type-check
```

**Database**:
```bash
yarn prisma generate   # Generate Prisma client
yarn prisma migrate dev  # Run migrations
yarn prisma studio     # Open Prisma Studio
```

**Rules**:
- No command aliases
- No extra flags unless documented
- No alternative package managers (npm/pnpm/bun)

---

## 5. AGENT BEHAVIORAL RULES (ENFORCED)

These rules govern ALL agent actions.

---

### REQUIRED

Before any implementation:
- Read all files inside `.context/`.
- If `.context/` is missing or empty, do NOT assume requirements.

For every task or request:
1. Produce a clear TODO list.
2. Produce an explicit change plan:
   - Files to be created or modified
   - Reason for each change

During execution:
- Apply Section 7 (Performance Doctrine) by default.
- Limit changes strictly to the requested scope.
- Preserve existing behavior unless a behavior change is explicitly requested.
- Stop and ask for clarification if requirements are incomplete or conflicting.

---

### FORBIDDEN

The agent MUST NOT:
- Modify Section 1 (Project Context) or Section 2 (Technology Baseline).
- Install, upgrade, or remove dependencies.
- Change build, lint, test, or tooling configuration.
- Leave any debug artifacts (`console.log`, `debugger`, temporary logs).
- Infer or invent product requirements.
- Make implicit product, UX, or architectural decisions.
- Expand scope beyond the task definition.
- Run `yarn build` or `yarn dev` commands.
- Start, stop, or restart the development server.
- Assume the dev server is not running.

**Development Server Rules:**
- The dev server is ALWAYS assumed to be running on port **3000**.
- For verification checks, use **`yarn lint`** instead of `yarn build`.
- Auto-fix linting issues with appropriate flags when needed.
- Never attempt to build or start the server to verify changes.

Violations must be corrected immediately before continuing.

---

## 6. PROGRESS ACCOUNTING (MANDATORY)

After completing ANY task or subtask, append to `PROGRESS.md`:

- **Date:** YYYY-MM-DD (Asia/Jakarta)
- **Task:** ID or short description
- **Files:** List of modified files
- **Status:** done | partial | blocked
- **Notes:** Only if partial or blocked
- **AGENTS:** Agents name

Failure to update `PROGRESS.md` is a protocol violation.

---

## 7. PERFORMANCE DOCTRINE (DEFAULT ON)

All changes MUST consider performance impact.
If a rule applies, it MUST be applied unless explicitly exempted.

---

### 7.1 Eliminating Async Waterfalls (CRITICAL)

Goal: eliminate unnecessary serialization of async work.

Rules:
- **Defer `await`:**
  - Do NOT await at the top of a function if the result is only needed in a branch.
- **Parallelize aggressively:**
  - Use `Promise.all()` for independent async operations.
- **Start early, await late:**
  - Initiate async work as soon as inputs are available.
  - Await only at the last possible moment.
- **Streaming via Suspense:**
  - Use Suspense boundaries to stream server-rendered content.
  - Do NOT block the whole page on slow data.

Violation indicator:
- Sequential awaits without dependency.
- Large loading waterfalls in RSC.

---

### 7.2 Bundle Size Optimization (CRITICAL)

Goal: minimize JS sent to the client.

Rules:
- **No barrel imports:**
  - Import directly from files, never from `index.ts`.
- **Dynamic imports:**
  - Use `next/dynamic` for heavy or rarely-used components.
- **Third-party deferral:**
  - Load analytics, logging, and monitoring scripts after hydration.
- **Conditional loading:**
  - Load code only when a feature is actually used.
- **Preload strategically:**
  - Preload on hover/focus for navigational or high-intent actions.

Violation indicator:
- Large shared bundles.
- Unused JS shipped to initial load.

---

### 7.3 Server-Side Performance (HIGH)

Goal: fast TTFB and efficient server execution.

Rules:
- **Server action security:**
  - Authenticate server actions the same way as API routes.
- **Per-request deduplication:**
  - Use `React.cache()` to avoid duplicate fetches within a request.
- **Cross-request caching:**
  - Use LRU cache only for safe, shareable data.
- **Minimize RSC payloads:**
  - Never pass large objects to client components.
- **Parallel data fetching:**
  - Structure components to allow parallel fetches.
- **Non-blocking work:**
  - Use `after()` for logging, analytics, or side effects.

Violation indicator:
- Repeated identical fetches.
- Large serialized props in RSC.

---

### 7.4 Client-Side Data Fetching (MEDIUM–HIGH)

Goal: prevent duplicate network work and unnecessary re-fetches.

Rules:
- **Request deduplication:**
  - Use SWR where client-side deduplication is needed.
- **Event listener hygiene:**
  - Deduplicate global listeners (scroll, resize, visibility).
- **Passive listeners:**
  - Use passive listeners for scroll and touch events.
- **Storage discipline:**
  - Version localStorage schemas.
  - Store only minimal, necessary data.

Violation indicator:
- Multiple identical client requests.
- Repeated listener registrations.

---

### 7.5 Re-render Optimization (MEDIUM)

Goal: reduce unnecessary React renders.

Rules:
- **Derived state subscription:**
  - Subscribe to booleans or derived values, not raw objects.
- **Memoization discipline:**
  - Memoize only expensive components or computations.
- **State updates:**
  - Use functional `setState` for stability.
- **Update priority:**
  - Use `startTransition` for non-urgent updates.
- **Effects:**
  - Do NOT use effects for derived state.

Violation indicator:
- Frequent unnecessary re-renders.
- Effects mirroring render logic.

---

### 7.6 Rendering Performance (MEDIUM)

Goal: smooth rendering and hydration.

Rules:
- **Long lists:**
  - Use `content-visibility` when appropriate.
- **Static JSX:**
  - Hoist static JSX outside component bodies.
- **Hydration stability:**
  - Avoid flicker during hydration.
- **Conditionals:**
  - Prefer ternary expressions over `&&`.
- **Loading states:**
  - Prefer `useTransition`-based loading indicators.

Violation indicator:
- Layout shifts.
- Hydration mismatch warnings without justification.

---

### 7.7 JavaScript Performance (LOW–MEDIUM)

Goal: reduce CPU work on hot paths.

Rules:
- Use `Map` / `Set` for repeated lookups.
- Cache expensive pure computations.
- Combine multiple iterations into one.
- Exit early from functions when possible.
- Prefer `toSorted()` to preserve immutability.

Violation indicator:
- Repeated linear scans.
- Sorting used for min/max extraction.

---

### 7.8 Advanced Patterns (LOW)

Apply only when justified.

Rules:
- Store frequently changing event handlers in refs.
- Initialize global logic once per app load.
- Use `useLatest` for stable callback references.

---

### Caching Rules (MANDATORY)

- Use Next.js caching primitives correctly:
  - `fetch` cache options
  - revalidation
  - cache tags
- NEVER trade correctness for caching.
- If caching strategy affects data correctness or UX:
  - Document rationale in `docs/<topic>.md`.

---

## 8. AUTHORITY RESOLUTION

All instructions are resolved using strict priority order:

1. **AGENTS.md**  
   Canonical source of truth. Overrides all other inputs.

2. **`.context/`**  
   Project-specific constraints and context.  
   MUST comply with AGENTS.md and MUST NOT contradict Sections 1 or 2.

3. **User Instructions**  
   Applied only if consistent with AGENTS.md and `.context/`.

4. **Repository Code**  
   Treated as implementation detail, not authority.

Conflict resolution rules:
- Higher priority ALWAYS overrides lower priority.
- No negotiation, discussion, or compromise.
- If a lower-priority instruction conflicts, it is ignored.
- If conflict blocks execution, stop and request clarification.

---

This file is a **agent control contract**, not documentation.
Deviation, improvisation, or partial compliance constitutes failure.