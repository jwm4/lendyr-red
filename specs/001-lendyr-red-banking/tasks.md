# Tasks: Lendyr Red Banking Web Application

**Input**: Design documents from `/specs/001-lendyr-red-banking/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Frontend-only web app**: `src/` at repository root
- Paths below assume structure from plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure needed by all user stories

- [x] T001 Create project directory structure per plan.md: src/{components,pages,services,data,utils,styles}, tests/{integration,unit}, public/
- [x] T002 Initialize Node.js project with package.json and npm install dependencies: react@18, react-dom@18, react-router-dom@6, vite@5
- [x] T003 [P] Create Vite configuration file vite.config.js with React plugin and test setup
- [x] T004 [P] Configure ESLint in .eslintrc.json with Airbnb or Standard config for code quality
- [x] T005 [P] Configure Prettier in .prettierrc for code formatting consistency
- [x] T006 [P] Create public/index.html with root div and Lendyr Red branding metadata
- [x] T007 Create src/main.jsx as application entry point importing App and rendering to DOM
- [x] T008 [P] Create src/styles/theme.css with CSS custom properties for red accent colors and neutral palette (60-30-10 rule)
- [x] T009 [P] Create src/styles/global.css with base styles, resets, and typography

**Checkpoint**: ✅ Project structure created, dependencies installed, can run `npm run dev`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T010 Create src/data/mockCustomers.js exporting array with 2 Customer objects (demo/demo123, sarah/test456) per data-model.md
- [ ] T011 Create src/data/mockAccounts.js exporting object mapping customerId to {checking, savings} accounts with initial balances per data-model.md
- [ ] T012 [P] Create src/utils/formatCurrency.js utility function returning "$1,234.56" format per service-contracts.md
- [ ] T013 [P] Create src/utils/validateAmount.js utility function checking positive number with max 2 decimals per service-contracts.md
- [ ] T014 [P] Create src/utils/roundToTwoDecimals.js utility function using Math.round to avoid floating-point errors per service-contracts.md
- [ ] T015 Create src/App.jsx root component with React Router setup (BrowserRouter, Routes, Route)
- [ ] T016 Add route configuration in src/App.jsx: "/" → LoginPage, "/dashboard" → DashboardPage
- [ ] T017 Add protected route logic in src/App.jsx: redirect to "/" if accessing /dashboard without authentication

**Checkpoint**: Foundation ready - mock data available, utilities created, routing configured. User story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Customer Login (Priority: P1) 🎯 MVP

**Goal**: Enable customers to authenticate and access their banking dashboard

**Independent Test**: Enter valid credentials (demo/demo123), verify redirect to dashboard and session persists on refresh

### Implementation for User Story 1

- [ ] T018 [P] [US1] Create src/services/AuthService.js with login(username, password) method per service-contracts.md
- [ ] T019 [P] [US1] Add logout() method to src/services/AuthService.js clearing localStorage
- [ ] T020 [P] [US1] Add getCurrentUser() method to src/services/AuthService.js retrieving customer from localStorage
- [ ] T021 [P] [US1] Add isAuthenticated() method to src/services/AuthService.js checking localStorage key
- [ ] T022 [US1] Create src/components/LoginForm.jsx with username/password inputs, submit button, error display using HTML5 validation
- [ ] T023 [US1] Add form submission handler in src/components/LoginForm.jsx calling AuthService.login and handling errors
- [ ] T024 [US1] Create src/components/LoginForm.module.css with form styling, input focus states, error message styles
- [ ] T025 [US1] Create src/pages/LoginPage.jsx importing LoginForm, adding Lendyr branding and red accent styling
- [ ] T026 [US1] Create src/pages/LoginPage.module.css with page layout, centered form, red branding elements
- [ ] T027 [US1] Update src/App.jsx to redirect authenticated users from "/" to "/dashboard" automatically
- [ ] T028 [US1] Add logout functionality by creating src/components/Header.jsx with logout button calling AuthService.logout()
- [ ] T029 [US1] Create src/components/Header.module.css with header styling, logout button with red accent

**Checkpoint**: User Story 1 complete. Users can log in with demo credentials, see dashboard (empty for now), and log out. Session persists on refresh.

---

## Phase 4: User Story 2 - View Account Balances (Priority: P2)

**Goal**: Display checking and savings account balances with proper currency formatting

**Independent Test**: Log in and verify checking and savings balances display as "$X,XXX.XX" with clear labels and account numbers

### Implementation for User Story 2

- [ ] T030 [P] [US2] Create src/services/AccountService.js with getAccounts(customerId) method per service-contracts.md
- [ ] T031 [P] [US2] Add getBalance(accountId) method to src/services/AccountService.js reading from localStorage or mock data
- [ ] T032 [P] [US2] Add updateBalance(accountId, newBalance) method to src/services/AccountService.js for future transfer use
- [ ] T033 [US2] Create src/components/AccountCard.jsx displaying account type, balance (using formatCurrency), and masked account number
- [ ] T034 [US2] Create src/components/AccountCard.module.css with card styling, balance emphasis, red accent for account type labels
- [ ] T035 [US2] Create src/pages/DashboardPage.jsx calling AccountService.getAccounts on mount and rendering two AccountCard components
- [ ] T036 [US2] Create src/pages/DashboardPage.module.css with dashboard layout, grid/flex for account cards, responsive design
- [ ] T037 [US2] Add Header component to src/pages/DashboardPage.jsx with customer name greeting and logout button
- [ ] T038 [US2] Handle loading state in src/pages/DashboardPage.jsx showing spinner or skeleton while accounts load
- [ ] T039 [US2] Handle error state in src/pages/DashboardPage.jsx displaying user-friendly error message if accounts fail to load

**Checkpoint**: User Stories 1 AND 2 complete. Users can log in and immediately see their checking and savings balances with proper formatting.

---

## Phase 5: User Story 3 - Transfer Money Between Accounts (Priority: P3)

**Goal**: Enable customers to transfer funds between checking and savings with validation

**Independent Test**: Log in, transfer $100 from checking to savings, verify balances update correctly and confirmation appears

### Implementation for User Story 3

- [ ] T040 [P] [US3] Create src/services/TransferService.js with validateTransfer(fromId, toId, amount, accounts) method per service-contracts.md
- [ ] T041 [P] [US3] Add executeTransfer(fromId, toId, amount) method to src/services/TransferService.js updating both account balances in localStorage
- [ ] T042 [US3] Create src/components/TransferForm.jsx with from/to account dropdowns, amount input, submit button
- [ ] T043 [US3] Add form validation in src/components/TransferForm.jsx: positive amount, different accounts, HTML5 required fields
- [ ] T044 [US3] Add form submission handler in src/components/TransferForm.jsx calling TransferService.validateTransfer then executeTransfer
- [ ] T045 [US3] Create src/components/TransferForm.module.css with form styling, dropdown styling, red submit button, error message styles
- [ ] T046 [US3] Create src/components/SuccessMessage.jsx reusable component displaying transfer confirmation with amount and accounts
- [ ] T047 [US3] Create src/components/SuccessMessage.module.css with success message styling, green checkmark or icon, dismissable
- [ ] T048 [US3] Create src/components/ErrorMessage.jsx reusable component displaying validation errors from TransferService
- [ ] T049 [US3] Create src/components/ErrorMessage.module.css with error message styling, red accent, clear visibility
- [ ] T050 [US3] Add TransferForm component to src/pages/DashboardPage.jsx below account cards or in modal/expandable section
- [ ] T051 [US3] Add transfer success handler in src/pages/DashboardPage.jsx to refresh account balances after successful transfer
- [ ] T052 [US3] Add transfer error handler in src/pages/DashboardPage.jsx to display ErrorMessage component with validation errors
- [ ] T053 [US3] Handle edge cases in src/components/TransferForm.jsx: $0.00 amount, negative amount, same account selection, non-numeric input
- [ ] T054 [US3] Add insufficient funds error handling in TransferForm displaying clear message when source balance too low
- [ ] T055 [US3] Update DashboardPage to show loading state during transfer execution and disable form during processing

**Checkpoint**: All user stories complete. Users can log in, view balances, and transfer money with full validation and error handling.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final quality checks

- [ ] T056 [P] Add responsive design media queries to all CSS modules for mobile, tablet, desktop viewports
- [ ] T057 [P] Add ARIA labels and semantic HTML across all components for WCAG 2.1 AA accessibility
- [ ] T058 [P] Add keyboard navigation support: tab order, Enter to submit forms, Escape to close modals/messages
- [ ] T059 [P] Verify color contrast ratios for red accents meet 4.5:1 standard for text, adjust if needed
- [ ] T060 [P] Add focus indicators (visible outline) to all interactive elements (buttons, inputs, links)
- [ ] T061 [P] Create README.md with project overview, setup instructions, demo credentials, and security disclaimers per quickstart.md
- [ ] T062 [P] Add inline code comments explaining demonstrated principles (Context API, component composition, validation patterns)
- [ ] T063 [P] Verify all currency values use formatCurrency consistently across all components
- [ ] T064 [P] Test browser refresh behavior: verify session persists, verify logout clears session properly
- [ ] T065 [P] Test edge cases from spec.md: large amounts formatting, multiple tabs, unauthenticated access redirects
- [ ] T066 Run npm run build to create production build and verify no build errors or warnings
- [ ] T067 Run npm run preview to test production build locally and verify all features work identically
- [ ] T068 Review quickstart.md test scenarios and manually verify each acceptance scenario passes

**Checkpoint**: Application polished, accessible, documented, and production-ready for demo purposes.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Foundational - No dependencies on other stories
- **User Story 2 (P2)**: Depends on Foundational - Requires User Story 1 complete for authentication to work
- **User Story 3 (P3)**: Depends on Foundational - Requires User Stories 1 and 2 for login and account display

**Note**: While US2 and US3 technically depend on US1 for authentication, they can be developed in parallel if using mock authenticated state during development.

### Within Each User Story

- Services before components (AuthService before LoginForm)
- Components before pages (LoginForm before LoginPage)
- Utility functions can be created in parallel with services
- CSS modules created alongside their components
- Error handling and edge cases after core functionality

### Parallel Opportunities

**Phase 1 (Setup)**: Tasks T003, T004, T005, T006, T008, T009 can all run in parallel (different files)

**Phase 2 (Foundational)**: Tasks T012, T013, T014 can run in parallel (utility functions in different files)

**Phase 3 (User Story 1)**: Tasks T018, T019, T020, T021 can run in parallel (different methods, same file - if using good merge practices)

**Phase 4 (User Story 2)**: Tasks T030, T031, T032 can run in parallel (different methods in AccountService)

**Phase 5 (User Story 3)**: Tasks T040, T041 can run in parallel (different methods in TransferService)

**Phase 6 (Polish)**: Tasks T056-T065 can all run in parallel (cross-cutting concerns, different files/aspects)

---

## Parallel Execution Example: User Story 1

```bash
# Services can be developed in parallel with UI components:
# Developer A:
Task: "Create src/services/AuthService.js with all methods (T018-T021)"

