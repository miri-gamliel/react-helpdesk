import type { Ticket } from "../pages/tickets-page";
import {Card, CardContent, Typography, Chip, Stack} from "@mui/material";

interface TicketProps {
    ticket: Ticket;
}
export default function TicketHeader({ticket}: TicketProps) {

    return (
        <Card>
            <CardContent>
                <Typography variant="h5">
                    {ticket.subject}
                </Typography>
                <Stack direction="row" spacing={1} marginTop={2}>
                    <Chip label={ticket.status_name || "Open"} color="primary" />
                    <Chip label={ticket.priority_name || "Normal"} color="secondary" />
                </Stack>
            </CardContent>
        </Card>

    );
}