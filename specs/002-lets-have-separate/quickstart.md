# Quickstart Guide: Multi-Page Navigation Feature

**Feature**: Multi-Page Navigation with Account Details and Transactions
**Feature Branch**: `002-lets-have-separate`
**Created**: 2025-10-09

## Overview

This guide provides setup instructions, usage examples, and testing guidance for the multi-page navigation feature.

---

## Prerequisites

Before implementing this feature, ensure you have:

- ✅ Completed Feature 001 (Lendyr Red Banking Application)
- ✅ Working login and authentication system
- ✅ Existing account viewing and transfer functionality
- ✅ React Router 6 installed and configured
- ✅ Dark theme design with logo integration

**Dependencies** (should already be installed):
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.x.x",
  "vite": "^5.x.x"
}
```

---

## Feature Setup

### 1. Branch Management

This feature is being developed on the `002-lets-have-separate` branch:

```bash
# Verify current branch
git branch --show-current
# Should output: 002-lets-have-separate

# If not on the branch, switch to it
git checkout 002-lets-have-separate
```

### 2. Development Server

Start the development server to test changes:

```bash
cd /Users/bmurdock/claude-code/lendyr-red
npm run dev
```

The application will be available at `http://localhost:5173` (or next available port).

### 3. Demo Credentials

Use these credentials to test the feature:

**Username**: `demo`
**Password**: `password`

**Customer Data**:
- Customer ID: `cust-001`
- Checking Account: `acct-001-checking` (Balance: $2,543.00)
- Savings Account: `acct-001-savings` (Balance: $10,891.24)

---

## Feature Architecture

### URL Structure

After login, the application will support these routes:

```
/overview                  → Account Overview Page (all accounts)
/accounts/checking         → Checking Account Details with Transactions
/accounts/savings          → Savings Account Details with Transactions
/transfers                 → Dedicated Transfers Page
```

### Navigation Flow

```
Login Page
    ↓
Account Overview (/overview)
    ├─→ Checking Details (/accounts/checking)
    │       └─→ View transactions
    ├─→ Savings Details (/accounts/savings)
    │       └─→ View transactions
    └─→ Transfers (/transfers)
            └─→ Execute transfer → Creates transaction records
```

### Data Flow

```
localStorage Keys:
├─ lendyr_current_user        (existing) → "cust-001"
├─ lendyr_account_balances    (existing) → Account balance data
└─ lendyr_transactions        (NEW)      → Transaction history by account
```

---

## Using the Feature

### Phase 1: Navigation System

**What it does**: Provides navigation menu to access all pages

**How to test**:
1. Log in with demo credentials
2. Verify navigation menu appears at the top of the page
3. Click each navigation link (Overview, Details, Transfers)
4. Verify active page is highlighted in the navigation
5. Test browser back/forward buttons
6. Verify URL changes match navigation

**Expected behavior**:
- Navigation menu visible on all authenticated pages
- Active link highlighted with different styling
- No full page reloads when navigating
- Browser history works correctly

---

### Phase 2: Account Overview Page

**What it does**: Displays all customer accounts with balances

**How to test**:
1. Navigate to `/overview` (or click "Overview" in navigation)
2. Verify both checking and savings accounts are displayed
3. Verify account balances are correct
4. Click on an account card to navigate to details

**Expected behavior**:
- Both accounts visible with dark theme styling
- Balances match `lendyr_account_balances` in localStorage
- Clicking account navigates to `/accounts/{accountType}`

---

### Phase 3: Account Details with Transactions

**What it does**: Shows detailed account information and transaction history

**How to test**:
1. Navigate to `/accounts/checking`
2. Verify account information is displayed (name, number, balance)
3. Verify transaction list is displayed
4. Count transactions (should be 15-20)
5. Verify transactions have: date, description, amount, balance
6. Verify newest transaction is at the top
7. Switch to `/accounts/savings`
8. Verify different transactions are displayed

**Expected behavior**:
- **First Load**: If no transactions exist in localStorage, demo transactions are generated
- **Subsequent Loads**: Same transactions persist from localStorage
- Transactions sorted by date (newest first)
- Each transaction shows running balance
- Mix of debits (negative amounts) and credits (positive amounts)

