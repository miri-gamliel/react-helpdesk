import { Avatar, Box, Button, Card, CardContent, Container, Typography } from "@mui/material";
import NewTicketForm from "../components/new-ticket-form";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; 
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh'; 

export default function NewTicketPage() {
    const navigate = useNavigate();
    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            
            <Button 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate('/tickets')}
                sx={{ mb: 2, textTransform: 'none', color: 'text.secondary' }}
            >
                Back to Tickets List
            </Button>

            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Avatar 
                    sx={{ 
                        bgcolor: 'secondary.light', 
                        width: 56, 
                        height: 56, 
                        margin: '0 auto', 
                        mb: 2 
                    }}
                >
                    <AutoFixHighIcon fontSize="large" sx={{ color: 'white' }} />
                </Avatar>

                <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                    Open a New Ticket
                </Typography>
                
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '80%', margin: '0 auto' }}>
                    Running into trouble? Don't worry! Describe your issue below, 
                    and our team will jump right on it to help you out.
                </Typography>
            </Box>

            <Card elevation={3} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 4 }}> 
                    <NewTicketForm />
                </CardContent>
            </Card>
            
       </Container>
    );
}