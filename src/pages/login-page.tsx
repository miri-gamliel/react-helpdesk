import { useState } from "react";
import LoginForm from "../components/login";
import RegisterForm from "../components/register";
import { Avatar, Box, Button, Card, CardContent, Container, Divider, Typography } from "@mui/material";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'; 

const LoginPage: React.FC = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        bgcolor: 'background.default', // צבע הרקע האפור שהגדרנו ב-Theme
        py: 3
      }}
    >
      <Container maxWidth="xs">
        <Card 
          elevation={4} 
          sx={{ 
            borderRadius: 4, 
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <CardContent sx={{ width: '100%', textAlign: 'center' }}>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Avatar sx={{ m: 1, bgcolor: 'primary.main', width: 56, height: 56 }}>
                <LockOutlinedIcon fontSize="large" />
              </Avatar>
              <Typography component="h1" variant="h5" fontWeight="bold" color="text.primary">
                Helpdesk Portal
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {showLogin ? "Sign in to manage your tickets" : "Create an account to get started"}
              </Typography>
            </Box>

            {showLogin ? <LoginForm /> : <RegisterForm />}

            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.secondary">
                OR
              </Typography>
            </Divider>
            
            <Button 
              fullWidth 
              onClick={() => setShowLogin(!showLogin)} 
              variant="text" 
              sx={{ textTransform: 'none', fontWeight: 500 }}
            >
              {showLogin 
                ? "Don't have an account? Sign Up" 
                : "Already have an account? Sign In"}
            </Button>

          </CardContent>
        </Card>
        
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
          © 2025 Helpdesk System
        </Typography>
      </Container>
    </Box>
    // <Container>
    //   <CardContent>
    //           <Typography variant="h5">
    //             {showLogin ? "Login" : "Register"}
    //   </Typography>

    //     {showLogin ? <LoginForm /> : <RegisterForm />}

    //   <Divider />
      
    //   <Button onClick={() => setShowLogin(!showLogin)} variant="text">
    //       {showLogin ? "Not registered yet? Skip to registration" : "Already registered? Skip to login"}
    //   </Button>

    //   </CardContent>
    // </Container>
  );
};

export default LoginPage;
