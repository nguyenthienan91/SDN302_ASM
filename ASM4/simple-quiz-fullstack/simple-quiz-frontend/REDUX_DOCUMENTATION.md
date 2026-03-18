# Redux Implementation Documentation

## Simple Quiz Fullstack — Frontend State Management

This document explains how **Redux Toolkit** is applied in the `simple-quiz-frontend` project for global state management, including authentication, quiz data, and question data.

---

## Table of Contents

1. [Dependencies](#1-dependencies)
2. [Architecture Overview](#2-architecture-overview)
3. [Folder Structure](#3-folder-structure)
4. [Store Configuration](#4-store-configuration)
5. [Typed Hooks](#5-typed-hooks)
6. [TypeScript Types](#6-typescript-types)
7. [Slices](#7-slices)
   - [User Slice (Authentication)](#71-user-slice-authentication)
   - [Quiz Slice](#72-quiz-slice)
   - [Question Slice](#73-question-slice)
8. [Provider Setup (main.tsx)](#8-provider-setup-maintsx)
9. [Route Protection with Redux](#9-route-protection-with-redux)
10. [Component Integration Examples](#10-component-integration-examples)
11. [Axios Interceptor Integration](#11-axios-interceptor-integration)
12. [Data Flow Diagram](#12-data-flow-diagram)

---

## 1. Dependencies

```json
{
  "@reduxjs/toolkit": "2.9.1",
  "react-redux": "9.2.0",
  "redux-persist": "6.0.0"
}
```

| Package            | Purpose                                                                              |
| ------------------ | ------------------------------------------------------------------------------------ |
| `@reduxjs/toolkit` | Simplified Redux setup with `createSlice`, `createAsyncThunk`, `configureStore`      |
| `react-redux`      | React bindings (`Provider`, `useSelector`, `useDispatch`)                            |
| `redux-persist`    | Persists Redux state to `localStorage` so user stays logged in across page refreshes |

---

## 2. Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    React Components                  │
│   (SignInForm, Header, Quiz, ManageQuestions, etc.)  │
│                                                     │
│   useAppSelector(selectCurrentUser)  ← read state   │
│   useAppDispatch() → dispatch(thunk) ← write state  │
└────────────────────────┬────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────┐
│                   Redux Store                        │
│                                                     │
│  ┌─────────────┐ ┌────────────┐ ┌────────────────┐ │
│  │ user slice   │ │ quiz slice │ │ question slice │ │
│  │ (persisted)  │ │            │ │                │ │
│  └──────┬──────┘ └─────┬──────┘ └───────┬────────┘ │
│         │              │                │           │
│         ▼              ▼                ▼           │
│     Async Thunks (createAsyncThunk)                 │
│         │              │                │           │
└─────────┼──────────────┼────────────────┼───────────┘
          │              │                │
          ▼              ▼                ▼
┌─────────────────────────────────────────────────────┐
│              Axios Instance (authorizeAxios)          │
│   - Request interceptor: attaches JWT from localStorage│
│   - Response interceptor: handles 401/403 errors     │
└────────────────────────┬────────────────────────────┘
                         │
                         ▼
                  Backend API Server
               (http://localhost:8017)
```

---

## 3. Folder Structure

```
src/redux/
├── store.ts                 # Store configuration with redux-persist
├── hooks.ts                 # Typed useAppDispatch & useAppSelector hooks
├── user/
│   └── userSlice.ts         # Authentication state (login, signup, logout)
├── quiz/
│   └── quizSlice.ts         # Quiz CRUD state management
└── question/
    └── questionSlice.ts     # Question CRUD state management

src/types/
├── redux.ts                 # TypeScript interfaces for Redux state
├── api.ts                   # API request/response types
└── auth.ts                  # Form data types
```

---

## 4. Store Configuration

**File:** `src/redux/store.ts`

```typescript
import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { userReducer } from './user/userSlice'
import { quizReducer } from './quiz/quizSlice'
import { questionReducer } from './question/questionSlice'

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['user'], // only persist user state (auth)
}

const rootReducer = combineReducers({
  user: userReducer,
  quiz: quizReducer,
  question: questionReducer,
})

const persistedReducer = persistReducer(rootPersistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: import.meta.env.MODE !== 'production',
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

### Key decisions:

- **`whitelist: ['user']`** — Only the `user` slice is persisted to `localStorage`. Quiz and question data is always fetched fresh from the API. This keeps auth state across page refreshes without stale data issues.
- **`serializableCheck` ignore** — `redux-persist` dispatches non-serializable actions internally, so we tell the middleware to ignore them.
- **`devTools`** — Enabled in development for Redux DevTools browser extension.

---

## 5. Typed Hooks

**File:** `src/redux/hooks.ts`

```typescript
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '~/redux/store'

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
```

These typed hooks ensure full TypeScript support when accessing state or dispatching actions in components. **Always use `useAppDispatch` and `useAppSelector`** instead of the plain React-Redux hooks.

---

## 6. TypeScript Types

**File:** `src/types/redux.ts`

```typescript
// User types matching backend User model
export interface User {
  _id: string
  username: string
  admin: boolean
}

export interface UserState {
  currentUser: User | null
}

export interface LoginResponse {
  success: boolean
  message: string
  accessToken: string
  user: User
}

export interface LogoutResponse {
  success: boolean
  message: string
}

// Question types matching backend Question model
export interface Question {
  _id: string
  text: string
  author: string | User
  options: string[]
  keywords: string[]
  correctAnswerIndex: number
  createdAt?: string
  updatedAt?: string
}

// Quiz types matching backend Quiz model
export interface Quiz {
  _id: string
  title: string
  description: string
  questions: Question[] | string[]
  createdAt?: string
  updatedAt?: string
}

export interface QuizState {
  quizzes: Quiz[]
  currentQuiz: Quiz | null
  loading: boolean
}

export interface QuestionState {
  questions: Question[]
  loading: boolean
}
```

All types are derived from the backend Mongoose schemas to ensure frontend/backend consistency.

---

## 7. Slices

### 7.1 User Slice (Authentication)

**File:** `src/redux/user/userSlice.ts`

#### State Shape

```typescript
{
  currentUser: User | null // null = not logged in
}
```

#### Async Thunks

| Thunk           | API Endpoint            | Purpose                                                               |
| --------------- | ----------------------- | --------------------------------------------------------------------- |
| `loginUserAPI`  | `POST /v1/users/login`  | Authenticates user, saves JWT to `localStorage`, stores user in Redux |
| `signupUserAPI` | `POST /v1/users/signup` | Registers a new user (does NOT auto-login)                            |
| `logoutUserAPI` | `GET /v1/users/logout`  | Clears JWT from `localStorage`, clears user from Redux                |

#### Synchronous Actions

| Action             | Purpose                                                                    |
| ------------------ | -------------------------------------------------------------------------- |
| `clearCurrentUser` | Clears user state when session expires (called from axios 401 interceptor) |

#### Selectors

```typescript
selectCurrentUser(state) → User | null
```

#### How login works end-to-end:

```
1. User submits form → dispatch(loginUserAPI({ username, password }))
2. Thunk POSTs to /v1/users/login
3. Backend returns { success, accessToken, user }
4. Thunk saves accessToken to localStorage
5. extraReducers stores user object in state.currentUser
6. redux-persist writes user state to localStorage
7. Component re-renders with logged-in UI
```

---

### 7.2 Quiz Slice

**File:** `src/redux/quiz/quizSlice.ts`

#### State Shape

```typescript
{
  quizzes: Quiz[],        // list of all quizzes
  currentQuiz: Quiz | null, // single quiz detail view
  loading: boolean         // loading spinner flag
}
```

#### Async Thunks

| Thunk                           | API Endpoint                        | Purpose                                                |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------ |
| `fetchAllQuizzesAPI`            | `GET /v1/quizzes`                   | Fetches all quizzes (with populated questions)         |
| `fetchQuizByIdAPI`              | `GET /v1/quizzes/:quizId`           | Fetches single quiz by ID                              |
| `fetchQuizQuestionsFilteredAPI` | `GET /v1/quizzes/:quizId/populate`  | Fetches quiz with filtered questions (by text/keyword) |
| `createQuizAPI`                 | `POST /v1/quizzes`                  | Creates a new quiz (admin)                             |
| `updateQuizAPI`                 | `PUT /v1/quizzes/:quizId`           | Updates a quiz (admin)                                 |
| `deleteQuizAPI`                 | `DELETE /v1/quizzes/:quizId`        | Deletes a quiz (admin)                                 |
| `createQuestionAndAddToQuizAPI` | `POST /v1/quizzes/:quizId/question` | Creates question and adds to quiz (admin)              |

#### Synchronous Actions

| Action             | Purpose                    |
| ------------------ | -------------------------- |
| `clearCurrentQuiz` | Resets currentQuiz to null |

#### Selectors

```typescript
selectQuizzes(state) → Quiz[]
selectCurrentQuiz(state) → Quiz | null
selectQuizLoading(state) → boolean
```

#### Reducer Logic (extraReducers):

- **pending** → `loading = true`
- **fulfilled** → `loading = false`, update state (replace list, prepend new, splice update, filter delete)
- **rejected** → `loading = false`

---

### 7.3 Question Slice

**File:** `src/redux/question/questionSlice.ts`

#### State Shape

```typescript
{
  questions: Question[],  // list of all questions
  loading: boolean        // loading spinner flag
}
```

#### Async Thunks

| Thunk                  | API Endpoint                      | Purpose                       |
| ---------------------- | --------------------------------- | ----------------------------- |
| `fetchAllQuestionsAPI` | `GET /v1/question`                | Fetches all questions (admin) |
| `createQuestionAPI`    | `POST /v1/question`               | Creates a single question     |
| `updateQuestionAPI`    | `PUT /v1/question/:questionId`    | Updates a question            |
| `deleteQuestionAPI`    | `DELETE /v1/question/:questionId` | Deletes a question            |

> **Note:** The `fetchAllQuestionsAPI` thunk accesses `response.data.data` because the backend wraps the array in `{ success: true, data: [...] }`.

#### Selectors

```typescript
selectQuestions(state) → Question[]
selectQuestionLoading(state) → boolean
```

---

## 8. Provider Setup (main.tsx)

**File:** `src/main.tsx`

```tsx
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist'
import { ToastContainer } from 'react-toastify'
import { store } from './redux/store'

const persistor = persistStore(store)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <App />
          <ToastContainer />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode>,
)
```

### Provider hierarchy:

```
<Provider store={store}>          ← Makes Redux store available
  <PersistGate persistor={...}>   ← Delays render until persisted state is rehydrated
    <BrowserRouter>               ← React Router
      <App />                     ← Application routes
      <ToastContainer />          ← Toast notifications
    </BrowserRouter>
  </PersistGate>
</Provider>
```

---

## 9. Route Protection with Redux

**File:** `src/App.tsx`

Two wrapper components use Redux selectors to guard routes:

### ProtectedRoute (requires login)

```tsx
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const currentUser = useAppSelector(selectCurrentUser)
  if (!currentUser) return <Navigate to="/login" replace />
  return <>{children}</>
}
```

### AdminRoute (requires admin role)

```tsx
function AdminRoute({ children }: { children: React.ReactNode }) {
  const currentUser = useAppSelector(selectCurrentUser)
  if (!currentUser) return <Navigate to="/login" replace />
  if (!currentUser.admin) return <Navigate to="/" replace />
  return <>{children}</>
}
```

### Route configuration:

| Route               | Protection     | Component       |
| ------------------- | -------------- | --------------- |
| `/`                 | None           | HomePage        |
| `/login`            | None           | SignInForm      |
| `/signup`           | None           | SignUpForm      |
| `/quiz`             | ProtectedRoute | Quiz            |
| `/article`          | ProtectedRoute | Article         |
| `/manage-questions` | AdminRoute     | ManageQuestions |
| `/manage-articles`  | AdminRoute     | ManageArticles  |

---

## 10. Component Integration Examples

### SignInForm — Dispatching login thunk

```tsx
const SignInForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const onFinish = async (values: SignInFormData) => {
    const result = await dispatch(
      loginUserAPI({
        username: values.username || '',
        password: values.password || '',
      }),
    )

    if (loginUserAPI.fulfilled.match(result)) {
      toast.success('Login successful!', { theme: 'colored' })
      navigate('/')
    }
  }
  // ...
}
```

**Key pattern:** `dispatch()` returns a promise. Use `thunk.fulfilled.match(result)` to check if the action succeeded before navigating.

### Header — Reading state + dispatching logout

```tsx
function Header() {
  const currentUser = useAppSelector(selectCurrentUser)
  const dispatch = useAppDispatch()

  const handleLogout = async () => {
    await dispatch(logoutUserAPI())
    navigate('/')
  }

  return (
    <header>
      {/* Conditional rendering based on auth state */}
      {currentUser && <nav>User links...</nav>}
      {currentUser?.admin && <nav>Admin links...</nav>}

      {currentUser ? (
        <span>Hi, {currentUser.username}</span>
        <button onClick={handleLogout}>Log out</button>
      ) : (
        <Link to="/login">Log in</Link>
      )}
    </header>
  )
}
```

### ManageQuestions — Fetching data on mount + deleting

```tsx
const ManageQuestions = () => {
  const dispatch = useAppDispatch()
  const questions = useAppSelector(selectQuestions)
  const loading = useAppSelector(selectQuestionLoading)

  useEffect(() => {
    dispatch(fetchAllQuestionsAPI())
  }, [dispatch])

  const handleDelete = async (questionId: string) => {
    const result = await dispatch(deleteQuestionAPI(questionId))
    if (deleteQuestionAPI.fulfilled.match(result)) {
      toast.success('Question deleted!', { theme: 'colored' })
    }
  }
  // Table renders questions from Redux state
}
```

---

## 11. Axios Interceptor Integration

**File:** `src/utils/authorizeAxios.ts`

The axios instance integrates with Redux in two ways:

### Request Interceptor — Attaches JWT

```typescript
authorizeAxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### Response Interceptor — Clears Redux on 401

```typescript
if (status === 401) {
  localStorage.removeItem('accessToken')
  // Dynamic import to avoid circular dependency
  import('~/redux/store').then(({ store }) => {
    import('~/redux/user/userSlice').then(({ clearCurrentUser }) => {
      store.dispatch(clearCurrentUser())
    })
  })
  window.location.href = '/login'
}
```

> **Why dynamic import?** The axios module is imported by the slices, and the slices are imported by the store. Using a static import of the store in axios would create a circular dependency. Dynamic `import()` breaks this cycle.

---

## 12. Data Flow Diagram

### Login Flow

```
User types credentials
        │
        ▼
SignInForm.onFinish()
        │
        ▼
dispatch(loginUserAPI({ username, password }))
        │
        ▼
Axios POST /v1/users/login
        │
        ▼
Backend returns { success, accessToken, user }
        │
        ├──► localStorage.setItem('accessToken', token)
        │
        ▼
extraReducer: state.currentUser = action.payload.user
        │
        ├──► redux-persist saves to localStorage
        │
        ▼
All components using selectCurrentUser re-render
        │
        ├──► Header shows "Hi, username" + Logout button
        ├──► ProtectedRoute allows access
        └──► AdminRoute allows access (if admin: true)
```

### Page Refresh Flow

```
Browser refreshes
        │
        ▼
PersistGate delays render
        │
        ▼
redux-persist rehydrates user state from localStorage
        │
        ▼
App renders with currentUser already set
        │
        ▼
Subsequent API calls use token from localStorage
```

### Session Expiry Flow

```
Any API call returns 401
        │
        ▼
Axios response interceptor fires
        │
        ├──► localStorage.removeItem('accessToken')
        ├──► store.dispatch(clearCurrentUser())
        ├──► toast.error('Session expired')
        └──► window.location.href = '/login'
```

---

## Summary

| Feature          | Implementation                                                                         |
| ---------------- | -------------------------------------------------------------------------------------- |
| Store setup      | `configureStore` with `combineReducers` + `redux-persist`                              |
| Async operations | `createAsyncThunk` for all API calls                                                   |
| State slices     | `createSlice` for user, quiz, question                                                 |
| Type safety      | Typed hooks (`useAppDispatch`, `useAppSelector`) + TypeScript interfaces               |
| Persistence      | `redux-persist` with `localStorage`, whitelisting only `user`                          |
| Route guards     | `ProtectedRoute` and `AdminRoute` reading from `selectCurrentUser`                     |
| Token management | Saved in `localStorage` on login, attached by axios interceptor, cleared on logout/401 |
| Error handling   | Centralized in axios interceptor with toast notifications                              |
