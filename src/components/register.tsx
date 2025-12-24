import { useAuth } from "../context/authContext";
import { login, register as registerCall} from "../services/authService";
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"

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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(schema),
  })
  const onSubmit = async(data:RegisterFormData) => {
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
        }


  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <label>Name:</label>
      <input {...register("name")} />
      <p>{errors.name?.message}</p>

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


// const RegisterForm: React.FC = () => {

//     const {state, dispatch}=useAuth();
//     const [name, setName] = useState<string>("");
//     const [email, setEmail] = useState<string>("");
//     const [password, setPassword] = useState<string>("");
    
//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         const res = await register(name, email, password);
//         console.log("Registration response:", res);
//         //במקרה שאין שגיאה בהרשמה נחבר את המשתמש אוטומטית
//         if(res.data.id)
//         {
//             console.log("Registering and logging in user:", res.data.user);
//             const res2 = await login(email, password);
//             dispatch({
//                 type: "LOGIN",
//                 payload: {
//                     user: res2.data.user,
//                     token: res2.data.token
//                 }
//             });
//         }
//     }

//     return (
//         <form onSubmit={handleSubmit}>
//               <label>Name:</label>
//               <input
//                     type="text"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                />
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
//            <button type="submit">next</button>
//         </form>
//     )
// }

// export default RegisterForm;