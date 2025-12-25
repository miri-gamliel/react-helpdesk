import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { createUser } from "../services/authService";


interface Props {
    open: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

interface FormValues {
    name: string;
    email: string;
    role: string;
    password: string;

}

export default function AddUserDialog({ open, onClose, onSuccess }: Props) {
    const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
    const onSubmit = async (data: FormValues) => {
        try {
            const res = await createUser(data.name, data.email, data.password, data.role, localStorage.getItem("token") || "");
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error("Error creating user:", error);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add new user</DialogTitle>

            <DialogContent>
                <Stack spacing={2} mt={1}>
                    <TextField
                        label="Name"
                        {...register("name", { required: "Name is required" })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />
                    <TextField
                        label="Email"
                        type="email"
                        {...register("email", { required: "Email is required" })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />
                    <TextField
                        select
                        label="Role"
                        defaultValue="user"
                        {...register("role", { required: true })}>

                        <MenuItem value="user">User</MenuItem>
                        <MenuItem value="agent">Agent</MenuItem>
                        <MenuItem value="admin">Admin</MenuItem>
                    </TextField>
                    <TextField
                        label="Password"
                        type="password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        })}
                        error={!!errors.password}
                        helperText={errors.password?.message || "Initial password for the user"}
                    />

                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit(onSubmit)}>
                    Create
                </Button>
            </DialogActions>
        </Dialog>

    );
}