# Tasks: Multi-Page Navigation with Account Details and Transactions

**Feature Branch**: `002-lets-have-separate`
**Input**: Design documents from `/Users/bmurdock/specs/002-lets-have-separate/`
**Prerequisites**: plan.md, spec.md, data-model.md, service-contracts.md, research.md, quickstart.md

**Tests**: Not requested in feature specification - manual testing only

**Organization**: Tasks are grouped by user story (P1-P4) to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- All file paths are absolute or relative to `/Users/bmurdock/claude-code/lendyr-red/`

## Path Conventions
- React components: `src/components/`
- Page components: `src/pages/`
- Services: `src/services/`
- Styles: CSS Modules co-located with components (`.module.css`)
- App routing: `src/App.jsx`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify project setup and ensure React Router 6 is ready

- [x] T001 Verify React Router 6 is installed in package.json (should already be present)
- [x] T002 [P] Review existing routing configuration in `src/App.jsx` to understand current structure
- [x] T003 [P] Review existing authentication flow in `src/services/AuthService.js` and `src/components/ProtectedRoute.jsx`

**Checkpoint**: Environment verified - ready to begin foundational work

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core routing infrastructure and layout that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create shared Layout component structure in `src/components/Layout.jsx` (wrapper for Header + Navigation + page content)
- [x] T005 Create Layout component styles in `src/components/Layout.module.css` (dark theme, grid layout)
- [x] T006 Update `src/App.jsx` to define new route structure with Layout wrapper:
  - `/overview` route (placeholder, will be implemented in US2)
  - `/accounts/:accountType` route (placeholder, will be implemented in US3)
  - `/transfers` route (placeholder, will be implemented in US4)
  - All routes wrapped with ProtectedRoute and Layout components
  - Redirect `/` to `/overview` after login

**Checkpoint**: Foundation ready - routing structure in place, user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Navigation System (Priority: P1) 🎯 MVP

**Goal**: Provide persistent navigation menu visible on all authenticated pages with active link highlighting

**Independent Test**: Log in and click navigation links to verify all pages load correctly and the active page is visually indicated. Verify browser back/forward buttons work.

**Acceptance Criteria**:
- Navigation menu visible on all authenticated pages
- Links to Account Overview, Account Details (checking), Account Details (savings), and Transfers
- Currently active page visually highlighted
- Client-side navigation without full page reloads
- Browser back/forward buttons work correctly

### Implementation for User Story 1

- [x] T007 [P] [US1] Create Navigation component in `src/components/Navigation.jsx`:
  - Import NavLink from react-router-dom
  - Create navigation links: Overview (/overview), Checking (/accounts/checking), Savings (/accounts/savings), Transfers (/transfers)
  - Use NavLink component with className callback for active state
  - Implement responsive design (horizontal on desktop, consider hamburger for mobile)
  - Add ARIA labels for accessibility