# Developer B (simultaneously):
Task: "Create src/components/LoginForm.jsx with form UI (T022-T024)"

# Then both integrate:
Task: "Connect LoginForm to AuthService (already done in T023)"
```

---

## Parallel Execution Example: User Story 3

```bash
# Service, success component, and error component in parallel:
Task: "Create src/services/TransferService.js (T040-T041)"
Task: "Create src/components/SuccessMessage.jsx (T046-T047)"
Task: "Create src/components/ErrorMessage.jsx (T048-T049)"

# Then create form that uses all three:
Task: "Create src/components/TransferForm.jsx (T042-T045)"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test login, logout, session persistence
5. Deploy/demo if ready

**MVP Deliverable**: Functional login system with session management, demonstrates authentication patterns.

---

### Incremental Delivery (Recommended)

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test login independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test account viewing independently → Deploy/Demo
4. Add User Story 3 → Test transfers independently → Deploy/Demo
5. Add Polish → Final quality improvements → Deploy/Demo

**Value**: Each phase adds user-visible functionality, can stop at any checkpoint with working software.

---

### Parallel Team Strategy

With multiple developers:

1. **Team completes Setup + Foundational together** (critical path)
2. **Once Foundational is done, split by user story**:
   - Developer A: User Story 1 (T018-T029)
   - Developer B: User Story 2 (T030-T039)
   - Developer C: User Story 3 (T040-T055)
