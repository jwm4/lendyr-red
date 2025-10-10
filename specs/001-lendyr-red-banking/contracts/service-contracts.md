# Service Contracts: Lendyr Red Banking Web Application

**Date**: 2025-10-09
**Feature**: 001-lendyr-red-banking
**Purpose**: Define client-side service interfaces for authentication, accounts, and transfers

## Overview

Since this is a frontend-only application, these "contracts" define the interfaces for client-side service modules that handle business logic with mock data. These services provide a clear API layer that could be swapped for real backend calls in a production version.

## AuthService

Handles customer authentication and session management.

### login(username, password)

Authenticates a customer with username and password.

**Parameters**:
- `username` (string, required): Customer username
- `password` (string, required): Customer password

**Returns**: Promise<AuthResult>

**AuthResult**:
```javascript
{
  success: boolean,
  customer: Customer | null,  // Customer object if success, null if failed
  error: string | null         // Error message if failed, null if success
}
```

**Behavior**:
1. Search mockCustomers array for matching username
2. If found, compare password (plain text comparison)
3. If match:
   - Store customer.id in localStorage `lendyr_current_user`
   - Return { success: true, customer: {...}, error: null }
4. If no match:
   - Return { success: false, customer: null, error: "Invalid username or password" }

**Example**:
```javascript
const result = await AuthService.login("demo", "demo123");
if (result.success) {
  console.log("Logged in as:", result.customer.firstName);
  // Navigate to dashboard
} else {
  console.error(result.error);
  // Display error message
}
```

**Edge Cases**:
- Empty username/password: Return error "Username and password are required"
- Username not found: Return error "Invalid username or password"
- Password mismatch: Return error "Invalid username or password" (same message for security)

---

### logout()

Logs out the current customer and clears session.

**Parameters**: None

**Returns**: void

**Behavior**:
1. Remove localStorage `lendyr_current_user`
2. Clear any other session-related data
3. Return immediately (synchronous operation)

**Example**:
```javascript
AuthService.logout();
// Navigate to login page
```

---

### getCurrentUser()

Retrieves the currently authenticated customer.

**Parameters**: None

**Returns**: Customer | null

**Behavior**:
1. Read localStorage `lendyr_current_user`
2. If exists, look up full Customer object from mockCustomers
3. Return Customer object or null if not authenticated

**Example**:
```javascript
const user = AuthService.getCurrentUser();
if (user) {
  console.log("Current user:", user.firstName);
} else {
  // Redirect to login
}
```

---

### isAuthenticated()

Checks if a customer is currently logged in.

**Parameters**: None

**Returns**: boolean

**Behavior**:
1. Read localStorage `lendyr_current_user`
2. Return true if exists, false otherwise

**Example**:
```javascript
if (!AuthService.isAuthenticated()) {
  // Redirect to login page
}
```

---

## AccountService

Handles account data retrieval and balance management.

### getAccounts(customerId)

Retrieves all accounts for a customer with current balances.

**Parameters**:
- `customerId` (string, required): Customer ID

**Returns**: Promise<AccountsResult>

**AccountsResult**:
```javascript
{
  success: boolean,
  accounts: {
    checking: Account,
    savings: Account
  } | null,
  error: string | null
}
```

**Behavior**:
1. Look up customer accounts in mockAccounts[customerId]
2. Read localStorage `lendyr_account_balances` for updated balances
3. Merge localStorage balances with mock data (localStorage takes precedence)
4. Return both checking and savings accounts
5. If customer not found: Return error "Customer not found"

**Example**:
```javascript
const result = await AccountService.getAccounts("cust-001");
if (result.success) {
  console.log("Checking balance:", result.accounts.checking.balance);
  console.log("Savings balance:", result.accounts.savings.balance);
}
```

**Edge Cases**:
- Customer ID not found: Return error "Customer not found"
- Missing accounts in mock data: Return error "Account data unavailable"

---

### getBalance(accountId)

Gets the current balance for a specific account.

**Parameters**:
- `accountId` (string, required): Account ID

**Returns**: Promise<number>

