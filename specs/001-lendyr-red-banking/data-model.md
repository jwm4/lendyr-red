# Data Model: Lendyr Red Banking Web Application

**Date**: 2025-10-09
**Feature**: 001-lendyr-red-banking
**Purpose**: Define entities, fields, relationships, and validation rules

## Overview

This data model describes the entities used in the Lendyr Red banking demo application. Since this is a frontend-only application, all data is stored client-side using mock data structures and browser localStorage.

## Entities

### Customer

Represents a Lendyr banking customer with authentication credentials and personal information.

**Fields**:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| id | string | Yes | Unique, format: "cust-{number}" | Customer unique identifier |
| username | string | Yes | 3-20 chars, alphanumeric | Login username |
| password | string | Yes | Min 6 chars | Login password (plain text for demo only) |
| firstName | string | Yes | 1-50 chars | Customer first name |
| lastName | string | Yes | 1-50 chars | Customer last name |
| email | string | Yes | Valid email format | Customer email address |

**Validation Rules**:
- `username`: Must be unique across all customers, 3-20 alphanumeric characters
- `password`: Minimum 6 characters (demo only - not secure)
- `email`: Must match email regex pattern
- All string fields: Trim whitespace, no leading/trailing spaces

**Relationships**:
- One Customer has exactly two Accounts (one checking, one savings)

**Storage**:
- Mock data: Hardcoded in `src/data/mockCustomers.js`
- Current session: localStorage key `lendyr_current_user` stores authenticated customer id

**Example**:
```javascript
{
  id: "cust-001",
  username: "demo",
  password: "demo123",
  firstName: "Alex",
  lastName: "Johnson",
  email: "alex.johnson@example.com"
}
```

---

### Account

Represents a bank account (checking or savings) with a balance.

**Fields**:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| id | string | Yes | Unique, format: "acct-{custNum}-{type}" | Account unique identifier |
| customerId | string | Yes | Must reference valid Customer.id | Owner of the account |
| type | string | Yes | Enum: "checking" or "savings" | Account type |
| balance | number | Yes | >= 0, max 2 decimal places | Current account balance in USD |
| accountNumber | string | Yes | Format: "****{last4}" | Masked account number for display |

**Validation Rules**:
- `type`: Must be exactly "checking" or "savings" (case-sensitive)
- `balance`: Non-negative number, max 2 decimal places, max value $999,999,999.99
- `accountNumber`: Display-only field, format "****" + 4 digits
- Balance updates must maintain precision (no floating-point errors)

**Relationships**:
- Many Accounts belong to one Customer (in this demo: exactly 2 per customer)
- Account can be source or destination in Transfer

**Storage**:
- Mock data: Hardcoded in `src/data/mockAccounts.js` (keyed by customerId)
- Current balances: localStorage key `lendyr_account_balances` stores updated balances after transfers

**State Transitions**:
1. **Initial State**: Mock balance from mockAccounts.js
2. **After Transfer (as source)**: balance -= transfer.amount
3. **After Transfer (as destination)**: balance += transfer.amount

**Example**:
```javascript
{
  id: "acct-001-checking",
  customerId: "cust-001",
  type: "checking",
  balance: 2543.67,
  accountNumber: "****1234"
}
```

---

### Transfer

Represents a funds transfer between two accounts.

**Fields**:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| id | string | Yes | Unique, format: "txn-{timestamp}" | Transfer unique identifier |
| fromAccountId | string | Yes | Must reference valid Account.id | Source account |
| toAccountId | string | Yes | Must reference valid Account.id, != fromAccountId | Destination account |
| amount | number | Yes | > 0, max 2 decimal places | Transfer amount in USD |
| timestamp | string | Yes | ISO 8601 format | When transfer was executed |
| status | string | Yes | Enum: "completed", "pending", "failed" | Transfer status |

**Validation Rules**:
- `amount`: Must be positive (> 0), max 2 decimal places, max value $999,999.99
- `fromAccountId` and `toAccountId`: Must be different (cannot transfer to same account)
- `fromAccountId`: Source account must have balance >= amount (sufficient funds check)
- `timestamp`: ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)
- `status`: In this demo, all transfers are "completed" immediately (no async processing)

**Business Rules**:
1. **Sufficient Funds**: Source account balance must be >= transfer amount
2. **Positive Amount**: Amount must be greater than zero
3. **Different Accounts**: Cannot transfer from an account to itself
4. **Same Customer**: Both accounts must belong to the same customer (for this demo)
5. **Atomic Update**: Both account balances must update together (no partial transfers)

**Relationships**:
- One Transfer references one source Account (fromAccountId)
- One Transfer references one destination Account (toAccountId)

**Storage**:
- **Not persisted in initial version** (per spec assumption: no transfer history required)
- Transfer objects created during validation and execution but not stored
- Only account balances are updated in localStorage

**State Transitions**:
1. **Created**: Validation passed, ready to execute
2. **Completed**: Both account balances updated successfully
3. **Failed**: Validation failed (insufficient funds, invalid amount, etc.)

**Example**:
```javascript
{
  id: "txn-1696876543210",
  fromAccountId: "acct-001-checking",
  toAccountId: "acct-001-savings",
  amount: 250.00,
  timestamp: "2025-10-09T14:35:43.210Z",
  status: "completed"
}
```

---

## Entity Relationship Diagram

