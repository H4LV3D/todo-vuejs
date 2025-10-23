# 📋 Todo App – AltSchool Frontend Engineering Second Semester Project (Tinyuka 2024)

A modern and responsive Todo Application built with **React 19**, **React Router 7**, **Tanstack Query**, and **Tailwind CSS**. This project demonstrates core frontend skills including API integration, routing, error handling, accessibility, and state management using industry-standard tools and best practices.

---

## 📌 Features

- ✅ View Todos with client-side pagination (10 per page)
- 🔍 Search and filter todos by title and status (All | Completed | Incomplete)
- 📄 View single Todo details in a nested route
- 🔄 Full CRUD operations (Create, Read, Update, Delete)
- ⚙️ Real-time loading and error states
- 🌐 Responsive and accessible UI with keyboard navigation
- 💾 Offline persistence with `localStorage`
- 🧠 Error boundary and custom 404 page
- 📦 Clean architecture and scalable file structure

---

## 🚀 Live Demo

[🌍 View Live App](https://todo-app-altshool-exam.vercel.app/)

---

## 🛠️ Technologies Used

| Category         | Stack/Library          |
| ---------------- | ---------------------- |
| Framework        | React 19+              |
| Routing          | React Router 7         |
| Data Fetching    | Tanstack Query + Fetch |
| Styling          | Tailwind CSS           |
| UI Components    | ShadCN/UI              |
| Icons            | Lucide React           |
| Form Handling    | React Hook Form        |
| State Management | Tanstack Query         |
| Persistence      | localStorage           |
| Deployment       | Vercel                 |

---

## 🗂️ File Structure

```
src/
│
├── components/           # Reusable UI components (Button, TodoCard, etc.)
├── features/
│   └── todos/            # Todo feature module
│       ├── components/   # Todo-specific components (List, Filters, etc.)
├── pages/                # Pages like TodosPage, TodoDetailPage
├── services/             # API calls & Tanstack Query logic
├── types/                # TypeScript interfaces and enums
└── hooks/                # Custom hooks (e.g., usePaginatedTodos)
├── layout/               # Layouts (MainLayout, ErrorLayout)
├── routes/               # All route definitions using React Router v7
├── context/              # Context providers if needed
├── utils/                # Helper functions
├── assets/               # Icons, images, and other static files
├── root.tsx              # Entry point
└── app.css               # Tailwind base styles
```

---

## 🧪 Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint project
npm run lint
```

---

## 🌐 API Reference

Base URL: [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)

| Endpoint          | Description            |
| ----------------- | ---------------------- |
| GET /todos        | Get all todos          |
| GET /todos/:id    | Get single todo detail |
| POST /todos       | Create a todo          |
| PUT /todos/:id    | Update a todo          |
| DELETE /todos/:id | Delete a todo          |

---

## 🧰 Architecture Decisions

- **React Router v7** with nested routing for cleaner URL structures.
- **Tanstack Query** for caching, background syncing, and loading/error handling.
- **Tailwind CSS** for fast and consistent UI development.
- **React Hook Form** for scalable form management.
- Component-driven development with feature-based folder structure.

---

## 🧑‍💻 Development Process

- [x] Project setup and API integration
- [x] Paginated listing of todos
- [x] Nested routing and detail page
- [x] Search and filter implementation
- [x] Error boundary and 404 route
- [x] CRUD operations and form modals
- [x] Responsive design and accessibility
- [x] Documentation and deployment

---

## 📸 Screenshots

> _Include GIFs or screenshots of:_

- Todo List with pagination
- Todo Detail Page
- Search & Filter UI
- Add/Edit/Delete modals
- Responsive views

---

## 🧪 Known Issues

- JSONPlaceholder doesn’t persist POST/PUT/DELETE actions.
- Offline support via IndexedDB is experimental.

---

## 🧭 Future Improvements

- Use a real backend like Supabase or Firebase for full CRUD
- Implement drag-and-drop task sorting
- Add authentication and user-specific todos
- Dark mode toggle
- Add Authentication and Integrations with third-party services (e.g., Google Calendar)

---

## 📄 License

MIT – Free to use and adapt.

---

## 🙋🏽‍♂️ Author

**Toluwalope Akinkunmi**

- 💼 [Portfolio](https://307728518621683712.hello.cv)
- 🐦 [Twitter](https://twitter.com/kinkunmz_)
- 🐙 [GitHub](https://github.com/H4LV3D)

---

## 📬 Submission Info

- 🔗 GitHub Repo: [https://github.com/H4LV3D/todo-app-altshool-exam](https://github.com/H4LV3D/todo-app-altshool-exam)
- 🔗 Live URL: [https://todo-app-altshool-exam.vercel.app](https://todo-app-altshool-exam.vercel.app)
- 🔗 Collaborator: `@Oluwasetemi` added