**Behavior**:
1. Read localStorage `lendyr_account_balances[accountId]`
2. If exists, return that balance
3. Otherwise, look up in mockAccounts and return initial balance
4. Return 0 if account not found

**Example**:
```javascript
const balance = await AccountService.getBalance("acct-001-checking");
console.log(`Balance: $${balance.toFixed(2)}`);
```

---

### updateBalance(accountId, newBalance)

Updates the balance for an account (used after transfers).

**Parameters**:
- `accountId` (string, required): Account ID
- `newBalance` (number, required): New balance amount

**Returns**: Promise<void>

**Behavior**:
1. Read existing localStorage `lendyr_account_balances` or create empty object
2. Set balances[accountId] = newBalance
3. Write back to localStorage
4. Round to 2 decimal places to prevent floating-point errors

**Example**:
```javascript
await AccountService.updateBalance("acct-001-checking", 2293.67);
```

**Validation**:
- `newBalance` must be >= 0
- `newBalance` must be a number
- Round to 2 decimal places

---

## TransferService

Handles fund transfers between accounts.

### validateTransfer(fromAccountId, toAccountId, amount, accounts)

Validates a transfer request.

**Parameters**:
- `fromAccountId` (string, required): Source account ID
- `toAccountId` (string, required): Destination account ID
- `amount` (number, required): Transfer amount
- `accounts` (object, required): Current accounts object { checking: Account, savings: Account }

**Returns**: string[] | null

Returns array of error messages if validation fails, null if valid.

**Validation Rules**:
1. Amount must be a positive number (> 0)
2. Amount must have max 2 decimal places
3. fromAccountId and toAccountId must be different
4. Source account must exist in accounts object
5. Source account balance must be >= amount
6. Amount must be <= $999,999.99

**Example**:
```javascript
const errors = TransferService.validateTransfer(
  "acct-001-checking",
  "acct-001-savings",
  250.00,
  accounts
);

if (errors) {
  // Display errors to user
  errors.forEach(error => console.error(error));
} else {
  // Proceed with transfer
}
```

**Error Messages**:
- "Transfer amount must be greater than zero"
- "Transfer amount cannot have more than 2 decimal places"
- "Cannot transfer to the same account"
- "Insufficient funds in source account"
- "Transfer amount exceeds maximum allowed ($999,999.99)"

---

### executeTransfer(fromAccountId, toAccountId, amount)

Executes a validated transfer between accounts.

**Parameters**:
- `fromAccountId` (string, required): Source account ID
- `toAccountId` (string, required): Destination account ID
- `amount` (number, required): Transfer amount

**Returns**: Promise<TransferResult>

**TransferResult**:
```javascript
{
  success: boolean,
  transfer: Transfer | null,  // Transfer object if success, null if failed
  error: string | null,        // Error message if failed, null if success
  updatedBalances: {
    [accountId]: number
  } | null
}
```

**Behavior**:
1. Validate transfer (call validateTransfer internally)
2. If invalid, return error result
3. If valid:
   - Get current balances for both accounts
   - Calculate new balances:
     - sourceBalance = currentSourceBalance - amount
     - destBalance = currentDestBalance + amount
   - Update both balances in localStorage atomically
   - Create Transfer object with "completed" status
   - Return success result with transfer and updated balances

**Example**:
```javascript
const result = await TransferService.executeTransfer(
  "acct-001-checking",
  "acct-001-savings",
  250.00
);

if (result.success) {
  console.log("Transfer completed!");
  console.log("New checking balance:", result.updatedBalances["acct-001-checking"]);
  console.log("New savings balance:", result.updatedBalances["acct-001-savings"]);
} else {
  console.error("Transfer failed:", result.error);
}
```

**Edge Cases**:
- Race condition (multiple tabs): Last write wins (acceptable for demo)
- Floating-point precision: Round all amounts to 2 decimals
- Validation failure: Return error without modifying balances

---

## Utility Functions

These utility functions support the services above.

### formatCurrency(amount)

Formats a number as USD currency string.

**Parameters**:
- `amount` (number, required): Dollar amount

**Returns**: string

**Format**: "$1,234.56"

