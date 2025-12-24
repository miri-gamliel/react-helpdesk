import { login } from "../services/authService";
import {  useAuth} from "../context/authContext";
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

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
  const { dispatch}=useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  })
  const onSubmit = async(data:LoginFormData) => {
        const res =await login(data.email, data.password);
        dispatch({
            type: "LOGIN",
            payload: {
                user: res.data.user ,
                token: res.data.token
            }
        });
        localStorage.setItem("token", res.data.token);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Email:</label>
      <input {...register("email")} />
      <p>{errors.email?.message}</p>

        <label>Password:</label>
      <input {...register("password")} />
      <p>{errors.password?.message}</p>

      <input type="submit" />
    </form>
  )
}

// const  LoginForm : React.FC = () => {
//     const {state, dispatch}=useAuth();
//     const [email, setEmail] = useState<string>("");
//     const [password, setPassword] = useState<string>("");
//     const  handleSubmit= async(e: React.FormEvent) => {
//         e.preventDefault();
//         const res =await login(email, password);
//         dispatch({
//             type: "LOGIN",
//             payload: {
//                 user: res.data.user ,
//                 token: res.data.token
//             }
//         });
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//            <label>Email:</label>
//            <input 
//                type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//             />
//            <label>Password:</label>
//            <input 
//                type="password" 
//                value={password} 
//                onChange={(e) => setPassword(e.target.value)} 
//            />
//            <button type="submit">Login</button>
//         </form>
//     );
// }

