# Research: Multi-Page Navigation Implementation

**Feature**: Multi-Page Navigation with Account Details and Transactions
**Created**: 2025-10-09

## Technology Research

### React Router 6 Navigation Patterns

**Research Question**: What's the best practice for implementing navigation with active link indication in React Router 6?

**Finding**: Use `NavLink` component with `className` callback for active state styling.

**Best Practice**:
```jsx
<NavLink
  to="/overview"
  className={({ isActive }) => isActive ? 'active' : ''}
>
  Overview
</NavLink>
```

**Benefits**:
- Built-in active state detection
- Automatic CSS class application
- Accessibility support (aria-current)
- No manual state management needed

**Source**: React Router 6 official documentation

---

### Transaction Data Modeling

**Research Question**: What fields are standard for banking transaction records in demo applications?

**Finding**: Industry-standard transaction model includes:
- Transaction ID (unique identifier)
- Account ID (foreign key)
- Date/timestamp (ISO 8601 format)
- Description (human-readable)
- Amount (decimal, signed)
- Type (debit/credit enum)
- Running balance (calculated after transaction)
- Category (optional, for filtering)

**Rationale**:
- Matches real banking APIs (Plaid, Stripe, bank APIs)
- Enables realistic transaction history display
- Supports common banking UX patterns (filtering, sorting, balance tracking)

**Data Structure**:
```javascript
{
  id: 'txn-001',
  accountId: 'acct-001-checking',
  date: '2025-10-09T14:30:00Z',
  description: 'Coffee Shop Purchase',
  amount: -4.50,
  type: 'debit',
  balance: 2539.17,
  category: 'food-dining'
}
```

---

### Client-Side Routing vs. Server-Side Routing

**Research Question**: What are the tradeoffs for SPA routing in a demo banking app?

**Finding**: Client-side routing is preferred for this use case.

**Advantages**:
- Instant page transitions (no network delay)
- Maintains state across navigation
- Better UX for demo purposes
- No backend infrastructure required
- Supports browser back/forward naturally

**Disadvantages**:
- Initial bundle size slightly larger
- Requires fallback handling for direct URLs (handled by Vite)
- No SEO benefits (not relevant for demo app)

**Decision**: Use client-side SPA routing with React Router 6

**Justification**: Aligns with UI-first principle, provides best demo experience, leverages existing infrastructure.

---

### localStorage Transaction Persistence

**Research Question**: How should transaction data be persisted in a frontend-only banking demo?

**Finding**: Use localStorage with structured key and JSON serialization.

**Best Practice**:
```javascript
// Storage key
const TRANSACTIONS_KEY = 'lendyr_transactions';

// Storage format
{
  'acct-001-checking': [
    { id: 'txn-001', date: '2025-10-09', ... },
    { id: 'txn-002', date: '2025-10-08', ... }
  ],
  'acct-001-savings': [
    { id: 'txn-003', date: '2025-10-09', ... }
  ]
}
```

**Benefits**:
- Data persists across browser sessions
- Simple JSON structure easy to debug
- Organized by account ID for quick lookup
- Consistent with existing localStorage pattern (lendyr_current_user, lendyr_account_balances)

**Limitations**:
- ~5-10MB storage limit (sufficient for demo)
- Tied to browser/domain
- No cross-device sync

**Mitigation**: Document as demo-only, sufficient for typical usage

---

### Navigation Layout Patterns

**Research Question**: Where should navigation be placed in a banking application?

**Finding**: Top horizontal navigation is standard for banking apps and demo applications.

**Industry Examples**:
- Chase: Top horizontal nav
- Bank of America: Top horizontal nav
- Wells Fargo: Top horizontal nav
- Capital One: Top horizontal nav

**User Research Insight**: Users expect banking navigation at the top, with account info/logout in header.

**Responsive Behavior**:
- Desktop: Full horizontal menu
- Tablet: Abbreviated labels or icons
- Mobile: Hamburger menu or bottom nav

**Decision**: Top horizontal navigation below header

