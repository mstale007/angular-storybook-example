# AI Agent Onboarding Guide (AGENTS.md)

This document provides guidance for AI coding agents to understand and interact with this project.

## Project Overview

This is an Angular project that uses Storybook for UI component development and documentation. The goal is to maintain a library of reusable UI components.

### Key Technologies

*   **Angular:** The core framework for the application.
*   **TypeScript:** The primary programming language.
*   **Storybook:** Used for developing and showcasing UI components in isolation.
*   **SCSS:** For styling components.
*   **Karma & Jasmine:** For unit testing.
*   **Protractor:** For end-to-end (E2E) testing.

## Development Workflow

### Common Commands

The following scripts are defined in `package.json` and can be run using `npm run <script_name>`:

*   `npm start`: Starts the Angular development server.
*   `npm run build`: Builds the application for production.
*   `npm test`: Runs unit tests using Karma and Jasmine.
*   `npm run lint`: Lints the codebase using TSLint.
*   `npm run e2e`: Runs end-to-end tests using Protractor.

### Storybook

Storybook is a critical part of this project for UI component development.

*   `npm run storybook`: Starts the Storybook server. This is the primary way to view and develop components.
*   `npm run build-storybook`: Builds a static version of the Storybook site.

Before running Storybook, component documentation is generated using `compodoc`. The `storybook` and `build-storybook` scripts handle this automatically.

## Codebase Structure

*   `src/app/`: Contains the main application logic and components.
    *   `src/app/components/`: This is where reusable UI components are located. Each component has its own directory containing the component file (`.ts`), template (`.html`), styles (`.scss`), and spec file (`.spec.ts`).
    *   `src/app/components/**/stories/`: Each component has a `stories` subdirectory containing its Storybook stories (`.stories.ts` and `.stories.mdx`).
*   `src/stories/`: Contains global stories and documentation for Storybook, such as introduction pages.
*   `e2e/`: Contains end-to-end tests.

## Conventions

*   **Component Naming:** Components are named `*.component.ts`.
*   **Story Naming:** Storybook files are named `*.stories.ts` or `*.stories.mdx`.
*   **Styling:** Use SCSS for styling. Component-specific styles are located in `*.component.scss`.
*   **Input/Output:** When creating or modifying components, use Angular's `@Input()` and `@Output()` decorators for properties and events to ensure they can be documented and controlled by Storybook addons.
*   **State:** When adding a new component, create stories that represent all of its important states.
*   **Documentation:** For new components, create a `.stories.mdx` file to provide detailed documentation.
