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
  
  const showHeader = state.user !== null && location.pathname !== '/login';

  useEffect(() => {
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
      {/* Add padding-top to account for fixed header height (70px) */}
      <Box sx={{ flex: 1, pt: showHeader ? '70px' : 0 }}>
        <Outlet/>
      </Box>
    </Box>

  )
}

export default App
