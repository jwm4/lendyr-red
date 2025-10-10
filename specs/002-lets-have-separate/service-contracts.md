# Service Contracts: Multi-Page Navigation Feature

**Feature**: Multi-Page Navigation with Account Details and Transactions
**Created**: 2025-10-09

## Overview

This document defines the service layer contracts for the multi-page navigation feature. It includes a new TransactionService for managing transaction data and updates to the existing TransferService to create transaction records.

---

## New Service: TransactionService

**Purpose**: Manage demo transaction data generation, retrieval, and storage in localStorage.

**File Location**: `src/services/TransactionService.js`

### Methods

#### `generateDemoTransactions(customerId, accountId)`

Generates realistic demo transaction data for a specific account and stores it in localStorage.

**Parameters**:
- `customerId` (string, required): Customer identifier (e.g., "cust-001")
- `accountId` (string, required): Account identifier (e.g., "acct-001-checking")

**Returns**: `Array<Transaction>`
- Array of generated transaction objects, sorted chronologically (newest first)

**Side Effects**:
- Writes transaction data to localStorage under key `lendyr_transactions`
- Organizes data by accountId within the storage structure

**Transaction Generation Rules**:
- Generates 15-20 transactions per account
- Transactions span the past 90 days
- Mix of debits (60%) and credits (40%)
- Uses template-based generation with realistic descriptions:
  - Groceries: $15-150 (debit)
  - Salary: $2000-5000 (credit)
  - Utilities: $50-200 (debit)
  - Rent/Mortgage: $800-2500 (debit)
  - Gas/Fuel: $30-80 (debit)
  - Dining: $10-75 (debit)
  - Online Purchase: $20-300 (debit)
  - Transfer: $50-1000 (credit or debit)
  - ATM Withdrawal: $20-200 (debit)
- Calculates running balance chronologically (oldest to newest)
- Final transaction balance matches current account balance

**Example Usage**:
```javascript
const transactions = TransactionService.generateDemoTransactions(
  'cust-001',
  'acct-001-checking'
);
// Returns: [
//   {
//     id: 'txn-001',
//     accountId: 'acct-001-checking',
//     date: '2025-10-09T14:30:00Z',
//     description: 'Grocery Store Purchase',
//     amount: -45.67,
//     type: 'debit',
//     balance: 2497.33,
//     category: 'groceries'
//   },
//   // ... more transactions
// ]
```

**Error Handling**:
- If customerId or accountId is missing: Throws error "Customer ID and Account ID are required"
- If account not found: Throws error "Account not found"
- If localStorage is unavailable: Logs warning and returns empty array

---

#### `getTransactions(accountId)`

Retrieves transaction history for a specific account from localStorage.

**Parameters**:
- `accountId` (string, required): Account identifier (e.g., "acct-001-checking")

**Returns**: `Array<Transaction>`
- Array of transaction objects for the account, sorted chronologically (newest first)
- Returns empty array if no transactions exist for account

**Side Effects**: None (read-only operation)

**Storage Access**:
- Reads from localStorage key `lendyr_transactions`
- Accesses nested structure: `lendyr_transactions[accountId]`

**Example Usage**:
```javascript
const transactions = TransactionService.getTransactions('acct-001-checking');
// Returns existing transactions or empty array
```

**Error Handling**:
- If accountId is missing: Throws error "Account ID is required"
- If localStorage is unavailable: Logs warning and returns empty array
- If transactions key doesn't exist: Returns empty array
- If account has no transactions: Returns empty array

---

#### `addTransaction(accountId, transactionData)`

Adds a new transaction to an account's transaction history.

**Parameters**:
- `accountId` (string, required): Account identifier
- `transactionData` (object, required): Transaction data without ID (ID will be auto-generated)
  - `date` (string, required): ISO 8601 datetime
  - `description` (string, required): Transaction description
  - `amount` (number, required): Transaction amount (negative for debits, positive for credits)
  - `type` (string, required): "debit" or "credit"
  - `balance` (number, required): Account balance after transaction
  - `category` (string, optional): Transaction category

**Returns**: `Transaction`
- The created transaction object with generated ID

**Side Effects**:
- Writes new transaction to localStorage
- Updates `lendyr_transactions[accountId]` array
- Maintains chronological sort order (newest first)

**Transaction ID Generation**:
- Format: `txn-{timestamp}-{random}`
- Example: `txn-20251009143000-a3f7`

**Example Usage**:
```javascript
const transaction = TransactionService.addTransaction('acct-001-checking', {
  date: new Date().toISOString(),
  description: 'Transfer to Savings',
  amount: -100.00,
  type: 'debit',
  balance: 2397.33,
  category: 'transfer'
});
// Returns: { id: 'txn-20251009143000-a3f7', accountId: 'acct-001-checking', ... }
```

