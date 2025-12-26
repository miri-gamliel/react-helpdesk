import { useAuth } from "../context/authContext";
import { login, register as registerCall} from "../services/authService";
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import { Box, Button, TextField } from "@mui/material";

interface RegisterFormData {
  name: string
  email: string
  password: string
}

const schema = yup
  .object({
    name:yup.string().required("Name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().min(6).required("Password is required"),
  })
  .required()

export default function RegisterForm() {
  const { dispatch}=useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(schema),
  })
  const onSubmit = async(data:RegisterFormData) => {
    try{
      setLoading(true)
        const res = await registerCall(data.name, data.email, data.password);
        console.log("Registration response:", res);
        //במקרה שאין שגיאה בהרשמה נחבר את המשתמש אוטומטית
        if(res.data.id)
        {
            console.log("Registering and logging in user:", res.data.id);
            const res2 = await login(data.email,data.password);
            dispatch({
                type: "LOGIN",
                payload: {
                    user: res2.data.user,
                    token: res2.data.token
                }
            });
            setLoading(false)
            // Navigate to dashboard after successful registration and login
            navigate("/dashboard");
        }
      } catch (error) {
        console.error("Registration error:", error);
        setLoading(false)
      }


  }

  return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
        label="Name"
        fullWidth
        margin="normal"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
      />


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
        Next
      </Button>

    </Box>

  )
}


