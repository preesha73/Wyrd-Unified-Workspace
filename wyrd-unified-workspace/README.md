# Nexus — Unified Studio Workspace

A unified workspace designed to bring together projects, client relationships, finance, hiring and sales into a single, consistent experience.

## Overview

Nexus helps studio teams understand their priorities, manage client commitments and prepare for upcoming conversations without switching between disconnected tools.

The interface is designed around three key questions:

- What needs my attention today?
- Who is responsible for the next action?
- What do I need to know before speaking to a client?

## Key Features

- **Daily briefing:** A dashboard displaying outstanding actions, active projects and scheduled client calls.
- **Attention queue:** Filterable actions that distinguish between internal responsibilities and client dependencies.
- **Unified client workspace:** Projects, conversations, invoices, hiring and sales opportunities connected to individual client accounts.
- **Cross-module navigation:** Clickable cards and records that connect related information across the workspace.
- **Role-based previews:** Studio manager and editor views with different module visibility.
- **Search and filtering:** Quickly locate records and filter them by responsibility or progress.
- **Responsive design:** Layouts adapted for desktop, laptop, tablet and mobile devices.
- **Design system:** A dedicated page documenting reusable components, typography, colours, spacing and semantic states.

## Design Decisions

### Clarity over density

The dashboard prioritises actionable information rather than displaying every available record at once.

### Responsibility-first approach

Consistent status labels distinguish between actions waiting on the team, actions waiting on clients, work in progress and completed work.

### Connected workflows

Client workspaces bring information from multiple business modules together, reducing unnecessary navigation and context switching.

### Consistent visual language

A restrained forest-green and graphite palette, Manrope typography, reusable components and semantic design tokens create a cohesive experience across modules.

### Accessible interactions

The interface includes keyboard-accessible controls, visible focus states, semantic HTML, descriptive labels and reduced-motion support.

## Technology Stack

- React
- Vite
- React Router
- Lucide React
- CSS with reusable design tokens
- ESLint
- Vercel

## Running Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run lint checks:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── clients/
│   └── dashboard/
├── data/
├── layouts/
├── pages/
├── styles/
└── App.jsx
```

## Scope and Limitations

This project is a frontend prototype using demonstration data. Role switching demonstrates different workspace experiences and is not a backend authentication or authorisation mechanism.

## AI Usage

AI assistance was used during development for component implementation, debugging, responsive layout improvements, accessibility considerations, code refinement and documentation.

Design decisions, implementation integration and interface testing were reviewed throughout the development process.

## Live Demo

[View Nexus on Vercel](https://wyrd-unified-workspace.vercel.app/?utm_source=chatgpt.com)