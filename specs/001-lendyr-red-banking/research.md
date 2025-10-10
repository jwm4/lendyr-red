# Research: Lendyr Red Banking Web Application

**Date**: 2025-10-09
**Feature**: 001-lendyr-red-banking
**Purpose**: Resolve technology decisions and research best practices for demo banking application

## Overview

This document captures research decisions for building a frontend-only demo banking application that demonstrates software development best practices. All decisions prioritize simplicity, learning value, and alignment with constitutional principles.

## Technology Stack Decisions

### 1. Frontend Framework: React 18+

**Decision**: Use React 18+ with functional components and hooks

**Rationale**:
- **Simplicity**: React has gentle learning curve and excellent documentation
- **Community Support**: Largest frontend community, abundant learning resources
- **Best Practices**: Well-established patterns for component structure, state management, and testing
- **Educational Value**: Most widely taught framework, making code examples accessible to broadest audience
- **Constitutional Alignment**: Meets "Technology Simplicity" and "Best Practices First" principles

**Alternatives Considered**:
- **Vue.js**: Simpler than React but smaller community and fewer enterprise examples
- **Vanilla JavaScript**: Maximum simplicity but would require building too much infrastructure, violating efficiency
- **Angular**: Too complex for a demo app, steeper learning curve
- **Svelte**: Innovative but smaller community, less established best practices

**Best Practices to Follow**:
- Functional components with hooks (no class components)
- Single responsibility principle for components
- Props drilling limit of 2 levels (use Context for deeper state)
- Meaningful component names (LoginForm, AccountCard, not Component1)
- One component per file

### 2. Language: JavaScript (ES6+) with Vite

**Decision**: JavaScript ES6+ with Vite build tool

**Rationale**:
- **Accessibility**: JavaScript more accessible than TypeScript for learners
- **Simplicity**: No type system complexity to explain in demo code
- **Speed**: Vite provides instant dev server startup and fast builds
- **Modern Tooling**: Supports latest JavaScript features out of box
- **Constitutional Alignment**: Simpler than TypeScript for educational purposes

**Alternatives Considered**:
- **TypeScript**: Better for production but adds complexity for demo/learning scenarios
- **Create React App**: Slower builds, more configuration overhead, being deprecated
- **Next.js**: Over-engineered for frontend-only app with no SSR needs

**Best Practices to Follow**:
- Use ES6+ features (arrow functions, destructuring, template literals)
- Consistent file naming (camelCase for utilities, PascalCase for components)
- ESLint for code quality (Airbnb or Standard config)
- Prettier for formatting consistency

### 3. State Management: React Context + useState/useReducer

**Decision**: Built-in React state management (Context API, useState, useReducer)

**Rationale**:
- **Simplicity**: No external state management library needed
- **Sufficient for Scope**: Application state is simple (user session, account balances)
- **Educational Value**: Demonstrates core React patterns without additional framework
- **Constitutional Alignment**: Avoids over-engineering, uses built-in solutions

**Alternatives Considered**:
- **Redux**: Over-engineered for this simple app, adds significant boilerplate
- **Zustand/Jotai**: Simpler than Redux but still unnecessary for this scope
- **MobX**: Adds reactivity paradigm complexity

**State Structure**:
```javascript
// AuthContext - manages login state and current user
{
  isAuthenticated: boolean,
  currentUser: User | null,
  login: (username, password) => Promise,
  logout: () => void
}

// AccountContext - manages account data
{
  accounts: { checking: Account, savings: Account },
  transfer: (from, to, amount) => Promise,
  refreshBalances: () => void
}
```

### 4. Styling: CSS Modules + Tailwind CSS (optional utility layer)

**Decision**: CSS Modules as primary styling approach

**Rationale**:
- **Scoping**: Automatic CSS scoping prevents style conflicts
- **Simplicity**: Familiar CSS syntax, no new language to learn
- **Best Practices**: Demonstrates component-based styling patterns
- **Maintainability**: Easy to locate styles (same directory as component)

**Optional**: Tailwind CSS for utility classes (spacing, flex, grid)
- Only if it accelerates development without overwhelming the demo
- Use sparingly to maintain readability

