import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Header from './components/Header'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import AddRecord from './pages/AddRecord'
import HealthHistory from './pages/HealthHistory'
import Profile from './pages/Profile'
import Alerts from './pages/Alerts'
import LoadingSpinner from './components/LoadingSpinner'

const App = () => {
  const { loading } = useAuth()

  if (loading) return <LoadingSpinner />

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/records" element={<HealthHistory />} />
        <Route path="/records/add" element={<AddRecord />} />
        <Route path="/records/:id" element={<AddRecord />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </div>
  )
}

export default App