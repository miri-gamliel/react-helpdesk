import type { Ticket } from "../pages/tickets-page";
import {Card, CardContent, Typography, Chip, Stack, Paper} from "@mui/material";

interface TicketProps {
    ticket: Ticket;
}
export default function TicketHeader({ticket}: TicketProps) {

    return (

        <Paper elevation={0} sx={{ p: 3, bgcolor: 'primary.main', color: 'white', borderRadius: 3 }}>
            <Typography variant="overline" sx={{ opacity: 0.8 }}>
                Ticket ID: #{ticket.id}
            </Typography>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                {ticket.subject}
            </Typography>
            <Stack direction="row" spacing={1.5}>
                <Chip 
                    label={ticket.status_name || "Open"} 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 'bold' }} 
                />
                <Chip 
                    label={ticket.priority_name || "Normal"} 
                    variant="outlined"
                    sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} 
                />
            </Stack>
        </Paper>
        
    );
}