import { Box, Card, CardContent, Divider, Stack, Typography } from "@mui/material";
import type { Ticket } from "../pages/tickets-page";

interface TicketProps {
    ticket: Ticket;
}
export default function TicketInfo({ ticket }: TicketProps) {
    return(
      <>
      <Card sx={{ borderRadius: 3 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                    Description
                </Typography>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-line', mb: 3 }}>
                    {ticket.description}
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
                    <Box>
                        <Typography variant="caption" color="text.secondary" display="block">Created At</Typography>
                        <Typography variant="body2">{new Date(ticket.created_at).toLocaleString("en-GB")}</Typography>
                    </Box>
                    {ticket.assigned_to && (
                        <Box>
                            <Typography variant="caption" color="text.secondary" display="block">Assigned Agent</Typography>
                            <Typography variant="body2">Agent ID #{ticket.assigned_to}</Typography>
                        </Box>
                    )}
                </Box>
            </CardContent>
        </Card>
</>
    );
}