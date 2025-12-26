import { login } from "../services/authService";
import { useAuth } from "../context/authContext";
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useNavigate } from "react-router-dom"
import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";

interface LoginFormData {
  email: string
  password: string
}

const schema = yup
  .object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().min(6).required("Password is required"),
  })
  .required()

export default function LoginForm() {
  const { dispatch } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  })
  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true)
      const res = await login(data.email, data.password);
      dispatch({
        type: "LOGIN",
        payload: {
          user: res.data.user,
          token: res.data.token
        }
      });
      localStorage.setItem("token", res.data.token);
      setLoading(false)

      // Navigate to dashboard after successful login
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setLoading(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        {...register("email")}
        error={!!errors.email}
        helperText={errors.email?.message}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        {...register("password")}
        error={!!errors.password}
        helperText={errors.password?.message}
      />
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        disabled={loading}
      >
        Login
      </Button>

    </Box>
  )
}

