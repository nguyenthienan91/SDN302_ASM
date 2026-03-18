import { Routes, Route, Navigate } from 'react-router-dom'
import { useAppSelector } from '~/redux/hooks'
import { selectCurrentUser } from '~/redux/user/userSlice'
import HomePage from './pages/home/HomePage'
import SignInForm from './pages/auth/SignInForm'
import SignUpForm from './pages/auth/SignUpForm'
import Quiz from './pages/user/Quiz'
import Article from './pages/user/Article'
import ManageQuestions from './pages/admin/ManageQuestions'
import ManageArticles from './pages/admin/ManageArticles'

// Requires authenticated user
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const currentUser = useAppSelector(selectCurrentUser)
  if (!currentUser) return <Navigate to="/login" replace />
  return <>{children}</>
}

// Requires admin user
function AdminRoute({ children }: { children: React.ReactNode }) {
  const currentUser = useAppSelector(selectCurrentUser)
  if (!currentUser) return <Navigate to="/login" replace />
  if (!currentUser.admin) return <Navigate to="/" replace />
  return <>{children}</>
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<SignInForm />} />
      <Route path="/signup" element={<SignUpForm />} />
      <Route
        path="/quiz"
        element={
          <ProtectedRoute>
            <Quiz />
          </ProtectedRoute>
        }
      />
      <Route
        path="/article"
        element={
          <ProtectedRoute>
            <Article />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manage-questions"
        element={
          <AdminRoute>
            <ManageQuestions />
          </AdminRoute>
        }
      />
      <Route
        path="/manage-articles"
        element={
          <AdminRoute>
            <ManageArticles />
          </AdminRoute>
        }
      />
    </Routes>
  )
}

export default App