**Transaction Examples**:
```
Grocery Store Purchase      -$45.67    Balance: $2,497.33
Salary Deposit              +$3,200.00 Balance: $2,543.00
Utility Bill Payment        -$127.50   Balance: $2,670.50
```

---

### Phase 4: Dedicated Transfers Page

**What it does**: Provides isolated interface for transferring money between accounts

**How to test**:
1. Navigate to `/transfers`
2. Fill out transfer form:
   - Source: Checking
   - Destination: Savings
   - Amount: $100.00
3. Submit transfer
4. Verify success message appears
5. Navigate to `/accounts/checking`
6. Verify new transaction appears: "Transfer to Savings" -$100.00
7. Navigate to `/accounts/savings`
8. Verify new transaction appears: "Transfer from Checking" +$100.00

**Expected behavior**:
- Transfer functionality works as before
- **NEW**: Transfer creates two transaction records (debit and credit)
- Transaction records appear in both account histories
- Transaction balances reflect updated account balances
- Transactions appear at the top of the list (most recent)

---

## Data Inspection

### View Transaction Data in Browser Console

Open browser DevTools (F12) and run:

```javascript
// View all transaction data
JSON.parse(localStorage.getItem('lendyr_transactions'))

// View transactions for checking account
const allTxns = JSON.parse(localStorage.getItem('lendyr_transactions'));
allTxns['acct-001-checking']

// Count transactions
allTxns['acct-001-checking'].length  // Should be 15-20

// View most recent transaction
allTxns['acct-001-checking'][0]
```

### Reset Transaction Data

To regenerate demo transactions:

```javascript
// Clear transaction data
localStorage.removeItem('lendyr_transactions')

// Refresh page - new demo transactions will be generated
location.reload()
```

### View Account Balances

```javascript
JSON.parse(localStorage.getItem('lendyr_account_balances'))
```

---

## Testing Checklist

### Functional Testing

- [ ] **Navigation**: All navigation links work and show active state
- [ ] **Deep Linking**: Direct URL access works (e.g., `/accounts/checking`)
- [ ] **Page Refresh**: Refreshing page maintains correct state
- [ ] **Browser Navigation**: Back/forward buttons work correctly
- [ ] **Account Overview**: Both accounts displayed with correct balances
- [ ] **Account Details**: Account info and transactions display correctly
- [ ] **Transaction Count**: 15-20 transactions per account
- [ ] **Transaction Order**: Newest transactions appear first
- [ ] **Transaction Data**: Date, description, amount, balance all present
- [ ] **Transfer Flow**: Transfer creates transaction records in both accounts
- [ ] **Balance Consistency**: Transaction balances match account balances
- [ ] **Persistence**: Transactions persist across page reloads

### Responsive Testing

Test on different screen sizes:

- [ ] **Mobile** (320px width): Navigation is responsive
- [ ] **Tablet** (768px width): Layout adapts appropriately
- [ ] **Desktop** (1200px+ width): Full layout displayed

### Accessibility Testing

- [ ] **Keyboard Navigation**: Tab through navigation links
- [ ] **Active Link Indication**: Active page clearly indicated
- [ ] **Focus Management**: Focus moves correctly during navigation
- [ ] **Screen Reader**: Navigation links have proper labels

### Error Handling

- [ ] **Invalid Account Type**: Navigating to `/accounts/invalid` handles gracefully
- [ ] **Missing Account Data**: Missing account displays error message
- [ ] **localStorage Unavailable**: App handles missing localStorage gracefully
- [ ] **Failed Transfer**: Transfer errors don't create transaction records

---

## Development Workflow

### Making Changes

1. **Edit Component**:
   ```bash
   # Example: Update Navigation component
   open src/components/Navigation.jsx
   ```

2. **Hot Reload**: Vite automatically reloads on file save

3. **Check Console**: Verify no errors in browser console

4. **Test Feature**: Manually test the changed functionality

5. **Lint Code**:
   ```bash
   npm run lint
   ```

6. **Build Check**:
   ```bash
   npm run build
   ```

### Debugging Tips

**Navigation not appearing**:
- Check that Navigation component is imported in App.jsx
- Verify routes are wrapped in ProtectedRoute
- Check that user is authenticated

**Transactions not loading**:
- Open browser console and check for errors
- Verify localStorage contains `lendyr_transactions` key
- Check that accountId is correct in TransactionService calls

