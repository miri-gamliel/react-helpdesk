import { Alert, Button, CircularProgress, Snackbar, Stack, TextField } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../services/authService";

interface FormValues {
    subject: string;
    description: string;
}

export default function NewTicketForm() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
    const navigate = useNavigate();
    const[loading,setLoading]=useState<boolean>(false);
    const[snackbar,setSnackbar]=useState<{open:boolean; message: string; severity: "success" | "error"}>({ open: false, message: "", severity: "success" });
    const onSubmit = async (data: FormValues) => {
        setLoading(true);
        try {
        const res = await createTicket(data.subject, data.description, localStorage.getItem("token") || "");
        setSnackbar({ open: true, message: "Ticket created successfully!", severity: "success" });
        setTimeout(()=>{
        navigate("/tickets/"+res.data.id);},1000)
        }catch(error){
            console.error("Error creating ticket:", error);
            setSnackbar({ open: true, message: "Error creating ticket", severity: "error" });
        }
        setLoading(false);
    };


    return (
        <Stack spacing={2} maxWidth={600} mx="auto" mt={4}>
            <TextField label="Subject"
                {...register("subject", { required: true })}
                error={!!errors.subject}
                helperText={errors.subject ? "Subject is required" : ""}
            />
            <TextField
                label="Description"
                multiline
                rows={4}
                {...register("description", { required: true })}
                error={!!errors.description}
                helperText={errors.description ? "Description is required" : ""}
            />
            <Button disabled={loading} variant="contained" onClick={handleSubmit(onSubmit)}                 startIcon={loading ? <CircularProgress size={20} /> : null}>
                Create Ticket
            </Button>
            <Button onClick={() => navigate(-1)}>Cancel</Button>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            >
                <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Stack>
    );
}