**Validation**:
- Validates required fields are present
- Validates `type` is either "debit" or "credit"
- Validates `amount` sign matches `type` (debit = negative, credit = positive)
- Validates `date` is valid ISO 8601 format

**Error Handling**:
- If accountId is missing: Throws error "Account ID is required"
- If required fields missing: Throws error "Missing required transaction fields"
- If type/amount mismatch: Throws error "Transaction type must match amount sign"
- If invalid date format: Throws error "Invalid transaction date format"
- If localStorage write fails: Throws error "Failed to store transaction"

---

#### `initializeTransactions(customerId)`

Initializes transaction data for all customer accounts if not already present.

**Parameters**:
- `customerId` (string, required): Customer identifier

**Returns**: `Object`
- Object with accountId keys mapping to transaction arrays
- Example: `{ 'acct-001-checking': [...], 'acct-001-savings': [...] }`

**Side Effects**:
- Calls `generateDemoTransactions()` for each account if transactions don't exist
- Writes all generated transactions to localStorage

**Example Usage**:
```javascript
const allTransactions = TransactionService.initializeTransactions('cust-001');
// Returns: { 'acct-001-checking': [...], 'acct-001-savings': [...] }
```

**Error Handling**:
- If customerId is missing: Throws error "Customer ID is required"
- If customer has no accounts: Returns empty object
- If generation fails for an account: Logs error and continues with other accounts

---

## Updated Service: TransferService

**Purpose**: Execute transfers between accounts and create corresponding transaction records.

**File Location**: `src/services/TransferService.js` (existing file, updated)

### Updated Method

#### `executeTransfer(customerId, sourceAccount, destinationAccount, amount)` (Updated)

Executes a transfer between accounts and creates transaction records for both accounts.

**Parameters**: (unchanged)
- `customerId` (string, required)
- `sourceAccount` (string, required): Account type ("checking" or "savings")
- `destinationAccount` (string, required): Account type ("checking" or "savings")
- `amount` (number, required): Transfer amount in dollars

**Returns**: (unchanged)
- `{ success: true, message: string }` on success
- `{ success: false, message: string }` on failure

**Side Effects** (updated):
- Updates account balances in localStorage (existing behavior)
- **NEW**: Creates debit transaction for source account via `TransactionService.addTransaction()`
- **NEW**: Creates credit transaction for destination account via `TransactionService.addTransaction()`

**Transaction Creation**:
When transfer succeeds, creates two transactions:

1. **Source Account Debit**:
```javascript
{
  date: new Date().toISOString(),
  description: `Transfer to ${destinationAccount}`,
  amount: -amount,
  type: 'debit',
  balance: updatedSourceBalance,
  category: 'transfer'
}
```

2. **Destination Account Credit**:
```javascript
{
  date: new Date().toISOString(),
  description: `Transfer from ${sourceAccount}`,
  amount: amount,
  type: 'credit',
  balance: updatedDestinationBalance,
  category: 'transfer'
}
```

**Example Usage**:
```javascript
const result = TransferService.executeTransfer(
  'cust-001',
  'checking',
  'savings',
  100.00
);
// Returns: { success: true, message: 'Transfer successful' }
// Side effect: Creates 2 transaction records in localStorage
```

**Error Handling** (unchanged for transfer logic, new for transaction creation):
- If transaction creation fails: Logs error but transfer still succeeds
- Transaction failure does not roll back balance updates (demo behavior)

---

## localStorage Schema

### Key: `lendyr_transactions`

**Structure**:
```javascript
{
  "acct-001-checking": [
    {
      "id": "txn-20251009143000-a3f7",
      "accountId": "acct-001-checking",
      "date": "2025-10-09T14:30:00Z",
      "description": "Grocery Store Purchase",
      "amount": -45.67,
      "type": "debit",
      "balance": 2497.33,
      "category": "groceries"
    },
    // ... more transactions (sorted newest first)
  ],
  "acct-001-savings": [
    // ... transactions for savings account
  ]
}
```

**Access Pattern**:
- Read all transactions for account: `JSON.parse(localStorage.getItem('lendyr_transactions'))[accountId]`
- Write transactions: `localStorage.setItem('lendyr_transactions', JSON.stringify(allTransactions))`

**Consistency Rules**:
- Transactions within an account array are always sorted by date (newest first)
- Each transaction's balance reflects the account state after that transaction
- Transaction IDs are unique across all accounts

---

## Integration Points

### AccountDetailsPage Integration

