# Heroes App

This is a React application for managing heroes, built with Vite, TypeScript, and Tailwind CSS.

## Project Structure

The project is structured as follows:

- `src/`: Contains the main application source code.
  - `heroes/`: Contains modules related to heroes, such as pages and components.
  - `components/custom/`: Contains custom reusable UI components.
  - `lib/`: Contains utility functions and configurations.
  - `hooks/`: Contains custom React hooks.
  - `main.tsx`: The entry point of the React application.
  - `index.css`: Main CSS file for Tailwind CSS.

## Technologies Used

- **React 19**: A JavaScript library for building user interfaces.
- **Vite**: A fast build tool for modern web projects.
- **TypeScript**: A superset of JavaScript that adds static typing.
- **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
- **Radix UI**: A collection of accessible UI components.
- **Lucide React**: A collection of beautiful and customizable open-source icons.
- **React Router**: For declarative routing in React applications.
- **ESLint**: For linting and code quality.

## Installation

To set up the project locally, follow these steps:

1. **Clone the repository:**

   ```bash
   git clone <your-repository-url>
   cd heroes-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

## Running the Development Server

To start the development server, run:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

This will start the Vite development server, usually at `http://localhost:5173`.

## Building for Production

To build the application for production, run:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will compile the application into the `dist/` directory, ready for deployment.

## Linting

To run ESLint and check for code quality issues, use:

```bash
npm run lint
# or
yarn lint
# or
pnpm lint
```