**Alternatives Considered**:
- **Styled-components**: Adds CSS-in-JS complexity
- **Sass/SCSS**: Extra build step and syntax to learn
- **Plain CSS**: No scoping, harder to maintain in larger apps
- **Tailwind-only**: Can create very long className strings, reduces readability

**Best Practices to Follow**:
- One CSS Module file per component
- CSS custom properties for theme (colors, including red accents)
- BEM naming convention within modules for clarity
- Mobile-first responsive design (even if desktop-primary)

### 5. Testing Framework: Vitest + React Testing Library

**Decision**: Vitest for test runner, React Testing Library for component testing

**Rationale**:
- **Vite Integration**: Vitest designed for Vite, shares config
- **Speed**: Faster than Jest with Vite projects
- **Best Practices**: React Testing Library encourages testing user behavior, not implementation
- **Educational Value**: Demonstrates modern testing approaches

**Alternatives Considered**:
- **Jest**: Slower with Vite, requires additional config
- **Cypress/Playwright**: Too heavy for simple integration tests, better for E2E

**Testing Approach**:
- Unit tests for utility functions (formatCurrency, validateAmount)
- Integration tests for user flows (login → view balances → transfer)
- Focus on user-facing behavior, not internal state

### 6. Session Storage: localStorage

**Decision**: localStorage for session persistence

**Rationale**:
- **Simplicity**: Native browser API, no library needed
- **Persistence**: Survives page refreshes (better UX for demo)
- **Appropriate Scope**: Suitable for client-side session simulation

**Alternatives Considered**:
- **sessionStorage**: Cleared on tab close, worse UX for demo
- **Cookies**: Unnecessary complexity for client-only app
- **IndexedDB**: Over-engineered for simple key-value storage

**Data Stored**:
- Current user session (username, authentication status)
- Account balances (updated after transfers)

### 7. Form Validation: Native HTML5 + Custom JavaScript

**Decision**: HTML5 validation attributes + custom validation functions

**Rationale**:
- **Progressive Enhancement**: Works without JavaScript
- **Simplicity**: No validation library needed
- **Educational Value**: Demonstrates HTML5 features and JavaScript validation patterns
- **Accessibility**: Native browser validation integrates with screen readers

**Alternatives Considered**:
- **Formik**: Adds complexity for simple forms
- **React Hook Form**: Better than Formik but still overkill
- **Yup/Zod**: Schema validation libraries unnecessary for this scope

**Validation Requirements**:
- Login: Required fields, min length for password
- Transfer: Required fields, positive number, sufficient funds, prevent same-account transfer

## Design Decisions

### Color Scheme

