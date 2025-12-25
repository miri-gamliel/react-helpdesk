import { Box, Typography, Container, Paper, CircularProgress, Button } from "@mui/material";
import { use, useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { type User } from "../context/authContext";
import { get } from "react-hook-form";
import { getUsers } from "../services/authService";
import UsersTable from "../components/users-table";
import AddUserDialog from "../components/add-user-dialog";


export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [open, setOpen] = useState<boolean>(false);
    const fetchUsers = async () => {
        try {
            const res = await getUsers(localStorage.getItem("token") || "");
            setUsers(res.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [])
    if (loading) {
        return (
            <Container>
                <CircularProgress />
            </Container>
        );
    }
    if (users.length === 0) {
        return (
            <Container>
                <Typography>No users found</Typography>
            </Container>
        );
    }
    return (
        <>
            <Container>
                <Typography variant="h4" gutterBottom>Users</Typography>
                <UsersTable users={users} />
            </Container>
            <Button onClick={() => setOpen(true)}>Add user</Button>
            <AddUserDialog
                open={open}
                onClose={() => setOpen(false)}
                onSuccess={fetchUsers}
            />

        </>
    );
}
