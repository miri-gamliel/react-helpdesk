import { Outlet } from 'react-router-dom'
import './App.css'
import LoginForm from './components/login'
import RegisterForm from './components/register'
import { AuthProvider } from './context/authContext'
function App() {

  return (
    <>
      <Outlet/>
    </>
  )
}

export default App
