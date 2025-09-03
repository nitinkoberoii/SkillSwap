# SkillSwap

SkillSwap is a modern, responsive web application built with React, Vite, and TailwindCSS. It provides a platform for users to exchange skills and knowledge within a community.

## Badges

[![GitHub language top](https://img.shields.io/github/languages/top/nitinkoberoii/SkillSwap?style=for-the-badge&color=blue)](https://github.com/nitinkoberoii/SkillSwap)
[![GitHub stars](https://img.shields.io/github/stars/nitinkoberoii/SkillSwap?style=for-the-badge&color=yellow)](https://github.com/nitinkoberoii/SkillSwap/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/nitinkoberoii/SkillSwap?style=for-the-badge&color=green)](https://github.com/nitinkoberoii/SkillSwap/network/members)

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)

## Features

- **React 18**: Latest React version for improved rendering and concurrent features.
- **Vite**: Lightning-fast build tool and development server.
- **Redux Toolkit**: Simplified state management.
- **TailwindCSS**: Utility-first CSS framework for rapid UI development.
- **React Router v6**: Declarative routing for React applications.
- **Form Management**: React Hook Form for efficient form handling.
- **Animation**: Framer Motion for smooth UI animations.
- **Testing**: Jest and React Testing Library setup for robust testing.

## Technologies Used

This project is built using the following key technologies:

- **Frontend**:
  - [React](https://react.dev/)
  - [Vite](https://vitejs.dev/)
  - [Redux Toolkit](https://redux-toolkit.js.org/)
  - [Tailwind CSS](https://tailwindcss.com/)
  - [React Router](https://reactrouter.com/)
  - [Axios](https://axios-http.com/)
  - [@radix-ui/react-slot](https://www.radix-ui.com/primitives/docs/overview/slot)
  - [class-variance-authority](https://www.npmjs.com/package/class-variance-authority)
  - [clsx](https://github.com/clsx-unit/clsx)
- **Tooling**:
  - [PostCSS](https://postcss.org/)
  - [jsconfig.json](https://code.visualstudio.com/docs/languages/javascript#_javascript-project-configuration-jsconfigjson)

## Prerequisites

Before you begin, ensure you have met the following requirements:

- Node.js (v14.x or higher)
- npm or Yarn package manager

## Installation

To get a local copy up and running, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/nitinkoberoii/SkillSwap.git
    cd SkillSwap
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

## Usage

To start the development server and run the application:

```bash
npm run dev
# or
yarn dev
```

The application will typically be available at `http://localhost:4028` in your browser.

## Project Structure

The project follows a standard React application structure:

```
.
├── public/                 # Static assets (e.g., favicon.ico)
├── src/                    # Main application source code
│   ├── components/         # Reusable UI components
│   ├── pages/              # Top-level page components
│   ├── redux/              # Redux store, slices, and actions
│   ├── services/           # API interaction logic
│   ├── styles/             # Global styles
│   └── App.jsx             # Main application component
├── index.html              # Entry point for the web application
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.mjs         # Vite build configuration
└── ...
```
