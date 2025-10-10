# Lendyr Red - Banking Demo Application

A modern, responsive banking demo application built with React to illustrate software development best practices.

## Overview

Lendyr Red is a demonstration web application for Lendyr, a fictional financial institution. This project showcases clean code architecture, modern UI/UX design patterns, and industry-standard development practices without requiring a backend server.

## Features

- **Customer Authentication** - Secure login with session management
- **Account Dashboard** - View checking and savings account balances
- **Money Transfers** - Transfer funds between accounts with validation
- **Responsive Design** - Works seamlessly across desktop, tablet, and mobile devices
- **Accessibility** - WCAG 2.1 AA compliant for inclusive user experience

## Tech Stack

- **React 18.2** - Modern UI library with hooks
- **React Router 6** - Client-side routing with protected routes
- **Vite 5.x** - Fast build tool and dev server
- **CSS Modules** - Scoped, maintainable styling
- **ESLint + Prettier** - Code quality and formatting
- **Vitest** - Unit testing framework

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jwm4/lendyr-red.git
cd lendyr-red
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Demo Credentials

Use these credentials to log in and explore the application:

| Username | Password | Description |
|----------|----------|-------------|
| demo | lendyr+red1 | Alex Johnson - Sample customer with active accounts |
| sarah | test456 | Sarah Martinez - Sample customer with different balances |

## Project Structure

```
lendyr-red/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── AccountCard.jsx
│   │   ├── AccountCard.module.css
│   │   ├── ErrorMessage.jsx
│   │   ├── ErrorMessage.module.css
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Layout.jsx
│   │   ├── Layout.module.css
│   │   ├── LoginForm.jsx
│   │   ├── LoginForm.module.css
│   │   ├── Navigation.jsx
│   │   ├── Navigation.module.css
│   │   ├── SuccessMessage.jsx
│   │   ├── SuccessMessage.module.css
│   │   ├── TransactionList.jsx
│   │   ├── TransactionList.module.css
│   │   ├── TransferForm.jsx
│   │   └── TransferForm.module.css
│   ├── data/            # Mock data for demo
│   │   ├── mockAccounts.js
│   │   └── mockCustomers.js
│   ├── pages/           # Page-level components
│   │   ├── AccountDetailsPage.jsx
│   │   ├── AccountDetailsPage.module.css
│   │   ├── AccountOverviewPage.jsx
│   │   ├── AccountOverviewPage.module.css
│   │   ├── DashboardPage.jsx
│   │   ├── DashboardPage.module.css
│   │   ├── LoginPage.jsx
│   │   ├── LoginPage.module.css
│   │   ├── PlaceholderPage.jsx
│   │   ├── PlaceholderPage.module.css
│   │   ├── TransfersPage.jsx
│   │   └── TransfersPage.module.css
│   ├── services/        # Business logic layer
│   │   ├── AccountService.js
│   │   ├── AuthService.js
│   │   ├── TransactionService.js
│   │   └── TransferService.js
│   ├── styles/          # Global styles and theme
│   │   ├── global.css
│   │   └── theme.css
│   ├── utils/           # Utility functions
│   │   ├── formatCurrency.js
│   │   ├── roundToTwoDecimals.js
│   │   └── validateAmount.js
│   ├── App.jsx          # Root component with routing
│   └── main.jsx         # Application entry point
├── public/              # Static assets
│   └── logo.png
├── resources/           # Project resources
│   └── lendyr_red_logo.png
├── tests/               # Test files
│   ├── integration/
│   └── unit/
├── dist/                # Build output
├── package.json
├── vite.config.js
└── README.md
```

## Architecture

### Service Layer Pattern

The application uses a clean service layer to separate business logic from UI components:

- **AuthService** - Handles authentication and session management
- **AccountService** - Manages account data retrieval and updates
- **TransferService** - Validates and executes money transfers

### State Management

Uses React's built-in state management with:
- `useState` for component-level state
- `useEffect` for side effects and data loading
- localStorage for session persistence

### Routing

Protected routes ensure authenticated access:
- `/` - Login page (public)
- `/dashboard` - Account dashboard (protected)

## Design System

### Color Scheme (60-30-10 Rule)

- **60%** Neutral grays for backgrounds and surfaces
- **30%** Complementary colors (blue, green) for UI elements
- **10%** Red accent (#C63D3D) for brand identity and CTAs

### Responsive Breakpoints

- **Desktop**: > 768px - Full layout with side-by-side cards
- **Tablet**: 481px - 768px - Stacked layout with adjusted spacing
- **Mobile**: ≤ 480px - Optimized for small screens

## Available Scripts

### Development

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run preview      # Preview production build
```

### Code Quality

```bash
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

### Testing

```bash
npm run test         # Run unit tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Key Features in Detail

### Authentication
- Session-based authentication using localStorage
- Automatic logout on session expiry
- Protected route redirects for unauthorized access

### Account Management
- Real-time balance display
- Formatted currency values (USD)
- Account number masking for security

### Transfer System
- Client-side validation before submission
- Insufficient funds checking
- Instant balance updates
- Success/error feedback messages

## Development Principles

This project demonstrates:

1. **Component Composition** - Small, reusable components
2. **Separation of Concerns** - Clear boundaries between UI, logic, and data
3. **Accessibility First** - Semantic HTML, ARIA labels, keyboard navigation
4. **Mobile-First CSS** - Responsive design with progressive enhancement
5. **Code Quality** - ESLint + Prettier for consistent style
6. **PropTypes Validation** - Runtime type checking for component props

## Limitations

This is a demonstration application with the following limitations:

- **No Backend** - All data is stored in localStorage
- **Mock Authentication** - Passwords are stored in plain text (never do this in production!)
- **No Persistence** - Data resets when localStorage is cleared
- **Limited Security** - Not suitable for production use

## Future Enhancements

Potential features for learning exercises:

- Transaction history
- Account statements
- Bill payment functionality
- Multi-factor authentication
- Dark mode theme toggle
- Accessibility improvements (screen reader optimization)

## Contributing

This is a demonstration project. Feel free to fork and modify for your own learning purposes.

## License

This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

## Disclaimer

Lendyr Red is a demonstration application for software development principles. **Not for production use.** All data is fictional and stored locally in your browser.

