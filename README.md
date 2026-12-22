# Team Workspace Dashboard – React Context API Project Manager with Role-Based Access

> A **team project management dashboard built with React 19 and the Context API**. Log in as **Admin, Manager or Member**, create and complete projects, search and delete them, toggle the **dark/light theme** and get **toast notifications**. It shows a scalable **multi-provider architecture** with **role-based access control (RBAC)** in the UI.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Context API](https://img.shields.io/badge/State-Context%20API-764ABC)
![RBAC](https://img.shields.io/badge/Auth-Role%20Based-success)

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Roles & Permissions](#roles--permissions)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Flow Diagram](#flow-diagram)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Overview

This dashboard shows how to **organize global state in a React app without Redux**. Each concern has its own context: authentication, theme, notifications and projects. One `AppProviders` component composes them all, which keeps `App.jsx` to a few lines and makes every concern easy to test and replace.

## Screenshots

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/login.png" alt="Role-based login screen: Admin, Manager or Member" width="100%"><br><sub>Role-based login</sub></td>
    <td width="50%" align="center"><img src="screenshots/dashboard-admin.png" alt="Admin dashboard with project cards, status badges and toast notifications" width="100%"><br><sub>Admin view: create, complete, delete + toasts</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="screenshots/dashboard-dark.png" alt="Team workspace dashboard in dark theme" width="100%"><br><sub>Dark theme</sub></td>
    <td width="50%" align="center"><img src="screenshots/dashboard-member.png" alt="Read-only member view of the project dashboard" width="100%"><br><sub>Member view (read-only)</sub></td>
  </tr>
</table>

## Features

| Feature | Description |
| --- | --- |
| 🔐 **Mock login** | Choose a role (Admin / Manager / Member); the session is saved in `localStorage` |
| 🛡️ **Role-based UI** | Members get read-only access; Admins also see an **Admin Panel** button |
| 📁 **Project CRUD** | Create projects, mark them **Completed**, delete them (with confirmation) |
| 🔎 **Live search** | Filter projects by name as you type |
| 🔔 **Toast notifications** | Success and error toasts that disappear after 3 seconds |
| 🌗 **Theme toggle** | Switch between light and dark themes |
| 🚪 **Logout** | Clears the user and returns to the login screen |
| 🗂️ **Empty states** | Friendly messages when no projects match |

## Roles & Permissions

| Action | Admin | Manager | Member |
| --- | :---: | :---: | :---: |
| View projects | ✅ | ✅ | ✅ |
| Search projects | ✅ | ✅ | ✅ |
| Create project | ✅ | ✅ | ❌ |
| Complete / delete project | ✅ | ✅ | ❌ |
| See Admin Panel button | ✅ | ❌ | ❌ |

## Tech Stack

- **React 19**: Context API, `useContext`, `useMemo`, `useState`
- **Vite 8**: dev server and bundler
- **CSS**: cards, status badges, toasts, dark theme
- **localStorage**: keeps the session across page reloads
- **ESLint 9**

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) **20.19+**
- npm

### One-command launcher

```bash
git clone https://github.com/Mian-Basam/react-team-workspace-dashboard.git
cd react-team-workspace-dashboard
chmod +x run.sh
./run.sh
```

Open **http://localhost:5173** and pick a role.

| Command | What it does |
| --- | --- |
| `./run.sh` | Install dependencies if needed and start the dev server |
| `./run.sh build` | Production build in `dist/` |
| `./run.sh preview` | Build and preview the production bundle |
| `./run.sh lint` | Run ESLint |

### npm scripts

```bash
npm install
npm run dev
```

## Project Structure

```
react-team-workspace-dashboard/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── run.sh                          # One-command launcher
├── public/
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # <AppProviders><Dashboard/></AppProviders>
    ├── App.css / index.css         # Layout, cards, toasts, themes
    ├── providers/
    │   └── AppProviders.jsx        # Composes all context providers in one place
    ├── context/
    │   ├── AuthContext.jsx         # user, login(role), logout(); saved in localStorage
    │   ├── ThemeContext.jsx        # theme, toggleTheme(); wraps the app in a theme class
    │   ├── NotificationContext.jsx # addNotification(msg, type); renders toasts
    │   └── ProjectContext.jsx      # projects, addProject, deleteProject, updateStatus
    ├── pages/
    │   ├── Dashboard.jsx           # Login screen or main layout
    │   └── Projects.jsx            # Project grid, form, search, role-gated actions
    └── components/
        ├── Login.jsx               # Role picker
        ├── Header.jsx              # Theme toggle + logout
        └── Sidebar.jsx             # Navigation + current role + admin-only button
```

## Architecture

The providers are nested so that inner providers can use the outer ones:

```
AuthProvider
└── ThemeProvider
    └── NotificationProvider
        └── ProjectProvider
            └── Dashboard
```

Each context value is wrapped in `useMemo`, so consumers re-render only when that slice of state changes.

## Flow Diagram

```mermaid
flowchart TD
    A([App loads]) --> P[AppProviders: Auth > Theme > Notification > Project]
    P --> B{user in AuthContext?}
    B -- No --> L[Login screen]
    L -->|login role| S[(localStorage: user)]
    S --> B
    B -- Yes --> D[Dashboard: Sidebar + Header + Projects]

    D --> R{user.role}
    R -- member --> RO[Read-only: view + search]
    R -- admin / manager --> RW[Create / Complete / Delete]

    RW --> PC[ProjectContext updates projects]
    PC --> N[NotificationContext: toast]
    N -->|3 s| N2[Toast removed]

    D --> H[Header]
    H -- Theme --> T[ThemeContext.toggleTheme]
    H -- Logout --> O[AuthContext.logout clears localStorage]
    O --> L
```

### Context Dependency Map

```mermaid
graph LR
    Auth[AuthContext] --> Sidebar
    Auth --> Header
    Auth --> Projects
    Auth --> Dashboard
    Theme[ThemeContext] --> Header
    Notify[NotificationContext] --> Projects
    Proj[ProjectContext] --> Projects
```

## Roadmap

- [ ] Real authentication (JWT) with a Node.js and MongoDB backend
- [ ] Save projects to a database
- [ ] Assign team members to projects
- [ ] Routing for the Dashboard, Projects and Admin pages

## Author

**Mian Basam**: [GitHub @Mian-Basam](https://github.com/Mian-Basam)

⭐ Star the repo if it helped you understand the React Context API!

---

**Keywords:** react context api example, react project management dashboard, role based access control react, react admin dashboard, react toast notifications, react dark mode, react without redux, vite react project, team workspace app, react 19 dashboard
