import { useLoaderData, useNavigate } from "react-router-dom";
import type { Ticket } from "./tickets-page";
import TicketList from "../components/ticket-list";
import { useAuth } from "../context/authContext";
import { Button, Container, Stack } from "@mui/material";
import TicketHeader from "../components/ticket-header";
import TicketInfo from "../components/ticket-info";
import TicketActions from "../components/ticket-actions";
import TicketComments from "../components/ticket-comments";
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; 


export default function TicketPage(){
    const {state} = useAuth();
    const ticket = useLoaderData() as Ticket;
    const navigate = useNavigate(); 
    return(
      <>
   <Container maxWidth="md" sx={{ py: 4 }}>
            <Button 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate('/tickets')}
                sx={{ mb: 3, textTransform: 'none' }}
            >
                Back to List
            </Button>
            
            <Stack spacing={3}>
                <TicketHeader ticket={ticket}/>
                <TicketInfo ticket={ticket}/>
                <TicketActions ticket={ticket}/>
                <TicketComments ticket={ticket}/>
            </Stack>
        </Container>
      </>
       );
}