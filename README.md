# React Learning Starter Project 🚀

A comprehensive React starter project with examples of routing, forms, API integration, and authentication - perfect for teaching React architecture to new learners!

## 📋 Features

- ✅ **React Router** - Multiple pages with client-side routing
- ✅ **Form Handling** - Controlled components with validation
- ✅ **API Integration** - Axios setup with interceptors
- ✅ **Authentication** - Session management with Context API
- ✅ **Protected Routes** - Route guards based on auth state
- ✅ **Modern UI** - Clean, responsive design

## 🛠️ Technologies

- **React 18** - UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - State management for authentication

## 📁 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Navbar.jsx     # Navigation component
│   └── ProtectedRoute.jsx  # Route guard component
├── pages/             # Page components
│   ├── Home.jsx       # Landing page
│   ├── About.jsx      # About page with project info
│   ├── FormDemo.jsx   # Form examples with validation
│   ├── ApiDemo.jsx    # API integration examples
│   ├── Login.jsx      # Login page
│   └── Dashboard.jsx  # Protected dashboard page
├── services/          # API services
│   └── api.js         # Axios instance and API methods
├── context/           # React Context
│   └── AuthContext.jsx  # Authentication context
├── utils/             # Helper functions (empty for now)
├── App.jsx            # Main app with router setup
└── main.jsx           # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 📚 Learning Modules

### 1. Routing (React Router)

Navigate through different pages:
- Home page with feature overview
- About page with project information
- Dynamic navigation with `<Link>` components
- Programmatic navigation with `useNavigate` hook

**Key Files:**
- `src/App.jsx` - Router setup
- `src/components/Navbar.jsx` - Navigation component

### 2. Forms & Validation

Comprehensive form examples demonstrating:
- Controlled components (form inputs managed by React state)
- Text inputs, email, password, number inputs
- Radio buttons, checkboxes, select dropdowns, textarea
- Form validation with error messages
- Form submission handling
- Reset functionality

**Key Files:**
- `src/pages/FormDemo.jsx`

**Concepts Covered:**
- `useState` for form state management
- Event handlers (`onChange`, `onSubmit`)
- Conditional rendering for errors
- Input validation patterns

### 3. API Integration (Axios)

Learn how to make HTTP requests:
- Axios instance configuration
- Request/Response interceptors
- GET requests (list and single item)
- POST requests (create data)
- Error handling
- Loading states

**Key Files:**
- `src/services/api.js` - Axios setup
- `src/pages/ApiDemo.jsx` - API examples

**API Used:**
- [ReqRes](https://reqres.in/) - Free API for testing

**Concepts Covered:**
- Async/await syntax
- Try-catch error handling
- `useEffect` for data fetching on mount
- State management for API data

### 4. Authentication & Session Control

User authentication with session management:
- Login functionality
- User session persistence (localStorage)
- Protected routes (authentication required)
- Logout functionality
- Context API for global state

**Key Files:**
- `src/context/AuthContext.jsx` - Auth state management
- `src/components/ProtectedRoute.jsx` - Route guard
- `src/pages/Login.jsx` - Login page
- `src/pages/Dashboard.jsx` - Protected page

**Demo Credentials:**
- Username: `demo`
- Password: `password`

**Concepts Covered:**
- Context API (`createContext`, `useContext`)
- localStorage for persistence
- Conditional rendering based on auth state
- Protected route patterns
- Global state management

## 🎯 Key React Concepts Demonstrated

### Hooks
- `useState` - State management
- `useEffect` - Side effects and lifecycle
- `useContext` - Consuming context
- `useNavigate` - Programmatic navigation
- `useLocation` - Current route location

### Patterns
- Controlled components
- Lifting state up
- Component composition
- Provider pattern (Context)
- Higher-order components (ProtectedRoute)
- Conditional rendering

### Best Practices
- Component organization
- Separation of concerns (services, components, pages)
- Prop validation
- Error boundaries
- Loading states
- Form validation

## 📖 How to Use for Teaching

### Session 1: React Basics & Routing
1. Start with `src/App.jsx` - explain Router setup
2. Show `src/components/Navbar.jsx` - navigation and `useLocation`
3. Explore `src/pages/Home.jsx` - basic component structure
4. Demonstrate page navigation

### Session 2: Forms & State Management
1. Open `src/pages/FormDemo.jsx`
2. Explain controlled components
3. Show state management with `useState`
4. Demonstrate validation logic
5. Practice: Students add new form fields

### Session 3: API Integration
1. Review `src/services/api.js` - Axios setup
2. Explain interceptors and error handling
3. Open `src/pages/ApiDemo.jsx`
4. Show GET and POST requests
5. Demonstrate loading and error states
6. Practice: Students add PUT/DELETE operations

### Session 4: Authentication & Context
1. Explain Context API with `src/context/AuthContext.jsx`
2. Show login flow in `src/pages/Login.jsx`
3. Demonstrate protected routes
4. Show session persistence
5. Practice: Students add user profile update

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌟 Exercises for Learners

1. **Easy**: Add a new page (e.g., Contact page) with routing
2. **Medium**: Add a PUT request to update user data
3. **Medium**: Add password confirmation field to the form
4. **Advanced**: Implement token-based authentication
5. **Advanced**: Add pagination to the user list

## 📝 Common Questions

**Q: Why use Context API for auth instead of prop drilling?**
A: Context allows us to access auth state anywhere in the component tree without passing props through every level.

**Q: What's the difference between controlled and uncontrolled components?**
A: Controlled components have their value managed by React state, while uncontrolled components manage their own state internally.

**Q: Why use Axios instead of fetch?**
A: Axios provides automatic JSON transformation, interceptors, better error handling, and request/response transformation out of the box.

**Q: When should I use useEffect?**
A: Use useEffect for side effects like data fetching, subscriptions, or manually changing the DOM. It runs after render.

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

**Dependencies issues:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

This is a learning project. Feel free to:
- Add more examples
- Improve documentation
- Fix bugs
- Suggest new features

## 📄 License

MIT License - feel free to use this project for teaching and learning!

---

**Happy Learning! 🎉**

Built with ❤️ for React learners

