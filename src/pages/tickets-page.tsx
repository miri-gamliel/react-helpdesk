import { useLoaderData, useNavigate } from "react-router-dom";
import TicketList from "../components/ticket-list";
import { useAuth } from "../context/authContext";
import { Box, Button, CircularProgress, Container, Divider, Typography } from "@mui/material";
import NewTicketPage from "./newTicket-page";

export interface Ticket {
    id: number;
    subject: string;
    description: string;
    status_id: number | null;
    priority_id: number;
    status_name: string | null;
    priority_name: string | null;
    created_by: number;
    assigned_to: number;
    created_at: string;
    updated_at: string | null;
}

export default function TicketsPage() {

    const { state } = useAuth();
    const tickets = useLoaderData() as Ticket[];
    const navigate = useNavigate();


    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                    Support Tickets
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Manage and track your support requests here.
                </Typography>
            </Box>

            <TicketList tickets={tickets} />

            {state.user?.role === "customer" && (
                <Box sx={{ mt: 6 }}>
                    <Divider sx={{ mb: 4 }}>
                        <Typography variant="caption" color="text.secondary">
                            ACTIONS
                        </Typography>
                    </Divider>

                    <Button
                        variant="contained"
                        onClick={() => navigate("/tickets/new")}
                    >
                        Create New Ticket
                    </Button>
                </Box>
            )}
        </Container>

    );

}  