**Primary Color**: Moderate red (#C63D3D or similar - not too bright)
**Accents**: Use red for:
- Primary buttons (Login, Transfer)
- Active navigation elements
- Important notifications/alerts
- Brand elements (logo, header)

**Balanced with**:
- Neutral grays for backgrounds and text
- White for card backgrounds
- Blue/green for success states
- Orange for warnings

**Rationale**: Red should enhance the interface without dominating. Use the 60-30-10 rule:
- 60% neutral (grays, white)
- 30% complementary (blues, subtle colors)
- 10% red accents (calls-to-action, branding)

### Component Architecture

**Pages** (2):
- LoginPage: Login form, branding, error display
- DashboardPage: Account cards, transfer form, logout

**Components** (~8-10):
- LoginForm: Username/password inputs, submit button, error display
- AccountCard: Account name, balance display, card styling
- TransferForm: Source/dest selectors, amount input, submit, confirmation
- Header: App branding, logout button (when authenticated)
- ErrorMessage: Reusable error display component
- LoadingSpinner: Loading state indicator (if needed)
- SuccessMessage: Transfer confirmation display

**Services** (3):
- AuthService: login(), logout(), checkAuth(), mock credential validation
- AccountService: getAccounts(), getBalance(), mock data retrieval
- TransferService: executeTransfer(), validateTransfer(), balance updates

**Utilities** (~3-5):
- formatCurrency(amount): Returns "$1,234.56" format
- validateAmount(value): Returns true if valid positive number
- validateTransfer(from, to, amount, accounts): Returns errors array or null

## Mock Data Structure

### Customer Data
```javascript
const mockCustomers = [
  {
    id: "cust-001",
    username: "demo",
    password: "demo123", // Plain text OK for demo (document this limitation)
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.johnson@example.com"
  },
  {
    id: "cust-002",
    username: "sarah",
    password: "test456",
    firstName: "Sarah",
    lastName: "Martinez",
    email: "sarah.m@example.com"
  }
];
```

### Account Data
```javascript
const mockAccounts = {
  "cust-001": {
    checking: {
      id: "acct-001-checking",
      type: "checking",
      balance: 2543.67,
      accountNumber: "****1234"
    },
    savings: {
      id: "acct-001-savings",
      type: "savings",
      balance: 10891.24,
      accountNumber: "****5678"
    }
  }
  // ... more customers
};
```

### Transfer Record (for potential future history feature)
```javascript
const transfer = {
  id: "txn-" + Date.now(),
  from: "acct-001-checking",
  to: "acct-001-savings",
  amount: 250.00,
  timestamp: new Date().toISOString(),
  status: "completed"
};
```

## Accessibility Considerations

Following WCAG 2.1 AA standards:

1. **Semantic HTML**: Use proper elements (button, form, label, header, main)
2. **Keyboard Navigation**: All interactive elements keyboard accessible
3. **ARIA Labels**: Screen reader support for dynamic content
4. **Color Contrast**: Ensure red accents meet 4.5:1 contrast ratio for text
5. **Focus Indicators**: Visible focus states on all interactive elements
6. **Error Identification**: Clear, programmatically associated error messages

## Development Principles Demonstrated

Document which principle each feature demonstrates:

1. **Login Flow (P1)**:
   - **Principles**: Form validation, error handling, secure state management patterns
   - **Patterns**: Controlled components, Context for auth state

2. **View Balances (P2)**:
   - **Principles**: Data formatting, component composition, separation of concerns
   - **Patterns**: Presentational components, custom formatting utilities

3. **Transfer Money (P3)**:
   - **Principles**: Complex form validation, state updates, optimistic UI patterns
   - **Patterns**: Multi-step validation, immediate user feedback, state synchronization

## Security Disclaimers

**Critical**: Document in README and code comments:

1. **Not Production-Ready**: This is a demo application
2. **Password Storage**: Plain text passwords in mock data (never do in production)
3. **No Encryption**: No data encryption (localStorage is plain text)
4. **Client-Side Only**: All validation client-side (easily bypassed)
5. **No Rate Limiting**: No protection against brute force

**Purpose**: Clearly label this as educational to prevent misuse of patterns

## Performance Targets

- **Initial Load**: <2 seconds on typical broadband
- **Login Response**: Immediate (<100ms) - no network call
- **Dashboard Render**: <500ms - simple component tree
- **Transfer Processing**: <100ms - client-side state update

These targets are easily achievable with frontend-only architecture.

## Browser Compatibility

**Target**: Modern evergreen browsers (last 2 versions)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**No Support**: IE11 or older browsers

**Why**: Allows use of modern JavaScript features without polyfills, keeping code simple and educational.

## Technical Context Updates

Based on research above, update plan.md Technical Context:

- **Language/Version**: JavaScript ES6+ with Vite 5.x
- **Primary Dependencies**: React 18+, React Router 6, Vitest, React Testing Library
- **Testing**: Vitest + React Testing Library
- **Performance Goals**: Login <30s, Dashboard <2s, Transfer <1min (all exceeded by frontend-only architecture)

## Next Steps

Phase 1 will generate:
1. **data-model.md**: Entity definitions (Customer, Account, Transfer) with fields and relationships
2. **contracts/mock-api.md**: Mock service contracts for Auth, Account, and Transfer services
3. **quickstart.md**: Step-by-step guide to run the application locally

All decisions above align with constitutional principles:
- ✅ Best Practices First: Industry-standard React patterns
- ✅ UI-First Development: Frontend-only with mock data
- ✅ Clear Code Examples: Each feature demonstrates specific principles
- ✅ Technology Simplicity: Minimal dependencies, well-established tools
