# DevCorp — React Native Technical Assessment

A Reference UI replication of the DevCorp corporate mobile app, built with **React Native (Expo SDK 56)**. It implements an authenticated **Login**, a **Dashboard** with charts, an **Employee Directory** with search, and a **Settings** screen with toggles and logout — all wired to the provided backend APIs.

> Note: This README was generated from the project brief and HTML mockups. The PNG UI references could not be loaded by the authoring model, so visual fidelity is targeted at the HTML designs (`Image 2/4/6/8/10/12.html`) and the design system spec (`Image 13.markdown`).

---

## Tech Stack

| Concern            | Choice                                              |
|--------------------|-----------------------------------------------------|
| Framework          | React Native 0.85 (Expo SDK 56)                     |
| Language           | TypeScript (strict)                                 |
| Navigation         | `@react-navigation` native-stack + bottom-tabs      |
| State Management   | Context API — `AuthContext` + `SettingsContext`     |
| HTTP               | Native `fetch` with typed service layer             |
| Secure Storage     | `expo-secure-store` (`AsyncStorage` fallback)       |
| Charts             | Custom charts (View-based bar chart + SVG donut)     |
| Icons              | `@expo/vector-icons` (MaterialIcons)                |

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node 24)
- The Expo Go app (or an Android/iOS emulator)

### Install & Run
```bash
cd DevCorp
npm install
npm start            # opens Expo DevTools
# then press:
#   a -> run on Android emulator/device
#   i -> run on iOS simulator
#   w -> run on web
```

### Test Credentials
| Field    | Value                |
|----------|----------------------|
| Username | `user@aemenersol.com`|
| Password | `Test@123`           |

> All API requests target `http://test-demo.aemenersol.com`. Cleartext traffic is enabled in `app.json` (`android.usesCleartextTraffic` + iOS `NSAppTransportSecurity`) so the HTTP endpoints work on-device.

---

## Project Structure

```
DevCorp/
├── App.tsx                     # App root: providers + RootNavigator
├── app.json                    # Expo config (cleartext, plugins)
└── src/
    ├── constants/
    │   ├── colors.ts           # Design-system colour tokens
    │   └── layout.ts           # Spacing, radius, typography tokens
    ├── theme/
    │   └── theme.ts            # Light + dark Theme objects
    ├── utils/
    │   ├── storage.ts          # Token persistence (secure w/ fallback)
    │   └── validation.ts       # Email / non-empty validators
    ├── services/
    │   └── api.ts              # APIError, login, fetchDashboard, helpers
    ├── context/
    │   ├── AuthContext.tsx     # token, signIn, signOut, dashboard state
    │   └── SettingsContext.tsx  # dark mode + notifications (persisted)
    ├── components/
    │   ├── AppText.tsx         # Themed typography primitive
    │   ├── Card.tsx            # Surface card w/ shadow
    │   ├── Button.tsx          # Primary / danger buttons
    │   ├── TextInput.tsx       # Input + Button components
    │   ├── Toggle.tsx          # Switch
    │   ├── Avatar.tsx          # Circular avatar w/ fallbacks
    │   ├── DevCorpHeader.tsx   # 160px primary header shell
    │   ├── BarChart.tsx        # Responsive bar chart (View based)
    │   ├── DonutChart.tsx     # SVG donut chart w/ centre label
    │   └── StateView.tsx       # Loading / Error states
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── HomeScreen.tsx      # Dashboard (charts)
    │   ├── InfoScreen.tsx      # Employee directory (search)
    │   └── SettingsScreen.tsx
    └── navigation/
        ├── RootNavigator.tsx   # Auth stack (Login ⇄ Main)
        └── MainTabs.tsx        # Bottom tabs + custom tab bar
```

---

## Architecture

### State management
Two Context providers mirror the two cross-cutting concerns of the app:

- **`AuthContext`** owns the bearer token, authentication flow and dashboard data. It bootstraps from secure storage on mount (token persistence) and exposes `signIn`, `signOut`, `loadDashboard` plus loading/error flags.
- **`SettingsContext`** owns appearance/prefs (`isDark`, `notifications`), persisted to `AsyncStorage`. It produces the active `Theme` object consumed by every component via `useSettings()`.

The UI reads theme tokens and request state from these hooks, keeping screens side-effect-light and consistent. Because Context here is read-mostly (theme + auth state) the approach scales without boilerplate, while staying trivially testable.

### Navigation & auth gating
`RootNavigator` reads `token` from `AuthContext` and conditionally renders either the `Login` screen or the `Main` tabs inside a native stack. On logout the token is cleared from storage and state, which re-renders the stack to the login route automatically — no manual `navigate()` calls.

### API layer
`src/services/api.ts` centralises network logic:
- `login(username, password)` → POST `/api/account/login`, extracts a bearer token from raw-string **or** JSON shapes, persists it, returns it.
- `fetchDashboard()` → GET `/api/dashboard` with `Authorization: Bearer <token>`, normalising missing arrays to empty arrays so charts/lists always render.
- `APIError` carries a numeric status for tailored handling (401 → force logout).

### Token persistence & security
`tokenStorage` (in `utils/storage.ts`) prefers `expo-secure-store` and falls back to `AsyncStorage` if the secure store is unavailable (e.g. web/Expo Go quirks), satisfying the “store token securely after login” requirement while staying resilient.

### Theming
Theme tokens (colours, spacing, typography, charts) are defined once from the design system spec. Components consume the active `Theme` via `useSettings()`, so a single toggle in Settings re-skins the whole app (light ↔ dark), including the bottom tab bar, header, cards and charts.

---

## Features vs. Brief

| Requirement                                | Status |
|--------------------------------------------|--------|
| Login with email/password validation        | ✅     |
| Login API + bearer token stored securely    | ✅     |
| Navigate to Dashboard on success            | ✅     |
| Bottom tabs (Home / Info / Settings)        | ✅     |
| Home: bar + donut charts from Dashboard API | ✅     |
| Charts responsive & inside card UI          | ✅     |
| Info: employee list from `tableUsers`       | ✅     |
| Info: search by name + scrollable list      | ✅     |
| Settings: profile header + toggles          | ✅     |
| Settings: app version (static)              | ✅     |
| Settings: logout clears token → Login       | ✅     |
| Bonus: error handling & loading states       | ✅     |
| Bonus: clean UI animations (press states)    | ✅     |
| Bonus: dark mode + token persistence        | ✅     |

---

## Notes
- Avatars, names and roles are hardcoded with sensible fallbacks where the API doesn’t supply them (matching the brief).
- Charts degrade gracefully: empty API arrays show “no data” placeholders instead of crashing.
- A 401 on the dashboard API automatically signs the user out and returns them to login.

---

## Scripts
```bash
npm start      # expo start
npm run android
npm run ios
npm run web
npx tsc --noEmit   # typecheck
```