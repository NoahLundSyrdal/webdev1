## Leftovers - T28 Project 1

http://it2810-28.idi.ntnu.no/project1/

### About the Project

Leftovers is a React-based web application that provides a carousel of recipes, allowing users to navigate between recipes, add favorites, and view full recipe details based on ingredients they have available.

## Technical Decisions and Justifications

### Frameworks and Libraries

1. **React with TypeScript**

   - **Why:** React is a widely used library for building component-based UIs. TypeScript provides type safety, improving maintainability and reducing runtime errors.

2. **Vite for Project Setup**

   - **Why:** Vite offers a fast development server and quick build times, making it ideal for modern front-end projects.

3. **TanStack Query for Data Fetching**
   - **Why:** It simplifies data fetching, caching, and management, ensuring seamless integration with REST APIs and reducing redundant API calls.

---

### State Management

1. **React State and Props**

   - **Why:** For a project of this scope, React’s built-in state and props management is sufficient to handle component-level and parent-child data flow.

2. **Persistent User Preferences**
   - **localStorage** and **sessionStorage** were chosen for saving user data like favorites and filtering options.
   - **Why:** These APIs are lightweight, browser-native, and easy to implement, making them ideal for simple persistence requirements.

---

#### Testing

Snapshot Testing: Ensures that the UI doesn't change unexpectedly.
State and Props Testing: Tests that the RecipeCarousel correctly handles recipe updates.
User Interactions: Tests that navigation to the next/previous recipe works, as well as toggling favorites.
Mocking: External data is mocked to avoid dependencies in the test environment.

## Issues

We only have 150 API queries each day, from the REST-API. So if the website suddenly stops working, you've ran out of API queries and have to wait until the next day.

## Launching the project

```bash
cd prosjekt1 &&
npm install &&
npm run dev
```

## Running tests

```bash
cd prosjekt1 &&
npm install --save-dev @testing-library/jest-dom &&
npx vitest
```
