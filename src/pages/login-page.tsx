import { useState } from "react";
import LoginForm from "../components/login";
import RegisterForm from "../components/register";
import { Button, CardContent, Container, Divider, Typography } from "@mui/material";


const LoginPage: React.FC = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <Container>
      <CardContent>
              <Typography variant="h5">
                {showLogin ? "Login" : "Register"}
      </Typography>

        {showLogin ? <LoginForm /> : <RegisterForm />}

      <Divider />
      
      <Button onClick={() => setShowLogin(!showLogin)} variant="text">
          {showLogin ? "Not registered yet? Skip to registration" : "Already registered? Skip to login"}
      </Button>

      </CardContent>
    </Container>
  );
};

export default LoginPage;
