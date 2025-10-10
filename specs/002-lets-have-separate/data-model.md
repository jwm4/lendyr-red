# Data Model: Multi-Page Navigation Feature

**Feature**: Multi-Page Navigation with Account Details and Transactions
**Created**: 2025-10-09

## Entity Definitions

### Transaction

Represents a financial activity (debit or credit) associated with a specific account.

**Purpose**: Display transaction history and track account activity over time.

**Fields**:
- `id` (string, required): Unique transaction identifier (e.g., "txn-20251009-001")
- `accountId` (string, required): Reference to associated account (e.g., "acct-001-checking")
- `date` (string, required): Transaction date in ISO 8601 format (e.g., "2025-10-09T14:30:00Z")
- `description` (string, required): Human-readable transaction description (e.g., "Grocery Store Purchase")
- `amount` (number, required): Transaction amount in dollars (negative for debits, positive for credits)
- `type` (string, required): Transaction type - one of: "debit", "credit"
- `balance` (number, required): Account balance after this transaction was applied
- `category` (string, optional): Transaction category for potential filtering (e.g., "groceries", "income", "bills")

**Relationships**:
- Belongs to exactly one Account (via accountId)
- Created by transfers (when transfer occurs) or generated as demo data

**Example**:
```json
{
  "id": "txn-20251009-001",
  "accountId": "acct-001-checking",
  "date": "2025-10-09T14:30:00Z",
  "description": "Grocery Store Purchase",
  "amount": -45.67,
  "type": "debit",
  "balance": 2497.33,
  "category": "groceries"
}
```

**Validation Rules**:
- `id` must be unique across all transactions
- `accountId` must reference an existing account
- `date` must be valid ISO 8601 datetime
- `amount` must be non-zero
- `type` must match amount sign (debit = negative, credit = positive)
- `balance` must be calculated correctly based on previous balance and amount

**Storage**:
- Stored in localStorage under key `lendyr_transactions`
- Organized as object with accountId keys mapping to arrays of transactions
- Sorted chronologically (newest first) when retrieved

---

### NavigationRoute

Represents a page in the application navigation menu.

**Purpose**: Configure navigation menu items with routes, labels, and display order.

**Fields**:
- `path` (string, required): URL path for the route (e.g., "/overview", "/accounts/checking")
- `label` (string, required): Display text in navigation menu (e.g., "Overview", "Account Details")
- `icon` (string, optional): Icon identifier for visual enhancement
- `order` (number, required): Display order in navigation menu (lower numbers first)
- `protected` (boolean, required): Whether route requires authentication (default: true)
- `showInNav` (boolean, required): Whether to display in navigation menu (default: true)

**Example**:
```json
{
  "path": "/overview",
  "label": "Overview",
  "icon": "dashboard",
  "order": 1,
  "protected": true,
  "showInNav": true
}
```

**Validation Rules**:
- `path` must be unique
- `path` must start with "/"
- `order` must be positive integer
- `protected` routes require authentication

**Usage**: Configuration array for rendering navigation menu

---

### Account Context

Represents the currently selected account for viewing details and transactions.

**Purpose**: Maintain state about which account the user is currently viewing.

**Fields**:
- `accountId` (string, required): ID of the selected account
- `accountType` (string, required): Type of account - one of: "checking", "savings"
- `account` (object, required): Full account object from AccountService

**Example**:
```json
{
  "accountId": "acct-001-checking",
  "accountType": "checking",
  "account": {
    "id": "acct-001-checking",
    "accountType": "checking",
    "balance": 2543.00,
    "accountNumber": "****1234"
  }
}
```

**Lifecycle**:
- Created when user navigates to `/accounts/:accountType`
- Updated when user switches between accounts
- Cleared when user navigates away from account details

---

### Page

Represents a distinct view/page in the application.

**Purpose**: Organize application structure and define routing hierarchy.

**Types**:
1. **AccountOverviewPage**: Dashboard showing all accounts
2. **AccountDetailsPage**: Detail view for a specific account with transactions
3. **TransfersPage**: Dedicated interface for money transfers

**Properties** (conceptual, not stored):
- Route pattern (URL structure)
- Component name
- Required props
- Authentication requirement
- Navigation visibility

---

## Data Relationships

```
Customer (existing)
  └── has many Accounts (existing)
        ├── Checking Account
        │     └── has many Transactions (new)
        └── Savings Account
              └── has many Transactions (new)

Navigation Routes (new)
  ├── Overview Route → AccountOverviewPage
  ├── Details Route → AccountDetailsPage (requires Account Context)
  └── Transfers Route → TransfersPage

Transfer (existing action)
  └── creates Transaction records (new)
        ├── Debit from source account
        └── Credit to destination account
```

