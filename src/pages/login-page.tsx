import { useState } from "react";
import LoginForm from "../components/login";
import RegisterForm from "../components/register";


const LoginPage: React.FC = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div>
      {showLogin ? <LoginForm /> : <RegisterForm />}
      
      <button onClick={() => setShowLogin(!showLogin)}>
        {showLogin ? "מעבר להרשמה" : "מעבר להתחברות"}
      </button>
    </div>
  );
};

export default LoginPage;
