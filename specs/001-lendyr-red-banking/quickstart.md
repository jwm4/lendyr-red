# Quickstart Guide: Lendyr Red Banking Web Application

**Version**: 1.0
**Date**: 2025-10-09
**Audience**: Developers setting up the demo application

## Overview

This quickstart guide walks you through setting up, running, and exploring the Lendyr Red banking demo application. You'll be able to run the application locally, test all features, and understand the codebase structure.

**Time to Complete**: ~15 minutes

## Prerequisites

Before you begin, ensure you have:

- **Node.js**: Version 18.x or higher ([Download](https://nodejs.org/))
- **npm**: Version 9.x or higher (comes with Node.js)
- **Modern Web Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **Code Editor**: VS Code, Sublime Text, or your preferred editor
- **Git**: For cloning the repository (if applicable)

**Verify Prerequisites**:
```bash
node --version  # Should show v18.x or higher
npm --version   # Should show 9.x or higher
```

## Step 1: Project Setup

### Clone or Navigate to Repository

```bash
# If cloning from repository
git clone [repository-url]
cd lendyr-red

# Or navigate to existing project
cd path/to/lendyr-red
```

### Install Dependencies

```bash
npm install
```

This installs:
- React 18+
- React Router 6
- Vite 5.x
- Vitest & React Testing Library
- ESLint & Prettier (code quality tools)

**Expected Output**: Dependencies installed successfully (~30-60 seconds)

## Step 2: Start Development Server

```bash
npm run dev
```

**Expected Output**:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

The application is now running at **http://localhost:5173/**

## Step 3: Access the Application

1. Open your browser and navigate to **http://localhost:5173/**
2. You should see the Lendyr Red login page with:
   - Lendyr branding (with red accents)
   - Username field
   - Password field
   - Login button

## Step 4: Login with Demo Credentials

Use one of the pre-configured demo accounts:

**Account 1**:
- Username: `demo`
- Password: `demo123`

**Account 2**:
- Username: `sarah`
- Password: `test456`

**Steps**:
1. Enter username: `demo`
2. Enter password: `demo123`
3. Click "Login" button
4. You should be redirected to the dashboard

**Expected Result**: Dashboard displays two account cards (Checking and Savings) with balances

## Step 5: Explore Features

### Feature 1: View Account Balances (User Story P2)

On the dashboard, you should see:

**Checking Account**:
- Account type label: "Checking"
- Balance formatted as currency: e.g., "$2,543.67"
- Masked account number: "****1234"

**Savings Account**:
- Account type label: "Savings"
- Balance formatted as currency: e.g., "$10,891.24"
- Masked account number: "****5678"

**Test**:
- Verify all dollar amounts have 2 decimal places
- Verify red accent colors are visible but not overwhelming
- Verify account information is clearly labeled

### Feature 2: Transfer Money (User Story P3)

**Steps**:
1. Click "Transfer Money" button on dashboard
2. Transfer form appears with three fields:
   - From Account (dropdown)
   - To Account (dropdown)
   - Amount (number input)

**Test 1: Successful Transfer**
1. Select "Checking" as From Account
2. Select "Savings" as To Account
3. Enter amount: `100`
4. Click "Transfer" button
5. **Expected**:
   - Success message displays with transfer details
   - Checking balance decreases by $100.00
   - Savings balance increases by $100.00
   - Balances update immediately on dashboard

**Test 2: Insufficient Funds Error**
1. Select "Checking" as From Account
2. Select "Savings" as To Account
3. Enter amount larger than checking balance (e.g., `999999`)
4. Click "Transfer" button
5. **Expected**: Error message "Insufficient funds in source account"

**Test 3: Invalid Amount Error**
1. Select source and destination accounts
2. Enter amount: `0` or `-50`
3. Click "Transfer" button
4. **Expected**: Error message "Transfer amount must be greater than zero"

**Test 4: Same Account Error**
1. Select "Checking" for both From and To accounts
2. Enter valid amount
3. Click "Transfer" button
4. **Expected**: Error message "Cannot transfer to the same account"

### Feature 3: Session Persistence

**Test Browser Refresh**:
1. While logged in on the dashboard, refresh the page (F5 or Cmd+R)
2. **Expected**: You remain logged in, dashboard reloads with current balances

**Test Logout**:
1. Click "Logout" button (in header or dashboard)
2. **Expected**: Redirected to login page, session cleared

**Test Unauthenticated Access**:
1. After logging out, try navigating directly to dashboard URL
2. **Expected**: Automatically redirected to login page

### Feature 4: Form Validation

**Login Form Validation**:
1. Leave username field empty, click Login
2. **Expected**: Validation message "Username is required"
3. Leave password field empty, click Login
4. **Expected**: Validation message "Password is required"
5. Enter invalid credentials, click Login
6. **Expected**: Error message "Invalid username or password"

**Transfer Form Validation**:
1. Try submitting transfer form with empty amount
2. **Expected**: Validation message "Amount is required"
3. Try entering non-numeric value (e.g., "abc")
4. **Expected**: Validation prevents non-numeric input or shows error

## Step 6: Inspect Mock Data

Open browser DevTools (F12) and navigate to **Application** → **Local Storage** → **http://localhost:5173**

You should see:

**Key**: `lendyr_current_user`
**Value**: `"cust-001"` (the logged-in customer ID)

**Key**: `lendyr_account_balances` (appears after first transfer)
**Value**: JSON object with updated account balances
```json
{
  "acct-001-checking": 2443.67,
  "acct-001-savings": 10991.24
}
```

**Test**:
1. Clear localStorage (right-click → Clear)
2. Refresh the page
3. **Expected**: Account balances reset to original mock values

## Step 7: Run Tests

### Run All Tests

```bash
npm test
```

**Expected Output**:
```
✓ src/services/AuthService.test.js (X tests)
✓ src/services/AccountService.test.js (X tests)
✓ src/services/TransferService.test.js (X tests)
✓ src/utils/formatCurrency.test.js (X tests)
✓ src/components/LoginForm.test.jsx (X tests)

Test Files  X passed (X)
Tests  XX passed (XX)
Duration  XXXms
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

Tests automatically re-run when files change (useful during development).

### Run Tests with Coverage

```bash
npm test -- --coverage
```

Displays code coverage report showing which lines are tested.

## Step 8: Build for Production

### Create Production Build

```bash
npm run build
```

**Expected Output**:
```
vite v5.x.x building for production...
✓ XXX modules transformed.
dist/index.html                  X.XX kB
dist/assets/index-XXXXX.js       XX.XX kB
dist/assets/index-XXXXX.css      X.XX kB
✓ built in XXXs
```

Production files are in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

Opens production build at **http://localhost:4173/**

**Test**: Verify all features work identically in production build

## Project Structure Overview

```
lendyr-red/
├── src/
│   ├── components/         # React UI components
│   │   ├── LoginForm.jsx
│   │   ├── AccountCard.jsx
│   │   ├── TransferForm.jsx
│   │   └── Header.jsx
│   ├── pages/              # Page components
│   │   ├── LoginPage.jsx
│   │   └── DashboardPage.jsx
│   ├── services/           # Business logic services
│   │   ├── AuthService.js
│   │   ├── AccountService.js
│   │   └── TransferService.js
│   ├── data/               # Mock data
│   │   ├── mockCustomers.js
│   │   └── mockAccounts.js
│   ├── utils/              # Utility functions
│   │   ├── formatCurrency.js
│   │   ├── validateAmount.js
│   │   └── roundToTwoDecimals.js
│   ├── styles/             # Global styles and CSS modules
│   │   ├── theme.css       # Color scheme (red accents)
│   │   └── global.css
│   ├── App.jsx             # Root component with routing
│   └── main.jsx            # Application entry point
├── tests/
│   ├── integration/        # Integration tests
│   └── unit/               # Unit tests
├── public/
│   └── index.html          # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## Development Principles Demonstrated

As you explore the code, look for these software development principles:

### User Story P1: Login (Authentication)
- **Principle**: Secure state management patterns
- **Code**: `src/services/AuthService.js` - Context-based session management
- **Pattern**: Separation of concerns (service layer vs UI layer)

### User Story P2: View Balances (Data Display)
- **Principle**: Component composition and data formatting
- **Code**: `src/components/AccountCard.jsx` - Reusable presentational component
- **Code**: `src/utils/formatCurrency.js` - Single-responsibility utility function

### User Story P3: Transfer Money (Complex Forms)
- **Principle**: Multi-step validation and state synchronization
- **Code**: `src/services/TransferService.js` - Business logic validation
- **Code**: `src/components/TransferForm.jsx` - Form state management with React hooks

### Cross-Cutting Concerns
- **Error Handling**: Consistent error response format across all services
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation support
- **Testing**: Unit tests for business logic, integration tests for user flows
- **Code Quality**: ESLint for code standards, Prettier for formatting

## Common Issues & Troubleshooting

### Issue: Port 5173 Already in Use

**Solution**:
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill

# Or use different port
npm run dev -- --port 3000
```

### Issue: Dependencies Not Installing

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tests Failing

**Solution**:
```bash
# Ensure all dependencies installed
npm install

# Run tests in verbose mode
npm test -- --reporter=verbose
```

### Issue: Balances Not Updating After Transfer

**Solution**:
1. Open DevTools → Console
2. Check for JavaScript errors
3. Verify localStorage `lendyr_account_balances` is being updated
4. Try clearing localStorage and refreshing

### Issue: Stuck on Login Page After Valid Credentials

**Solution**:
1. Check browser console for errors
2. Verify `lendyr_current_user` is set in localStorage
3. Check routing configuration in `src/App.jsx`

## Next Steps

### For Developers

1. **Review Code**: Start with `src/services/` to understand business logic
2. **Modify Mock Data**: Edit `src/data/mockCustomers.js` to add more demo users
3. **Extend Features**: Add transaction history, account details page, etc.
4. **Customize Theme**: Modify `src/styles/theme.css` to adjust red accent colors

### For Learners

1. **Component Structure**: Study how React components are organized by responsibility
2. **State Management**: Examine Context API usage for authentication and account state
3. **Testing Patterns**: Review test files to understand React Testing Library best practices
4. **Best Practices**: Look for comments explaining "why" decisions were made

### For Demos/Presentations

1. **Reset Demo**: Clear localStorage to reset to initial state
2. **Prepare Scenarios**: Create script showing successful transfer, error handling, logout
3. **Highlight Principles**: Point out code sections demonstrating specific patterns
4. **Show DevTools**: Demonstrate localStorage, React DevTools, network tab (showing no backend calls)

## Additional Resources

- **React Documentation**: https://react.dev
- **Vite Guide**: https://vitejs.dev/guide
- **React Testing Library**: https://testing-library.com/react
- **Accessibility Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/

## Security Disclaimer

**⚠️ IMPORTANT**: This is a demonstration application only.

- **Not Production-Ready**: Do not use in real banking applications
- **No Real Security**: Passwords stored in plain text, no encryption
- **Client-Side Only**: All validation can be bypassed
- **Educational Purpose**: Designed to illustrate development patterns, not security best practices

For production applications, implement:
- Server-side authentication with encrypted passwords
- HTTPS/TLS encryption
- Backend validation and authorization
- Rate limiting and fraud detection
- Secure session management with httpOnly cookies
- CSRF protection
- Regular security audits

## Support

For questions or issues:
1. Check this quickstart guide
2. Review inline code comments
3. Consult `data-model.md` for entity definitions
4. Review `service-contracts.md` for API documentation
5. Check `research.md` for technology decision rationale

---

**Ready to start building?** Run `npm install && npm run dev` and start exploring!
