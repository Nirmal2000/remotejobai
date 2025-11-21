<!--
SYNC IMPACT REPORT
==================
Version Change: 1.1.0 → 2.0.0
Modified Principles:
  - Testing Philosophy: Redefined from "tests optional by default" to "tests mandatory for major features"
Added Sections: None
Removed Sections: None
Templates Status:
  ✅ plan-template.md - Reviewed, constitution check section already references testing
  ✅ spec-template.md - Reviewed, no updates required
  ✅ tasks-template.md - Already includes test task examples marked OPTIONAL; remains compatible
Follow-up TODOs: None
Rationale: MAJOR version bump (1.1.0 → 2.0.0) - Backward-incompatible change to testing policy. Previously tests were optional by default; now mandatory for all major features. This fundamentally changes development workflow and quality gates.
Previous Reports:
  Version Change: 1.0.0 → 1.1.0 (2025-01-21)
  Added Principle VI: Modular Code Organization
  Version Change: [NEW] → 1.0.0 (2025-01-21)
  Initial constitution with 5 core principles
-->

# RemoteJobAI Constitution

## Core Principles

### I. Version-Agnostic Dependencies

When installing, documenting, or communicating about npm packages, MUST NOT include version numbers or version constraints unless explicitly addressing a compatibility issue or security vulnerability. Package managers handle version resolution; specifications and communications focus on capabilities, not versions.

**Rationale**: Version numbers create noise in documentation, communication, and code reviews. The package.json lock files handle version pinning. Focusing on capabilities over versions improves readability and reduces maintenance burden.

### II. Next.js-First Architecture

All features MUST align with Next.js App Router conventions: server components by default, client components only when interactivity required, API routes in app/api/, React Server Actions for mutations.

**Rationale**: Next.js provides opinionated structure for performance and developer experience. Fighting the framework leads to complexity and maintenance issues. Embrace the platform.

### III. TypeScript Type Safety

All code MUST be fully typed with TypeScript. MUST NOT use `any` type except when interfacing with untyped third-party libraries (and MUST document why). Type errors MUST be resolved before committing.

**Rationale**: Type safety catches errors at compile time, improves IDE support, and serves as living documentation. The cost of typing is paid once; the benefits compound over time.

### IV. Minimal Dependencies

New dependencies MUST be justified. Before adding a dependency, consider: Can this be achieved with existing dependencies or minimal custom code? Does this dependency add significant value beyond its maintenance cost?

**Rationale**: Each dependency adds bundle size, security surface area, and maintenance burden. The npm ecosystem encourages over-reliance on packages. Prefer standard library and existing dependencies.

### V. User Story-Driven Development

Features MUST be broken into independent, testable user stories with clear priorities (P1, P2, P3). Each story MUST be deliverable as a standalone increment that provides value. Implementation follows priority order.

**Rationale**: User story decomposition enables incremental delivery, parallel development, and clear progress tracking. Independent stories reduce risk and enable validation at each step.

### VI. Modular Code Organization

Files MUST remain focused and concise. Single files MUST NOT exceed 300 lines of code (excluding comments and blank lines). When a file approaches this limit, extract related functionality into separate modules. MUST favor composition over monolithic implementations.

**Rationale**: Large files become difficult to navigate, test, and maintain. Modular organization improves code discoverability, enables parallel development, and reduces merge conflicts. Smaller, focused modules are easier to reason about and reuse.

## Development Standards

### Code Organization

- Follow Next.js conventions: `app/` for routes, `components/` for shared UI, `lib/` for utilities
- Collocate related code: feature-based organization over type-based when appropriate
- Use barrel exports (index.ts) sparingly; explicit imports preferred for tree-shaking

### Component Guidelines

- Server components by default; add 'use client' only when necessary
- Props interfaces MUST be explicitly typed and exported
- Avoid prop drilling beyond 2 levels; use composition or context
- Keep components focused: single responsibility principle

### Styling & UI

- Use Tailwind CSS with utility-first approach
- Extract complex utility combinations into reusable components, not @apply directives
- Maintain responsive design: mobile-first approach
- Follow accessibility standards: semantic HTML, ARIA labels where needed

## Quality & Testing

### Testing Philosophy

Tests are MANDATORY for all major features. Major features are defined as:

1. New user-facing functionality (new pages, forms, workflows, API endpoints)
2. Features involving data persistence or state management
3. Critical business logic, security, authentication, or payment processing
4. Complex algorithms, transformations, or calculations
5. Features listed as P1 or P2 priority in the specification

Minor features (UI tweaks, copy changes, styling adjustments, minor refactors) MAY omit tests if justified in implementation plan.

When tests are required:

- Write tests FIRST, ensure they FAIL, then implement (Test-Driven Development)
- Focus on integration tests over unit tests for Next.js features
- Test user journeys and acceptance criteria, not implementation details
- Each major feature MUST have test coverage matching its acceptance scenarios from spec
- Test files MUST be created before implementation begins and marked as failing
- Implementation is considered incomplete until all tests pass

Test organization:

- Unit tests: `tests/unit/` - For isolated logic, utilities, helpers
- Integration tests: `tests/integration/` - For user flows, API routes, database interactions
- E2E tests: `tests/e2e/` - For critical user journeys (optional, use sparingly)

### Code Quality

- Run `npm run lint` before committing; MUST pass without errors
- Run `npm run build` to verify TypeScript compilation; MUST succeed
- Address all TypeScript errors; MUST NOT suppress with @ts-ignore without documented justification
- Keep functions focused and readable; extract when function exceeds 50 lines

### Performance Standards

- Monitor bundle size: avoid unnecessary client-side JavaScript
- Use dynamic imports for heavy components not needed immediately
- Optimize images: use next/image for automatic optimization
- Leverage Next.js caching: understand and utilize fetch cache, React cache, and route cache

## Governance

### Amendment Process

1. Constitution changes MUST be proposed with clear rationale
2. Changes MUST follow semantic versioning:
   - MAJOR: Backward-incompatible principle changes or removals
   - MINOR: New principles or materially expanded guidance
   - PATCH: Clarifications, wording fixes, non-semantic refinements
3. Changes MUST include sync impact report documenting template updates required
4. All dependent templates MUST be updated before constitution change is considered complete

### Compliance & Review

- All pull requests MUST verify compliance with constitution principles
- Code reviews MUST reference specific principles when requesting changes
- Violations MUST be justified in implementation plan's Complexity Tracking section
- Constitution supersedes all other documentation in case of conflict

### Versioning Policy

- Constitution version MUST be updated with every amendment
- Amendments MUST update LAST_AMENDED_DATE to current date
- RATIFICATION_DATE remains constant after initial adoption
- Version history MUST be preserved in sync impact report comments

**Version**: 2.0.0 | **Ratified**: 2025-01-21 | **Last Amended**: 2025-01-21
