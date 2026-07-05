# Users App (React + TypeScript)

A modern CRUD application built with React, TypeScript and Vite.

The project was created as part of my React learning journey and demonstrates reusable components, custom hooks, state management and modern React patterns.

---

## Features

- View users
- Add new users
- Edit existing users
- Delete single user
- Bulk delete selected users
- Search / filter users
- Sort by ID or Name
- Pagination
- Select current page
- Dark / Light theme
- Toast notifications
- Confirmation modal before deleting
- LocalStorage persistence for:
  - Theme
  - Pagination
  - Rows per page
  - Sort settings

---

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS
- Context API
- Custom Hooks

---

## Project Structure

```
src/
│
├── components/
├── context/
├── hooks/
├── services/
├── types/
├── App.tsx
└── main.tsx
```

---

## Custom Hooks

The application uses several custom hooks:

- useUsers
- useTheme
- useLocalStorage

---

## Components

- UserCard
- AddUser
- FilterBar
- ThemeToggle
- ConfirmModal
- Toast
- LoadingSpinner
- EmptyState
- ErrorState

---

## Installation

Clone the repository

```bash
git clone <repo-url>
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Create production build

```bash
npm run build
```

---

## Screenshots

Light mode

![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)

Dark mode

![alt text](image.png)

---

## Future Improvements

- Export selected users to CSV
- Unit tests with Vitest
- React Query
- Better accessibility (ARIA)
- Keyboard navigation improvements
- Responsive mobile layout

---

## Author

Developed by **Your Name**

GitHub: //TBD
https://github.com/yourusername