```
┌─────────────┐
│  Customer   │
│─────────────│
│ id (PK)     │
│ username    │
│ password    │
│ firstName   │
│ lastName    │
│ email       │
└──────┬──────┘
       │
       │ 1:2 (exactly 2 accounts)
       │
       ▼
┌─────────────┐
│   Account   │
│─────────────│
│ id (PK)     │
│ customerId  │◄──┐
│ type        │   │
│ balance     │   │
│ accountNum  │   │
└──────┬──────┘   │
       │          │
       │ 0:N      │ 0:N
       │          │
       ▼          │
┌─────────────────┴────┐
│     Transfer         │
│──────────────────────│
│ id (PK)              │
│ fromAccountId (FK)   │
│ toAccountId (FK)     │
│ amount               │
│ timestamp            │
│ status               │
└──────────────────────┘
```

## Data Access Patterns

### Authentication Flow

1. User enters username/password on LoginPage
2. AuthService.login(username, password):
   - Look up customer in mockCustomers array
   - Compare password (plain text for demo)
   - If match: Store customer.id in localStorage `lendyr_current_user`
   - Return customer object or error

3. AuthService.checkAuth():
   - Read localStorage `lendyr_current_user`
   - Return true if exists, false otherwise

4. AuthService.logout():
   - Remove localStorage `lendyr_current_user`
   - Clear any other session data

### Account Viewing Flow

1. User logs in successfully
2. DashboardPage loads
3. AccountService.getAccounts(customerId):
   - Retrieve accounts from mockAccounts[customerId]
   - Check localStorage `lendyr_account_balances` for updated balances
   - Merge localStorage balances with mock data
   - Return { checking: Account, savings: Account }

4. Display account balances on dashboard

### Transfer Execution Flow

1. User fills transfer form (source, destination, amount)
2. TransferService.validateTransfer(fromId, toId, amount):
   - Check amount > 0
   - Check fromId !== toId
   - Check source account balance >= amount
   - Return null if valid, or array of error messages

3. If valid, TransferService.executeTransfer(fromId, toId, amount):
   - Create Transfer object with "completed" status
   - Subtract amount from source account balance
   - Add amount to destination account balance
   - Update localStorage `lendyr_account_balances`
   - Return Transfer object

4. Display confirmation message with transfer details
5. Refresh account balances on dashboard

## localStorage Schema

### Key: `lendyr_current_user`

Stores the currently authenticated customer ID.

**Type**: string

**Example**:
```json
"cust-001"
```

**Lifecycle**:
- Set: On successful login
- Read: On every page load (to check auth status)
- Clear: On logout

---

### Key: `lendyr_account_balances`

Stores updated account balances after transfers.

**Type**: JSON object (stringified)

**Structure**:
```json
{
  "acct-001-checking": 2293.67,
  "acct-001-savings": 11141.24,
  "acct-002-checking": 1500.00,
  "acct-002-savings": 5000.00
}
```

**Lifecycle**:
- Set: After each successful transfer
- Read: When displaying account balances
- Clear: Never (persists across sessions for demo continuity)
- Reset: User can clear browser data to reset to mock defaults

---

## Mock Data Files

### src/data/mockCustomers.js

Exports array of Customer objects.

**Included Customers**:
1. Demo user (username: "demo", password: "demo123")
2. Additional test user (username: "sarah", password: "test456")

**Purpose**: Provides authentication credentials and customer information.

---

### src/data/mockAccounts.js

Exports object mapping customerId to account pair.

**Structure**:
```javascript
{
  "cust-001": {
    checking: { /* Account object */ },
    savings: { /* Account object */ }
  },
  "cust-002": { /* ... */ }
}
```

**Purpose**: Provides initial account balances and account numbers.

---

## Validation Summary

| Entity | Field | Validation |
|--------|-------|------------|
| Customer | username | Required, 3-20 chars, alphanumeric, unique |
| Customer | password | Required, min 6 chars |
| Customer | email | Required, valid email format |
| Account | type | Required, enum: "checking" or "savings" |
| Account | balance | Required, >= 0, max 2 decimals |
| Transfer | amount | Required, > 0, max 2 decimals, <= source balance |
| Transfer | fromAccountId | Required, valid account, != toAccountId |
| Transfer | toAccountId | Required, valid account |

## Edge Cases & Error Handling

### Insufficient Funds
- **Trigger**: Transfer amount > source account balance
- **Handling**: Display error "Insufficient funds in source account"
- **State**: No balance changes, transfer not created

### Invalid Amount
- **Trigger**: Amount <= 0, non-numeric, >2 decimals
- **Handling**: Display error "Please enter a valid amount greater than zero"
- **State**: Form validation error, cannot submit

### Same Account Transfer
- **Trigger**: Source and destination are the same account
- **Handling**: Display error "Cannot transfer to the same account"
- **State**: Form validation error, cannot submit

### Unauthenticated Access
- **Trigger**: User attempts to access dashboard without logging in
- **Handling**: Redirect to login page
- **State**: No data loaded

### Invalid Credentials
- **Trigger**: Username/password combination not found in mockCustomers
- **Handling**: Display error "Invalid username or password"
- **State**: User remains on login page

### Browser Refresh During Session
- **Trigger**: User refreshes page while logged in
- **Handling**: Check localStorage for `lendyr_current_user`, maintain session if exists
- **State**: Session persists, user remains logged in

## Future Considerations

While not implemented in initial version, the data model supports future enhancements:

1. **Transfer History**: Transfer entity designed for persistence, can add to localStorage
2. **Multiple Account Types**: Account.type is extensible (could add "investment", "mortgage", etc.)
3. **Transaction Limits**: Add daily/monthly transfer limits to Account
4. **Pending Transfers**: Transfer.status supports "pending" for async processing simulation
5. **External Transfers**: Could add external account entity for transfers to other banks

These are intentionally excluded from initial scope per specification assumptions.