**Example**:
```javascript
formatCurrency(2543.67);  // Returns "$2,543.67"
formatCurrency(0);         // Returns "$0.00"
formatCurrency(1234567.89); // Returns "$1,234,567.89"
```

---

### validateAmount(value)

Validates if a value is a valid positive number.

**Parameters**:
- `value` (any): Value to validate

**Returns**: boolean

**Rules**:
- Must be a number or numeric string
- Must be > 0
- Must have max 2 decimal places

**Example**:
```javascript
validateAmount(250.00);    // true
validateAmount("100.50");  // true
validateAmount(0);         // false
validateAmount(-50);       // false
validateAmount("abc");     // false
validateAmount(10.123);    // false (3 decimals)
```

---

### roundToTwoDecimals(value)

Rounds a number to 2 decimal places.

**Parameters**:
- `value` (number, required): Number to round

**Returns**: number

**Behavior**: Uses Math.round to avoid floating-point errors

**Example**:
```javascript
roundToTwoDecimals(10.126);  // 10.13
roundToTwoDecimals(10.123);  // 10.12
roundToTwoDecimals(10);      // 10.00
```

---

## Service Integration Example

Complete flow for a money transfer:

```javascript
// 1. User logs in
const authResult = await AuthService.login("demo", "demo123");
if (!authResult.success) {
  displayError(authResult.error);
  return;
}

// 2. Load accounts
const accountsResult = await AccountService.getAccounts(authResult.customer.id);
if (!accountsResult.success) {
  displayError(accountsResult.error);
  return;
}

const { checking, savings } = accountsResult.accounts;

// 3. Display balances
console.log("Checking:", formatCurrency(checking.balance));
console.log("Savings:", formatCurrency(savings.balance));

// 4. User initiates transfer
const amount = 250.00;
const errors = TransferService.validateTransfer(
  checking.id,
  savings.id,
  amount,
  accountsResult.accounts
);

if (errors) {
  displayErrors(errors);
  return;
}

// 5. Execute transfer
const transferResult = await TransferService.executeTransfer(
  checking.id,
  savings.id,
  amount
);

if (transferResult.success) {
  displaySuccess("Transfer completed!");
  // Refresh account balances
  const updatedAccounts = await AccountService.getAccounts(authResult.customer.id);
  // Update UI with new balances
} else {
  displayError(transferResult.error);
}

// 6. User logs out
AuthService.logout();
```

---

## Error Handling Standards

All services follow consistent error handling:

**Success Response**:
```javascript
{
  success: true,
  [data]: ...,
  error: null
}
```

**Error Response**:
```javascript
{
  success: false,
  [data]: null,
  error: "Human-readable error message"
}
```

**Error Message Guidelines**:
- User-friendly language (no technical jargon)
- Actionable (tell user what to do)
- Specific (not just "Error occurred")
- Consistent tone and formatting

---

## Testing Contracts

Each service method should have:

1. **Unit Tests**: Test individual methods in isolation with mock data
2. **Integration Tests**: Test service interactions (e.g., login → getAccounts → transfer)
3. **Edge Case Tests**: Test validation, error conditions, boundary values

**Example Test Cases**:

AuthService.login():
- ✓ Valid credentials return success
- ✓ Invalid username returns error
- ✓ Invalid password returns error
- ✓ Empty credentials return error
- ✓ Successful login sets localStorage

TransferService.executeTransfer():
- ✓ Valid transfer updates both balances
- ✓ Insufficient funds returns error
- ✓ Same account transfer returns error
- ✓ Negative amount returns error
- ✓ Zero amount returns error
- ✓ Floating-point amounts rounded correctly

---

## Future Extensibility

While not implemented initially, these contracts support:

1. **Async Backend Integration**: All methods return Promises, can swap for fetch() calls
2. **Transfer History**: Transfer objects designed for persistence
3. **Multiple Customers**: Service APIs accept customerId parameter
4. **Real Authentication**: AuthService can integrate with OAuth/JWT
5. **Transaction Rollback**: Atomic balance updates support rollback logic

These service contracts provide a clean separation between UI and business logic, making the application easy to understand and extend.
