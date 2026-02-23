# Healthcare-Vuejs App

Vital parameters monitoring application (blood pressure) developed in **Vue 3**, with **Pinia** for state management, **Vue Router** for navigation and **Capacitor** for iOS and Android mobile versions.

## Installation

1. Clone the project:

```bash
git clone https://github.com/super-phantom91/healthcare-vuejs.git
cd healthcare-vuejs
```

2. Install the dependencies :

```bash
npm install
```

3. Launch the web application under development :

```bash
npm run dev
```

The application will be available on http://localhost:4173

4. Build your production (web) :

```bash
npm run build
```

## Mobile with Capacitor

iOS

```bash
npx cap add ios
```

Android

```bash
npx cap add android
```

## Synchronize web changes with Capacitor

```bash
npm run build
npx cap sync
```

## Open the mobile project

iOS

```bash
npx cap open ios
```

Android

```bash
npx cap open android
```

Next, use Xcode or Android Studio to launch the application on a simulator or a real device.

## Unit tests with Vitest

```bash
npm run test:unit
```

## E2E testing with Cypress

```bash
npm run test:e2e:dev
```

## Technical choices

Vue 3 API Composition: More modular and responsive logic

Pinia: Centralized state management for patients and measurements

Vue Router: Web and mobile navigation

Capacitor: Deployment on iOS and Android without code duplication

Cypress: End-to-End testing for validation of critical workflows

Vitest + Vue Test Utils: Unit testing of components

LocalStorage: Persistence of new measurements on the client side

