import { useLoaderData } from "react-router-dom";
import type { Ticket } from "./tickets-page";
import TicketList from "../components/ticket-list";
import { useAuth } from "../context/authContext";
import { Container } from "@mui/material";
import TicketHeader from "../components/ticket-header";
import TicketInfo from "../components/ticket-info";
import TicketActions from "../components/ticket-actions";
import TicketComments from "../components/ticket-comments";

export default function TicketPage(){
    const {state} = useAuth();
    const ticket = useLoaderData() as Ticket;
    return(
      <>
   
        <Container maxWidth="md">
        <TicketHeader ticket={ticket}/>
        <TicketInfo ticket={ticket}/>
        <TicketActions ticket={ticket}/>
        <TicketComments ticket={ticket}/>
        </Container>

      </>
       );
}