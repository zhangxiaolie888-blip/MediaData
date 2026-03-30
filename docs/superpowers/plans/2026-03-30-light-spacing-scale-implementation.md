# Light Theme, Spacing, and Control Scale Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the existing content monitoring prototype to feel lighter, roomier, and easier to click without changing its information architecture.

**Architecture:** Keep the implementation centered in the shared stylesheet so the visual update applies consistently across the existing layout and components. Only touch component code if a CSS-only change cannot reach the requested control sizing cleanly.

**Tech Stack:** Next.js, React, TypeScript, global CSS, ESLint

---

### Task 1: Adjust the global visual tokens

**Files:**
- Modify: `app/globals.css`

- [ ] Update root color, shadow, radius, and surface tokens to a brighter light theme.
- [ ] Increase layout-level spacing tokens through the existing class rules instead of introducing a new design system layer.

### Task 2: Loosen layout and card density

**Files:**
- Modify: `app/globals.css`

- [ ] Increase page shell gap and padding for the main two-column layout.
- [ ] Increase panel, section, card, grid, and list spacing to create more separation between modules and borders.
- [ ] Increase padding and radius on the dense card families, including metric, content, topic, report, settings, empty, and date/report cards.

### Task 3: Enlarge primary interactive controls

**Files:**
- Modify: `app/globals.css`

- [ ] Increase the size, padding, and emphasis of the main tab buttons.
- [ ] Increase the size and spacing of pill-style controls used by platform filters and view switches.
- [ ] Preserve responsive overflow behavior for horizontal control groups on narrow screens.

### Task 4: Verify the change set

**Files:**
- Modify: `app/globals.css`

- [ ] Review the final stylesheet for consistency and redundant declarations.
- [ ] Run `npm run lint` and confirm it succeeds.
- [ ] Report any remaining limitations, especially the lack of automated visual regression coverage.
