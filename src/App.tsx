import { Outlet, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/header'
import { useAuth } from './context/authContext'
import { Box } from '@mui/material'

function App() {
  const { state } = useAuth();
  const location = useLocation();
  
  // Don't show header on login page
  const showHeader = state.user !== null && location.pathname !== '/login';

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