- [x] T008 [P] [US1] Create Navigation component styles in `src/components/Navigation.module.css`:
  - Dark theme background (matching existing theme)
  - Horizontal layout with flexbox
  - Active link styling with red accent color (#E63946)
  - Hover effects with glow
  - Responsive breakpoints (mobile: 320px, tablet: 768px, desktop: 1200px+)
  - Consistent with existing Header and AccountCard styling

- [x] T009 [US1] Integrate Navigation component into Layout component (`src/components/Layout.jsx`):
  - Import Navigation component
  - Add Navigation between Header and main content area
  - Ensure Navigation persists across all pages

- [x] T010 [US1] Update Layout styles (`src/components/Layout.module.css`) to accommodate Navigation:
  - Grid layout: Header → Navigation → Main Content
  - Proper spacing and borders
  - Dark theme consistency

- [x] T011 [US1] Manual validation of User Story 1:
  - Log in and verify navigation menu appears
  - Click each link and verify URL changes without full page reload
  - Verify active link is highlighted
  - Test browser back/forward buttons
  - Test on mobile width (320px), tablet (768px), and desktop (1200px+)
  - Test keyboard navigation (Tab key through links)

**Checkpoint**: Navigation System complete - Users can navigate between pages with visual feedback. This is the MVP baseline.

---

## Phase 4: User Story 2 - Account Overview Page (Priority: P2)

**Goal**: Display high-level summary of all customer accounts in one place

**Independent Test**: Navigate to /overview and verify both checking and savings accounts are displayed with current balances. Click an account to navigate to details.

**Acceptance Criteria**:
- Account Overview page shows all accounts (checking and savings)
- Each account displays type, masked account number, and current balance
- Accounts displayed in consistent, organized layout
- Clicking account navigates to Account Details page

### Implementation for User Story 2

- [x] T012 [P] [US2] Create AccountOverviewPage component in `src/pages/AccountOverviewPage.jsx`:
  - Import AuthService and AccountService
  - Use useState/useEffect to load customer accounts
  - Display AccountCard components for each account (reuse existing component)
  - Add click handler to navigate to `/accounts/{accountType}` using useNavigate hook
  - Handle loading state
  - Handle empty state (no accounts)
  - Add welcome message with customer name

- [x] T013 [P] [US2] Create AccountOverviewPage styles in `src/pages/AccountOverviewPage.module.css`:
  - Dark theme background (consistent with LoginPage and DashboardPage)
  - Grid layout for account cards
  - Responsive layout (single column on mobile, 2 columns on desktop)
  - Welcome message styling with gradient text effect
  - Proper spacing and padding

- [x] T014 [US2] Update AccountCard component (`src/components/AccountCard.jsx`) to support navigation:
  - Add optional onClick prop
  - Add cursor pointer and hover effect when onClick is provided
  - Make entire card clickable (not just balance)
  - Maintain existing dark theme styling

- [x] T015 [US2] Update AccountCard styles (`src/components/AccountCard.module.css`) for clickable state:
  - Add hover state with elevated shadow and scale transform
  - Add cursor: pointer when clickable
  - Enhance glow effect on hover
  - Maintain accessibility (focus states)

- [x] T016 [US2] Update App.jsx route for `/overview`:
  - Replace placeholder with AccountOverviewPage component
  - Ensure route is wrapped with ProtectedRoute and Layout

- [x] T017 [US2] Manual validation of User Story 2:
  - Navigate to /overview after login
  - Verify both checking and savings accounts are displayed
  - Verify balances are correct
  - Click on checking account card → verify navigation to /accounts/checking
  - Click on savings account card → verify navigation to /accounts/savings
  - Test responsive layout on mobile, tablet, and desktop
  - Verify navigation menu still highlights "Overview" as active

**Checkpoint**: Account Overview complete - Users can see all their accounts and navigate to details

---

## Phase 5: User Story 3 - Account Details with Transaction History (Priority: P3)

**Goal**: Display detailed account information and recent transaction history for a selected account

**Independent Test**: Navigate to /accounts/checking and verify account details and 15-20 demo transactions are displayed. Switch to /accounts/savings and verify different transactions.

**Acceptance Criteria**:
- Account Details page shows account name, number, and current balance
- Page displays list of recent transactions (15-20 transactions)
- Each transaction shows date, description, amount, and resulting balance
- Transactions ordered by date (newest first)
- Switching between checking and savings shows account-specific transactions
- Demo transactions are generated on first load and persisted in localStorage

### Implementation for User Story 3

- [x] T018 [P] [US3] Create TransactionService in `src/services/TransactionService.js`:
  - Implement `generateDemoTransactions(customerId, accountId)` method:
    - Create 15-20 realistic transactions per service-contracts.md specification
    - Use transaction templates (groceries, salary, utilities, rent, gas, dining, online purchase, transfer, ATM)
    - Generate dates spanning past 90 days
    - Calculate running balance chronologically (oldest to newest)
    - Ensure final transaction balance matches current account balance
    - Return transactions sorted newest first
    - Store in localStorage under key `lendyr_transactions[accountId]`
  - Implement `getTransactions(accountId)` method:
    - Read from localStorage key `lendyr_transactions`
    - Return transactions for specific accountId
    - Return empty array if none exist
    - Handle localStorage unavailable gracefully
  - Implement `addTransaction(accountId, transactionData)` method:
    - Generate unique transaction ID (format: `txn-{timestamp}-{random}`)
    - Validate required fields (date, description, amount, type, balance)
    - Validate type/amount consistency (debit = negative, credit = positive)
    - Add transaction to localStorage
    - Maintain chronological sort (newest first)
    - Return created transaction object
  - Implement `initializeTransactions(customerId)` method:
    - Load all customer accounts via AccountService
    - Generate demo transactions for each account if not already present
    - Return object with accountId keys mapping to transaction arrays
  - Add comprehensive error handling per service-contracts.md

- [x] T019 [P] [US3] Create TransactionList component in `src/components/TransactionList.jsx`:
  - Accept transactions array as prop
  - Map transactions to individual TransactionItem components
  - Display transaction date (formatted), description, amount, and balance
  - Format amounts with currency ($) and proper sign (- for debits, + for credits)
  - Color-code amounts (red for debits, green for credits)
  - Handle empty state ("No transactions yet")
  - Use semantic HTML (table or list with proper structure)
  - Add ARIA labels for accessibility

- [x] T020 [P] [US3] Create TransactionList styles in `src/components/TransactionList.module.css`:
  - Dark theme styling (consistent with existing components)
  - Table/list layout with proper spacing
  - Alternating row colors for readability
  - Debit amounts in red (#E63946)
  - Credit amounts in green (#52B788 or similar)
  - Responsive design (stack on mobile, table on desktop)
  - Monospace font for amounts and balances
  - Hover effects on rows

- [x] T021 [P] [US3] Create AccountDetailsPage component in `src/pages/AccountDetailsPage.jsx`:
  - Import useParams to get accountType from URL
  - Import AuthService, AccountService, and TransactionService
  - Use useState for account, transactions, and loading state
  - Use useEffect to load account and transactions:
    - Get customerId from AuthService
    - Get accounts from AccountService
    - Find account matching accountType parameter
    - Call TransactionService.getTransactions(accountId)
    - If empty array, call TransactionService.generateDemoTransactions(customerId, accountId)
    - Set transactions state
  - Display account information (name, masked number, balance)
  - Render TransactionList component with transactions
  - Handle loading state
  - Handle error state (account not found, invalid accountType)
  - Add breadcrumb or back link to overview

- [x] T022 [P] [US3] Create AccountDetailsPage styles in `src/pages/AccountDetailsPage.module.css`:
  - Dark theme background (consistent with other pages)
  - Account summary section at top with gradient styling
  - Balance display with large gradient text
  - Transaction section below
  - Proper spacing and hierarchy
  - Responsive layout
  - Loading and error state styling

- [x] T023 [US3] Update App.jsx route for `/accounts/:accountType`:
  - Replace placeholder with AccountDetailsPage component
  - Ensure route is wrapped with ProtectedRoute and Layout
  - Verify :accountType parameter is passed correctly

- [x] T024 [US3] Manual validation of User Story 3:
  - Navigate to /accounts/checking
  - Verify account information is displayed (name, number, balance)
  - Verify 15-20 transactions are displayed
  - Verify transactions have date, description, amount, balance
  - Verify amounts are color-coded (red for debits, green for credits)
  - Verify newest transaction is at the top
  - Verify running balance is calculated correctly
  - Refresh page → verify same transactions persist (localStorage)
  - Navigate to /accounts/savings
  - Verify different transactions are displayed for savings account
  - Clear localStorage (`localStorage.removeItem('lendyr_transactions')`) → refresh → verify new transactions are generated
  - Test responsive layout on mobile, tablet, and desktop
  - Verify navigation menu highlights appropriate account link

**Checkpoint**: Account Details with Transactions complete - Users can view detailed transaction history for each account

---

## Phase 6: User Story 4 - Dedicated Transfers Page (Priority: P4)

**Goal**: Provide dedicated page for performing money transfers between accounts, creating transaction records

**Independent Test**: Navigate to /transfers, complete a transfer from checking to savings, then verify new transaction records appear in both account transaction histories.

**Acceptance Criteria**:
- Transfers page shows transfer form with source, destination, and amount fields
- Completing transfer shows success confirmation and updated balances
- Transfer creates debit transaction in source account
- Transfer creates credit transaction in destination account
- Both transactions appear in respective account transaction histories
- Error handling for insufficient funds without losing form input

### Implementation for User Story 4

- [x] T025 [P] [US4] Create TransfersPage component in `src/pages/TransfersPage.jsx`:
  - Import TransferForm component (existing)
  - Import SuccessMessage and ErrorMessage components (existing)
  - Add page header ("Transfer Funds")
  - Render TransferForm component
  - Handle transfer success state
  - Add link to view account details after successful transfer
  - Use existing dark theme styling

- [x] T026 [P] [US4] Create TransfersPage styles in `src/pages/TransfersPage.module.css`:
  - Dark theme background (consistent with other pages)
  - Centered layout with max-width container
  - Page header with gradient text effect
  - Proper spacing around TransferForm
  - Success message styling with link to account details
  - Responsive layout

- [x] T027 [US4] Update TransferService (`src/services/TransferService.js`) to create transaction records:
  - Import TransactionService
  - After successful balance update in executeTransfer():
    - Get updated source account balance
    - Get updated destination account balance
    - Create debit transaction for source account via `TransactionService.addTransaction()`:
      - date: new Date().toISOString()
      - description: `Transfer to ${destinationAccount}`
      - amount: -amount (negative)
      - type: 'debit'
      - balance: updatedSourceBalance
      - category: 'transfer'
    - Create credit transaction for destination account via `TransactionService.addTransaction()`:
      - date: new Date().toISOString()
      - description: `Transfer from ${sourceAccount}`
      - amount: amount (positive)
      - type: 'credit'
      - balance: updatedDestinationBalance
      - category: 'transfer'
  - Add error handling for transaction creation (log error but don't fail transfer)
  - Maintain existing transfer validation and balance update logic

- [x] T028 [US4] Update App.jsx route for `/transfers`:
  - Replace placeholder with TransfersPage component
  - Ensure route is wrapped with ProtectedRoute and Layout

- [x] T029 [US4] Manual validation of User Story 4:
  - Navigate to /transfers
  - Verify transfer form is displayed
  - Complete transfer: Checking → Savings, $100
  - Verify success message appears
  - Verify balances are updated
  - Navigate to /accounts/checking
  - Verify new transaction at top: "Transfer to Savings" -$100.00
  - Verify transaction balance matches updated account balance
  - Navigate to /accounts/savings
  - Verify new transaction at top: "Transfer from Checking" +$100.00
  - Verify transaction balance matches updated account balance
  - Test error case: Transfer more than available balance
  - Verify error message appears without losing form input
  - Verify navigation menu highlights "Transfers" as active

**Checkpoint**: Dedicated Transfers Page complete - Users can perform transfers that create transaction records

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting multiple user stories

- [ ] T030 [P] [Polish] Add loading states to all page components with spinner or skeleton
- [ ] T031 [P] [Polish] Add error boundaries to catch React errors gracefully
- [ ] T032 [P] [Polish] Verify all navigation transitions are smooth (no flicker)
- [ ] T033 [P] [Polish] Verify all pages maintain scroll position correctly
- [ ] T034 [P] [Polish] Add 404 page for invalid routes (e.g., `/accounts/invalid`)
- [ ] T035 [P] [Polish] Verify accessibility with keyboard navigation (Tab, Enter, Escape)
- [ ] T036 [P] [Polish] Verify screen reader compatibility (ARIA labels, semantic HTML)
- [ ] T037 [P] [Polish] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] T038 [P] [Polish] Test responsive design at breakpoints: 320px, 768px, 1024px, 1200px
- [ ] T039 [P] [Polish] Add PropTypes validation to all new components
- [x] T040 [P] [Polish] Run `npm run lint` and fix all warnings
- [x] T041 [P] [Polish] Run `npm run build` and verify production build succeeds
- [ ] T042 [Polish] Run quickstart.md validation checklist (functional, responsive, accessibility)
- [ ] T043 [Polish] Update main README.md with new feature information (navigation, pages, transactions)
- [ ] T044 [Polish] Create demo video or screenshots for stakeholder presentation

**Checkpoint**: Feature complete and polished - Ready for final review and merge

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion, can run in parallel with US1 (but builds on navigation)
- **User Story 3 (Phase 5)**: Depends on Foundational completion, can run in parallel with US1/US2
- **User Story 4 (Phase 6)**: Depends on User Story 3 completion (needs TransactionService)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### Recommended Sequential Order (Single Developer)

1. Phase 1: Setup (T001-T003)
2. Phase 2: Foundational (T004-T006) ⚠️ BLOCKS ALL USER STORIES
3. Phase 3: User Story 1 - Navigation (T007-T011) 🎯 MVP CHECKPOINT
4. Phase 4: User Story 2 - Account Overview (T012-T017)
5. Phase 5: User Story 3 - Account Details (T018-T024)
6. Phase 6: User Story 4 - Dedicated Transfers (T025-T029)
7. Phase 7: Polish (T030-T044)

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories ✅ MVP
- **User Story 2 (P2)**: Can start after Foundational - Builds on navigation but independently testable
- **User Story 3 (P3)**: Can start after Foundational - Builds on navigation but independently testable
- **User Story 4 (P4)**: DEPENDS on User Story 3 (needs TransactionService) - Cannot run in parallel

### Within Each User Story

**User Story 1 (Navigation)**:
1. Navigation component + styles (T007, T008) in parallel
2. Then integrate into Layout (T009, T010) sequentially
3. Then manual validation (T011)

**User Story 2 (Account Overview)**:
1. AccountOverviewPage + styles (T012, T013) in parallel
2. AccountCard updates + styles (T014, T015) in parallel
3. Then route update (T016)
4. Then manual validation (T017)

**User Story 3 (Account Details)**:
1. TransactionService + TransactionList + styles + AccountDetailsPage + styles (T018, T019, T020, T021, T022) all in parallel
2. Then route update (T023)
3. Then manual validation (T024)

**User Story 4 (Dedicated Transfers)**:
1. TransfersPage + styles (T025, T026) in parallel
2. Then TransferService update (T027) - depends on TransactionService from US3
3. Then route update (T028)
4. Then manual validation (T029)

### Parallel Opportunities

- **Setup**: T001, T002, T003 can all run in parallel
- **Foundational**: T004, T005 can run in parallel, then T006 depends on T004
- **User Story 1**: T007, T008 can run in parallel
- **User Story 2**: T012 + T013 can run in parallel, T014 + T015 can run in parallel
- **User Story 3**: T018, T019, T020, T021, T022 can all run in parallel (different files)
- **User Story 4**: T025, T026 can run in parallel
- **Polish**: All tasks (T030-T041) can run in parallel

---

## Parallel Example: User Story 3 (Account Details)

```bash
# Launch all implementation tasks for User Story 3 together:
Task: "Create TransactionService in src/services/TransactionService.js"
Task: "Create TransactionList component in src/components/TransactionList.jsx"
Task: "Create TransactionList styles in src/components/TransactionList.module.css"
Task: "Create AccountDetailsPage in src/pages/AccountDetailsPage.jsx"
Task: "Create AccountDetailsPage styles in src/pages/AccountDetailsPage.module.css"

# After all complete, run sequentially:
Task: "Update App.jsx route for /accounts/:accountType"
Task: "Manual validation of User Story 3"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 2: Foundational (T004-T006) ⚠️ CRITICAL BLOCKER
3. Complete Phase 3: User Story 1 (T007-T011)
4. **STOP and VALIDATE**: Test navigation independently
   - Can users navigate between pages?
   - Is the active page highlighted?
   - Do browser buttons work?
5. Deploy/demo if ready → This is the baseline MVP

### Incremental Delivery

1. Complete Setup + Foundational → Routing ready
2. Add User Story 1 → Test independently → Deploy/Demo ✅ MVP
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add Polish → Final deployment

Each user story adds value without breaking previous stories.

### Parallel Team Strategy

With multiple developers (after Foundational phase complete):

1. **Developer A**: User Story 1 (Navigation)
2. **Developer B**: User Story 2 (Account Overview) - can start in parallel
3. **Developer C**: User Story 3 (Account Details) - can start in parallel
4. **Developer A** (after US1): User Story 4 (Transfers) - after US3 completes

Stories integrate independently after Foundational phase.

---

## Total Task Count

- **Phase 1 (Setup)**: 3 tasks
- **Phase 2 (Foundational)**: 3 tasks ⚠️ BLOCKS ALL USER STORIES
- **Phase 3 (US1 - Navigation)**: 5 tasks 🎯 MVP
- **Phase 4 (US2 - Account Overview)**: 6 tasks
- **Phase 5 (US3 - Account Details)**: 7 tasks
- **Phase 6 (US4 - Dedicated Transfers)**: 5 tasks
- **Phase 7 (Polish)**: 15 tasks

**Total**: 44 tasks

**Parallel Opportunities**: 21 tasks marked [P] can run in parallel within their phase

---

## Notes

- [P] tasks = different files, no dependencies within phase
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Manual validation at end of each user story phase
- No automated tests (not requested in specification)
- Testing follows quickstart.md checklist
- Stop at any checkpoint to validate story independently
- Use existing dark theme design (logo, colors, gradients)
- Maintain existing component patterns (CSS Modules, PropTypes)
- All localStorage operations should handle unavailable storage gracefully
- Commit after each task or logical group for clean history
