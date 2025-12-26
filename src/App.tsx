import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import Header from './components/header'
import { useAuth } from './context/authContext'
import { Box } from '@mui/material'
import { useEffect } from 'react'

function App() {
  const { state } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Don't show header on login page
  const showHeader = state.user !== null && location.pathname !== '/login';

  // Redirect to login or dashboard based on auth status (only once on mount)
  useEffect(() => {
    // Only redirect if on root path
    if (location.pathname === '/') {
      if (state.user) {
        navigate('/dashboard');
      } else {
        navigate('/login');
      }
    }
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {showHeader && <Header />}
      <Box sx={{ flex: 1 }}>
        <Outlet/>
      </Box>
    </Box>

  )
}

export default App
