import { useLoaderData } from "react-router-dom";
import TicketList from "../components/ticket-list";
import { useAuth } from "../context/authContext";
import { CircularProgress } from "@mui/material";
import NewTicketPage from "./newTicket-page";

export interface Ticket{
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

export default function TicketsPage(){

    const {state} = useAuth();
    console.log("user:", state);
    const tickets = useLoaderData() as  Ticket[] ;
    console.log("Loaded tickets:", tickets);
    return(
        <div>
            <h1>Tickets Page</h1>
            <TicketList tickets={tickets} />
            {state.user?.role === "customer" &&<NewTicketPage/>}
            
        </div>
    );

}  