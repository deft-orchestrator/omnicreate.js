# Checklist Perbaikan Teknis - omnicreate.js

## ✅ Prioritas 1: Kritis (Timeline: 1-3 hari)
**Kriteria:** Security vulnerabilities, critical bugs, production blockers

- [ ] [SECURITY] **Setup Build & Dependencies:** Introduce a build tool (like Vite) and declare all implicit dependencies in `package.json`. This is critical for running `npm audit` and securing the supply chain.
- [ ] [BUG] **Fix Inefficient Render Loop:** Modify the `Project._loop` method to only request a new frame when animations are actively running or state has changed. This prevents constant CPU usage.
- [ ] [CRITICAL] **Establish Testing Foundation:** Install and configure a testing framework (e.g., Vitest or Jest). Write the first critical unit test for a core piece of logic (e.g., `Animation.update`).
- [ ] [SECURITY] **Sanitize Text Input:** Add a basic sanitization step for the `content` property in `TextElement` to mitigate potential XSS risks when rendering user-provided strings.

**Definition of Done untuk Priority 1:**
- [ ] A build command (`npm run build`) successfully bundles the code.
- [ ] `npm audit` runs without errors.
- [ ] The animation loop is verifiably idle when no animations are playing.
- [ ] A test command (`npm run test`) successfully executes at least one passing test.
- [ ] Peer review completed for these foundational changes.

## ✅ Prioritas 2: Fondasi (Timeline: 1-2 minggu)
**Kriteria:** Architecture improvements, significant refactoring, infrastructure

- [ ] [ARCH] **Unify Positioning API:** Refactor the `'center'` positioning logic to be consistent across all elements. Create a centralized utility function to handle this.
- [ ] [REFACTOR] **Eliminate Magic Strings:** Replace all "magic strings" (`'rect'`, `'circle'`, `'center'`) with exported constants (e.g., `ShapeType.RECT`) to prevent typos and improve maintainability.
- [ ] [TEST] **Increase Test Coverage to 70%:** Write unit tests for all core logic, including the animation queue in `Element.js`, `AnimationManager`, and the render methods of each element.
- [ ] [PERF] **Implement Easing Functions:** Enhance `AnimationManager` to support non-linear easing functions to improve the library's animation quality.
- [ ] [ARCH] **Make Animation Queue Robust:** Refactor the `_isProcessingQueue` logic in `Element.js` to be more resilient, potentially using a state machine to prevent the queue from getting stuck.

**Definition of Done untuk Priority 2:**
- [ ] API for positioning is consistent and documented.
- [ ] No magic strings remain in the element logic.
- [ ] Test coverage for core modules meets or exceeds 70%.
- [ ] At least three easing functions are implemented and testable.
- [ ] CI/CD pipeline is updated with build and test steps.

## ✅ Prioritas 3: Peningkatan (Timeline: 1-4 minggu)
**Kriteria:** Code quality improvements, developer experience, documentation

- [ ] [DX] **Setup Linter & Formatter:** Integrate ESLint and Prettier with pre-commit hooks (using Husky) to enforce a consistent code style automatically.
- [ ] [DOCS] **Create Comprehensive README.md:** Write a `README.md` file with a project description, installation guide, a clear "Getting Started" example, and basic API usage.
- [ ] [DOCS] **Add JSDoc/TSDoc to Public APIs:** Document all public classes, methods, and their parameters to enable IDE intelligence and generate documentation.
- [ ] [REFACTOR] **Refactor Shape Rendering:** Use a Strategy Pattern or a function map in `ShapeElement` to replace the `if/else` block, making it easier to add new shapes.
- [ ] [DX] **Improve Error Handling:** Provide more descriptive error messages, especially for animation failures or invalid configuration options.
- [ ] [DOCS] **Create Example Gallery:** Update `index.html` to serve as a proper showcase or example gallery for the library's features, beyond the single test case.

**Definition of Done untuk Priority 3:**
- [ ] Codebase is fully compliant with new ESLint rules.
- [ ] README provides enough information for a new developer to start in under 15 minutes.
- [ ] All public APIs are documented.
- [ ] Code review standards are updated to include documentation and style checks.

## Progress Tracking
- **Priority 1:** ⬜ 0/4 completed (Target: [Date])
- **Priority 2:** ⬜ 0/5 completed (Target: [Date])
- **Priority 3:** ⬜ 0/6 completed (Target: [Date])

## Notes & Dependencies
- **Blocker:** The lack of a testing framework is the biggest blocker; addressing P1 items is essential before other refactoring can be done safely.
- **Resources:** This work can likely be done by a single developer, but requires dedicated focus.
- **Risk Mitigation:** Increasing test coverage (P2) is the primary strategy to mitigate the risk of introducing regressions during refactoring.