**Usage**:
```javascript
import TransactionService from '../services/TransactionService';

const AccountDetailsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const { accountType } = useParams();

  useEffect(() => {
    const customerId = AuthService.getCurrentUser();
    const accounts = AccountService.getAccounts(customerId);
    const account = accounts.find(a => a.accountType === accountType);

    if (account) {
      let txns = TransactionService.getTransactions(account.id);

      // If no transactions exist, generate demo data
      if (txns.length === 0) {
        txns = TransactionService.generateDemoTransactions(customerId, account.id);
      }

      setTransactions(txns);
    }
  }, [accountType]);

  // ... render transaction list
};
```

### TransferForm Integration

**Usage**:
```javascript
import TransferService from '../services/TransferService';

const handleSubmit = async (e) => {
  e.preventDefault();

  const result = TransferService.executeTransfer(
    customerId,
    sourceAccount,
    destinationAccount,
    parseFloat(amount)
  );

  if (result.success) {
    // Transactions are automatically created by TransferService
    // No additional TransactionService calls needed
    setSuccess(true);
  } else {
    setError(result.message);
  }
};
```

---

## Migration Strategy

### For Existing Users

When a user with existing account data but no transaction data accesses the AccountDetailsPage:

1. `getTransactions()` returns empty array
2. Page logic detects empty array
3. Calls `generateDemoTransactions()` to create initial data
4. Displays generated transactions

**Implementation**:
```javascript
let transactions = TransactionService.getTransactions(accountId);

if (transactions.length === 0) {
  transactions = TransactionService.generateDemoTransactions(customerId, accountId);
}
```

### For New Users

When a new user logs in for the first time:

1. Login triggers account initialization (existing behavior)
2. Dashboard or first page load calls `TransactionService.initializeTransactions(customerId)`
3. Generates demo transactions for all accounts
4. Subsequent page loads read from localStorage

---

## Performance Considerations

**Transaction Count Limits**:
- Maximum 50 transactions per account (enforced in `addTransaction()`)
- When limit reached, oldest transaction is removed before adding new one

**Caching Strategy**:
- Services use in-memory caching where appropriate
- localStorage read/write operations are minimized
- Transaction arrays are only parsed once per page load

**Data Size Estimates**:
- Per transaction: ~200-300 bytes
- 50 transactions × 2 accounts × 300 bytes ≈ 30 KB
- Well within localStorage 5MB limit

---

## Testing Strategy

### Unit Tests (Optional - demo purposes)

**TransactionService.generateDemoTransactions()**:
- Generates 15-20 transactions
- All transactions have required fields
- Running balance is calculated correctly
- Final balance matches account balance
- Dates are within past 90 days
- Mix of debits and credits

**TransactionService.getTransactions()**:
- Returns empty array when no data exists
- Returns transactions sorted by date (newest first)
- Handles missing accountId gracefully

**TransactionService.addTransaction()**:
- Creates transaction with generated ID
- Validates required fields
- Validates type/amount consistency
- Stores in localStorage correctly

**TransferService.executeTransfer()** (updated):
- Creates two transaction records on successful transfer
- Transaction records have correct amounts (negative/positive)
- Transaction records reference correct accounts
- Balances in transactions match updated account balances

### Manual Testing

1. **First Load**: Verify demo transactions are generated
2. **Subsequent Load**: Verify same transactions persist
3. **Transfer**: Verify new transactions appear in both accounts
4. **Balance Consistency**: Verify transaction balances match account balances
5. **Chronological Order**: Verify newest transactions appear first

---

## Error Handling Patterns

All service methods follow consistent error handling:

1. **Validation Errors**: Throw descriptive errors for missing/invalid parameters
2. **Storage Errors**: Log warnings and return safe defaults (empty arrays, null)
3. **Graceful Degradation**: If localStorage unavailable, app continues with in-memory data
4. **User-Facing Messages**: Services return error objects with user-friendly messages

**Example**:
```javascript
try {
  const transactions = TransactionService.getTransactions(accountId);
  setTransactions(transactions);
} catch (error) {
  console.error('Failed to load transactions:', error);
  setError('Unable to load transaction history. Please try again.');
  setTransactions([]);
}
```

---

## Future Extensibility

These contracts are designed to support future enhancements:

- **Transaction Filtering**: Add `getTransactionsByCategory(accountId, category)` method
- **Date Range Queries**: Add `getTransactionsByDateRange(accountId, startDate, endDate)` method
- **Search**: Add `searchTransactions(accountId, query)` method
- **Export**: Add `exportTransactions(accountId, format)` method
- **Pagination**: Modify `getTransactions()` to accept offset/limit parameters
- **Real API Integration**: Replace localStorage with API calls while maintaining same contract

All future additions should maintain backward compatibility with existing method signatures.
