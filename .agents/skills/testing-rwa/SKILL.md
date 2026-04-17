# Testing the Cypress Real World App (RWA)

## Overview
The RWA is a full-stack payment application (React + Express + lowdb). Testing involves running the dev server and exercising golden-path flows in the browser.

## Dev Server Setup

```bash
# Kill any lingering node processes first to avoid port conflicts
pkill -f node || true

# Start dev server (frontend :3000, backend API :3001)
yarn dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- The dev server seeds the database automatically on startup from `data/database-seed.json`
- If ports 3000/3001 are already in use, kill existing processes first

## Seed Users

All seed users share the same password (configured via `SEED_DEFAULT_USER_PASSWORD` env var, stored as a Devin secret).

| Username | Full Name | User ID |
|---|---|---|
| Heath93 | Ted Parisian | uBmeaz5pX |
| Arvilla_Hegmann | Kristian Bradtke | GjWovtg2hr |
| Dina20 | Darrel Ortiz | _XblMqbuoP |
| Reyes.Osinski | Ruthie Prosacco | M1ty1gR8B3 |
| Judah_Dietrich50 | Lia Rosenbaum | WHjJ4qR2R2 |

Heath93 is the primary test user with a starting balance of ~$1,509.53.

## Key data-test Attributes

The app uses `data-test` attributes throughout for test targeting:

### Auth
- `signin-username` / `signin-password` / `signin-submit` — Sign in form
- `signup-*` — Sign up form fields

### Navigation
- `sidenav-home` / `sidenav-user-settings` / `sidenav-bankaccounts` / `sidenav-notifications` / `sidenav-signout` — Sidebar links
- `nav-top-new-transaction` — "$ New" button in top navbar
- `nav-top-notifications-link` / `nav-top-notifications-count` — Notifications bell
- `nav-public-tab` / `nav-contacts-tab` / `nav-personal-tab` — Transaction feed tabs

### Transactions
- `transaction-create-amount-input` / `transaction-create-description-input` — Payment form fields
- `transaction-create-submit-payment` / `transaction-create-submit-request` — Pay/Request buttons

### User Settings
- `user-settings-firstName-input` / `user-settings-lastName-input` / `user-settings-email-input` / `user-settings-phoneNumber-input` — Form fields
- `user-settings-submit` — Save button

## Golden-Path Test Flows

### 1. Login
1. Navigate to http://localhost:3000 (redirects to /signin)
2. Enter username and password
3. Click Sign In
4. Verify sidebar shows user info and balance

### 2. Transaction Feeds
- Click Everyone / Friends / Mine tabs
- URLs: `/` (everyone), `/contacts` (friends), `/personal` (mine)
- Each tab filters transactions differently

### 3. Create Payment
1. Click "$ New" button → `/transaction/new`
2. Step 1: Select a contact from the list
3. Step 2: Enter amount and note, click Pay or Request
4. Step 3: Verify completion message and balance update
- Balance updates in real-time in the sidebar after payment

### 4. Notifications
- Click bell icon → `/notifications`
- Shows list of notifications with dismiss buttons
- Badge count matches notification list length

### 5. User Settings
- Click "My Account" → `/user/settings`
- Form pre-filled with user's first name, last name, email, phone
- Save button submits updates

### 6. Logout
- Click "Logout" in sidebar
- Redirects to `/signin` with empty form fields

## Tips

- The app uses XState for auth state management. After login, the auth state is "authorized" — if you see the sign-in page unexpectedly, the session may have expired.
- Some list item elements (like user contacts in the transaction create flow) may not be directly clickable via devinid — use coordinate-based clicking as a fallback.
- The `data/database.json` file is modified during testing (e.g., when creating transactions). The seed data is restored on dev server restart.
- The app uses Material-UI components, so buttons may have nested spans — click the outer element.
- Install `wmctrl` (`sudo apt-get install -y wmctrl`) to maximize the browser window before recording.

## Devin Secrets Needed

- `SEED_DEFAULT_USER_PASSWORD` — Password for all seed users (used for login during testing)