---

## Storage Schema

### localStorage Structure

```javascript
{
  // Existing keys
  "lendyr_current_user": "cust-001",
  "lendyr_account_balances": {
    "cust-001": {
      "checking": { "id": "acct-001-checking", "balance": 2543.00, ... },
      "savings": { "id": "acct-001-savings", "balance": 10891.24, ... }
    }
  },

  // New key for this feature
  "lendyr_transactions": {
    "acct-001-checking": [
      { "id": "txn-001", "date": "2025-10-09T14:30:00Z", "amount": -45.67, ... },
      { "id": "txn-002", "date": "2025-10-08T09:15:00Z", "amount": -12.50, ... },
      // ... more transactions
    ],
    "acct-001-savings": [
      { "id": "txn-101", "date": "2025-10-05T16:20:00Z", "amount": 500.00, ... },
      // ... more transactions
    ]
  }
}
```

---

## State Management

### Component State (React hooks)

**AccountOverviewPage**:
- `accounts`: Array of customer's accounts
- `loading`: Boolean for data fetch state

**AccountDetailsPage**:
- `account`: Selected account object
- `transactions`: Array of transactions for selected account
- `loading`: Boolean for data fetch state
- `accountType`: String from URL parameter

**Navigation Component**:
- No internal state (reads from React Router's active route)

**TransfersPage**:
- `transferComplete`: Boolean to show success state
- Form state managed by TransferForm component (existing)

### Route State (React Router)

- Current path (URL)
- Active route indicator
- URL parameters (e.g., `:accountType`)
- Browser history stack

---

## Data Flow

### Transaction Display Flow

1. User navigates to `/accounts/checking`
2. AccountDetailsPage component mounts
3. Component extracts `accountType` from URL parameter
4. Component calls `AccountService.getAccounts(customerId)` to get account data
5. Component calls `TransactionService.getTransactions(accountId)` to get transactions
6. TransactionService reads from localStorage key `lendyr_transactions[accountId]`
7. Transactions sorted by date (newest first)
8. TransactionList component renders transactions

### Transfer-to-Transaction Flow

1. User completes transfer on TransfersPage
2. TransferService.executeTransfer() succeeds
3. TransferService creates two transaction records:
   - Debit transaction for source account
   - Credit transaction for destination account
4. TransactionService stores both transactions in localStorage
5. Account balances updated (existing behavior)
6. User navigates to AccountDetailsPage
7. New transfer transactions appear in history

### Navigation State Flow

1. User clicks navigation link (NavLink component)
2. React Router updates URL
3. React Router triggers route change
4. New page component mounts
5. Old page component unmounts
6. NavLink updates active styling based on current route
7. Browser history updated (back/forward buttons work)

---

## Data Initialization

### On First Load (New User)

1. User logs in for the first time
2. Check localStorage for `lendyr_transactions`
3. If not found, generate demo transactions:
   - TransactionService.generateDemoTransactions(customerId)
   - Creates 15-20 transactions per account
   - Spans past 90 days
   - Mix of debits and credits
   - Realistic descriptions and amounts
4. Store in localStorage
5. Display on AccountDetailsPage

### On Subsequent Loads

1. User logs in
2. Read existing transactions from localStorage
3. Display immediately (no generation needed)
4. New transfers append to existing transaction history

---

## Data Consistency Rules

1. **Balance Consistency**: Transaction balance must equal previous transaction balance + amount
2. **Chronological Consistency**: Transactions must be sortable by date
3. **Account Association**: Every transaction must belong to a valid account
4. **Transfer Pairing**: Transfers create exactly 2 transactions (debit + credit) with matching amounts
5. **Type-Amount Consistency**: Debit transactions have negative amounts, credits have positive amounts

---

## Migration Strategy

**Existing Users**: If localStorage already contains account data but no transactions:
- Generate demo transactions on first access to AccountDetailsPage
- Preserve existing account balances
- Calculate transaction balances to end at current account balance

**New Users**: Generate all demo data (accounts + transactions) on first login

**Data Reset**: Provide mechanism to clear and regenerate all demo data if needed

---

## Performance Considerations

**Transaction Count**: Limit to 50 transactions per account maximum to avoid localStorage bloat

**Retrieval**: Index transactions by accountId for O(1) lookup by account

**Rendering**: Use React.memo or useMemo for transaction list to avoid unnecessary re-renders

**Storage Size**: Estimate 200-300 bytes per transaction × 50 × 2 accounts = ~30KB (well within localStorage 5MB limit)
