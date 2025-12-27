import TicketItem from "./ticket-item";
import { type Ticket } from "../pages/tickets-page";
import { Box, Paper, Typography } from "@mui/material";

interface Props {
    tickets: Ticket[];
}

export default function TicketList({ tickets }: Props) {
    if (!tickets || tickets.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    textAlign: 'center',
                    bgcolor: 'background.default',
                    borderRadius: 2,
                    border: '1px dashed #ccc',
                    mt: 2
                }}
            >
                {/* <InboxIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} /> */}
                <Typography variant="h6" color="text.secondary">
                    No tickets found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Your list is currently empty.
                </Typography>
            </Paper>
        );
    }
    return (
        <Box sx={{ mt: 2 }}>
            {tickets.map((ticket) => (
                <TicketItem key={ticket.id} ticket={ticket} />
            ))}
        </Box>);
}