**Rationale**:
- Matches user expectations from real banking apps
- Separates concerns (Header = user/auth, Navigation = pages)
- Works well with existing dark theme design
- Responsive patterns well-established

---

### Mock Transaction Generation Strategy

**Research Question**: Should transactions be randomly generated or pre-defined?

**Finding**: Hybrid approach - seed data with common transaction types, randomize dates and amounts within bounds.

**Approach**:
```javascript
const transactionTemplates = [
  { description: 'Grocery Store', type: 'debit', minAmount: 15, maxAmount: 150, category: 'groceries' },
  { description: 'Salary Deposit', type: 'credit', minAmount: 2000, maxAmount: 5000, category: 'income' },
  { description: 'Utility Bill', type: 'debit', minAmount: 50, maxAmount: 200, category: 'bills' },
  // ... more templates
];
```

**Benefits**:
- Realistic transaction descriptions
- Reasonable amount ranges
- Mix of debits and credits
- Demonstrates common banking scenarios

**Implementation**:
- Select random templates
- Generate random amounts within template bounds
- Generate dates in past 30-90 days
- Calculate running balance chronologically

**Rationale**: More realistic than purely random, easier to test than fully hardcoded.

---

### URL Structure for Account Details

**Research Question**: Should account details use account ID, type, or both in URL?

**Finding**: Use account type (checking/savings) as URL parameter for clarity.

**Option 1 - Account ID**: `/accounts/acct-001-checking`
- Pros: Unique, supports many accounts
- Cons: Opaque identifier, harder to bookmark

**Option 2 - Account Type**: `/accounts/checking`
- Pros: Clear, bookmarkable, simple
- Cons: Limited to known types

**Option 3 - Account Number**: `/accounts/1234`
- Pros: Matches real account numbers
- Cons: Security anti-pattern (even in demo)

**Decision**: Use account type (`/accounts/checking`, `/accounts/savings`)

**Rationale**:
- Demo has exactly 2 accounts per customer (checking, savings)
- Clear, self-documenting URLs
- Easy to type and share
- Matches user mental model ("show me my checking account")

---

## Implementation Recommendations

### Priority 1 (P1) - Navigation Foundation
**Recommendation**: Implement navigation as the absolute first task. All other pages depend on ability to navigate.

**Critical Path**:
1. Create Navigation component
2. Update App.jsx with new routes
3. Create placeholder pages (empty components)
4. Verify routing works

**Why First**: Enables parallel development of individual pages once routing is proven.

---

### Priority 2 (P2) - Account Overview
**Recommendation**: Reuse existing DashboardPage content, rename/reorganize as AccountOverviewPage.

**Approach**: Minimize changes to existing working code. Move TransferForm to its own page later.

---

### Priority 3 (P3) - Transaction History
**Recommendation**: Generate transaction data once at feature deployment, store in localStorage.

**Data Volume**: 15-20 transactions per account provides good demo without overwhelming storage.

---

### Priority 4 (P4) - Dedicated Transfers
**Recommendation**: Extract existing TransferForm from DashboardPage, move to TransfersPage with minimal changes.

**Integration**: Update TransferService to create transaction records on successful transfer.

---

## Open Questions & Decisions

### ✅ Resolved

1. **Transaction count**: 10-20 transactions per account (configurable)
2. **URL pattern**: Path-based routing with account type parameter
3. **Navigation location**: Top horizontal navigation below header
4. **Data persistence**: localStorage with structured JSON
5. **Routing library**: React Router 6 (already installed)

### 📋 Assumptions Documented

1. **Two accounts**: Demo assumes exactly checking and savings per customer
2. **Recent transactions**: Transactions generated for past 90 days
3. **Transfer creates transactions**: Successful transfers add transaction records to both accounts
4. **No pagination**: All transactions display in single scrollable list (acceptable for 10-20 items)
5. **No filtering**: Transaction list shows all types (filtering can be added later)

---

## References

- React Router 6 Documentation: https://reactrouter.com/
- Banking UX Patterns: Industry standard research
- localStorage Best Practices: MDN Web Docs
- Transaction Data Standards: Banking API documentation (Plaid, Stripe)