3. **Stories integrate naturally** through shared services (AuthService, AccountService)
4. **Polish phase in parallel** (T056-T068)

**Coordination Points**:
- AuthService must be complete before US2 and US3 can test login flow
- AccountService created in US2 is used by US3 for balance updates
- Use feature branches: `feat/us1-login`, `feat/us2-balances`, `feat/us3-transfers`

---

## Task Execution Notes

### File Organization
- One component per file (LoginForm.jsx, AccountCard.jsx, etc.)
- CSS Modules use same base name (LoginForm.module.css for LoginForm.jsx)
- Services are standalone modules (AuthService.js, AccountService.js)
- Mock data files are data-only exports (no logic in mockCustomers.js)

### Code Quality
- Use ESLint and Prettier (configured in Phase 1)
- Write meaningful comments explaining "why" not "what"
- Follow React best practices: functional components, hooks, prop validation
- Use destructuring for props and state
- Keep components small (< 150 lines where possible)

### Testing Strategy
**Note**: No automated tests explicitly requested in spec, so no test tasks generated. For manual testing:
- Follow quickstart.md test scenarios after each user story completion
- Test edge cases listed in spec.md (zero amounts, invalid credentials, etc.)
- Verify accessibility with keyboard navigation
- Test in multiple browsers (Chrome, Firefox, Safari, Edge)

### Git Workflow
- Commit after completing each task or logical group
- Use descriptive commit messages: "feat(US1): add AuthService login method (T018)"
- Create checkpoints at end of each phase
- Feature branches recommended for parallel development

### Common Pitfalls to Avoid
- Don't start user stories before Foundational phase complete
- Don't hardcode values that should be in mock data files
- Don't forget to use formatCurrency for all dollar amounts
- Don't mix business logic into UI components (keep in services)
- Don't skip accessibility attributes (ARIA labels, semantic HTML)
- Remember to handle loading and error states in all pages

---

## Notes

- **[P] tasks** = different files or independent methods, can be parallelized
- **[Story] labels** = map tasks to user stories for traceability (US1, US2, US3)
- **Each user story is independently testable** using acceptance scenarios from spec.md
- **No automated tests** generated (not requested in spec - manual testing via quickstart.md)
- **Commit frequently** after each task or logical group
- **Stop at any checkpoint** to validate story independence
- **Refer to service-contracts.md** for exact method signatures and behavior
- **Refer to data-model.md** for entity structure and validation rules
- **Refer to quickstart.md** for step-by-step testing instructions
