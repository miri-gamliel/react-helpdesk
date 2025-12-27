import { Link } from "react-router-dom";
import type { Ticket } from "../pages/tickets-page";
import { useAuth } from "../context/authContext";
import { Avatar, Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from "@mui/material";
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber'; // אייקון לטיקט

interface TicketItemProps {
    ticket: Ticket;
}

const getStatusColor = (status: string | null) => {
    switch (status?.toLowerCase()) {
        case 'open': return 'success';    
        case 'closed': return 'default';
        case 'in progress': return 'warning';
        default: return 'primary';    
    }
};

const getPriorityColor = (priority: string | null) => {
    switch (priority?.toLowerCase()) {
        case 'high': return 'error';   
        case 'urgent': return 'error';    
        case 'medium': return 'warning';
        default: return 'info';        
    }
};



export default function TicketItem({ ticket }: TicketItemProps) {
    const { state } = useAuth();
    const role = state.user?.role || "customer";

    const formattedDate = new Date(ticket.created_at).toLocaleDateString("en-GB", {
        day: '2-digit', month: 'short', year: 'numeric'
    });

    return (
        <Card sx={{ mb: 2, borderRadius: 2, boxShadow: 1, '&:hover': { boxShadow: 4, transition: '0.3s' } }}>
            <CardActionArea component={Link} to={`/tickets/${ticket.id}`}>
                <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Avatar sx={{ bgcolor: 'primary.light' }}>
                                <ConfirmationNumberIcon />
                            </Avatar>
                            <Box>
                                <Typography variant="h6" component="div" fontWeight="bold">
                                    {ticket.subject}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                    Ticket #{ticket.id} • {formattedDate}
                                </Typography>
                            </Box>
                        </Box>

                        <Stack direction="column" alignItems="flex-end" spacing={1}>
                            {role === "customer" && (
                                <Chip 
                                    label={ticket.status_name || "Open"} 
                                    color={getStatusColor(ticket.status_name)} 
                                    size="small" 
                                    variant="outlined"
                                />
                            )}
                            
                            {role === "admin" && (
                                <Chip 
                                    icon={<ConfirmationNumberIcon sx={{ fontSize: 14 }} />}
                                    label={ticket.assigned_to ? `Agent ID: ${ticket.assigned_to}` : "Unassigned"} 
                                    color={ticket.assigned_to ? "secondary" : "default"}
                                    size="small" 
                                />
                            )}

                            <Chip 
                                label={ticket.priority_name || "Normal"} 
                                color={getPriorityColor(ticket.priority_name)}
                                size="small"
                                sx={{ height: 20, fontSize: '0.7rem' }} // קטן יותר
                            />
                        </Stack>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}