**Active link not highlighting**:
- Verify NavLink component is used (not Link)
- Check that className callback is implemented correctly
- Inspect CSS for active link styles

**Transfer not creating transactions**:
- Verify TransferService.executeTransfer() is updated
- Check browser console for TransactionService errors
- Verify TransactionService.addTransaction() is being called

---

## File Structure

```
src/
├── components/
│   ├── Navigation.jsx           (NEW - Phase 1)
│   ├── Navigation.module.css    (NEW - Phase 1)
│   ├── TransactionList.jsx      (NEW - Phase 3)
│   └── TransactionList.module.css (NEW - Phase 3)
├── pages/
│   ├── AccountOverviewPage.jsx      (NEW - Phase 2)
│   ├── AccountOverviewPage.module.css (NEW - Phase 2)
│   ├── AccountDetailsPage.jsx       (NEW - Phase 3)
│   ├── AccountDetailsPage.module.css (NEW - Phase 3)
│   ├── TransfersPage.jsx            (NEW - Phase 4)
│   └── TransfersPage.module.css     (NEW - Phase 4)
├── services/
│   ├── TransactionService.js    (NEW - Phase 3)
│   └── TransferService.js       (UPDATED - Phase 4)
└── App.jsx                      (UPDATED - Phase 1)
```

---

## Common Issues & Solutions

### Issue: "Cannot find module 'react-router-dom'"

**Solution**:
```bash
npm install react-router-dom
```

### Issue: Transactions not persisting after page refresh

**Solution**:
- Check browser console for localStorage errors
- Verify localStorage is not disabled in browser settings
- Check that TransactionService is correctly writing to localStorage

### Issue: Navigation links not styled correctly

**Solution**:
- Verify `NavLink` is imported from 'react-router-dom'
- Check that `className` prop uses a callback function
- Inspect CSS module to ensure styles are defined

### Issue: Transfer creates transaction but balance is wrong

**Solution**:
- Verify balance calculation in TransferService includes the transfer amount
- Check that transaction balance matches updated account balance
- Verify amount sign is correct (negative for debit, positive for credit)

---

## Performance Notes

**Transaction Data Size**:
- 50 transactions × 2 accounts × 300 bytes ≈ 30 KB
- Well within localStorage 5MB limit
- No performance impact on page load

**Page Load Times**:
- Account Overview: < 100ms (reads from localStorage)
- Account Details: < 200ms (reads transactions from localStorage)
- Navigation: Instant (client-side routing, no network requests)

**Recommended Limits**:
- Maximum 50 transactions per account
- Trim oldest transactions when limit reached
- Consider pagination if expanding beyond demo scope

---

## Next Steps

After completing all phases:

1. **User Testing**: Have users test the complete navigation flow
2. **Accessibility Audit**: Run automated accessibility checks
3. **Performance Audit**: Verify page load times meet success criteria
4. **Code Review**: Review all new components and services
5. **Documentation**: Update main README with new feature information
6. **Merge to Main**: Merge feature branch after validation

---

## Support Resources

**Specification Documents**:
- [spec.md](./spec.md) - Feature specification and requirements
- [plan.md](./plan.md) - Implementation plan and technical decisions
- [data-model.md](./data-model.md) - Entity definitions and data structures
- [service-contracts.md](./service-contracts.md) - Service API specifications
- [research.md](./research.md) - Technology decisions and rationale

**Reference Documentation**:
- React Router 6: https://reactrouter.com/
- Vite: https://vitejs.dev/
- localStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

---

## Demo Script

Use this script for stakeholder demos:

1. **Login**: "Let me log in with our demo account..."
2. **Navigation**: "You'll notice we now have a navigation menu at the top..."
3. **Overview**: "The overview page shows all accounts at a glance..."
4. **Details**: "Clicking an account shows detailed transaction history..."
5. **Scroll Transactions**: "Here we can see recent purchases, deposits, and transfers..."
6. **Navigate to Transfers**: "The transfers page is now separate and focused..."
7. **Execute Transfer**: "Let me transfer $100 from checking to savings..."
8. **Show Transaction Created**: "And now we can see that transfer in the transaction history..."

**Key Talking Points**:
- Clean navigation structure
- Transaction history for financial tracking
- Demo data that looks realistic
- Fast, responsive page transitions
- Dark theme matching the Lendyr Red brand
