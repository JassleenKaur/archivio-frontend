import './App.css'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import { lazy, Suspense } from 'react'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Lazy-loaded pages
const Discover = lazy(() => import('./pages/Discover'))
const Home = lazy(() => import('./pages/Home'))
const Profile = lazy(() => import('./pages/Profile'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Login = lazy(() => import('./pages/Login'))
const Signup = lazy(() => import('./pages/SignUp'))
const NotFound = lazy(() => import('./pages/NotFound'))

function AppLayout() {
  const location = useLocation()

  const hideNavbar =
    location.pathname === '/login' ||
    location.pathname === '/signup' ||
    location.pathname === '/'

  return (
    <>
      {location.pathname !== '/home' && !hideNavbar && <Navbar />}

      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Discover />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/reviews" element={<Reviews />} />
          </Route>

          {/* 404 page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
