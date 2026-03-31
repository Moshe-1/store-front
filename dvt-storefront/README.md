# DVT Storefront - Senior Technical Assessment

A high-performance, reactive E-commerce storefront built with **Angular 21**. This project demonstrates architectural patterns, including Signal-based state management, automated persistence, and a robust CI/CD-ready developer workflow.

## 🚀 Key Architectural Highlights
* **Reactive State Management:** Leverages Angular **Signals** (`signal`, `computed`, `effect`) for lightweight, granular reactivity without the boilerplate of Redux.
* **State Persistence:** Automated synchronization between the `CartService` and `localStorage` using Signal effects.
* **Global Notification System:** A decoupled `NotificationService` that provides real-time user feedback (Toasts) for cart actions.
* **Performance:** Implemented with **Lazy Loading** and **Standalone Components** to ensure minimal initial bundle sizes.
* **Security:** Features an **Admin Route Guard** to protect restricted application areas.

---

## 🛠 Prerequisites

Before starting, ensure you have the following installed:
* **Node.js**: `v20.x` or higher 
* **Angular CLI**: `v21.2.2` or higher

---

## 📥 Getting Started

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/DVT/challenge-angular-storefront-moshe-lesejane.git
    cd dvt-storefront
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Initialize Husky (Git Hooks)**
    This project uses Husky to enforce code quality before every commit.
    ```bash
    npm run prepare
    ```

---

## 💻 Developer Workflow

### Running the App
Start the development server with Hot Module Replacement (HMR):
```bash
npm start
```
### Testing (Vitest)
This project uses Vitest for high-speed unit testing and JSDOM for browser simulation.

```bash
npm test
```

### Linting & Formatting
To ensure a consistent "Senior" code standard, the project uses ESLint and Prettier.

```bash
npm run lint

npx prettier --write "src/**/*.{ts,html,scss}"
```

### Project Structure

src/app/core: Singleton services (Cart, Products, Notifications), Guards, and Models.

src/app/features: Feature modules including Product Listing, Cart View, and the Admin Dashboard.

src/app/shared: Presentational components like the Toast Notification and Product Cards.


### Full commit history
https://github.com/DVT/challenge-angular-storefront-moshe-lesejane/commits/develop/
