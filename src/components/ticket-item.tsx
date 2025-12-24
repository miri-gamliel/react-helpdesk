import { Link } from "react-router-dom";
import type { Ticket } from "../pages/tickets-page";
import { useAuth } from "../context/authContext";

interface TicketItemProps {
    ticket: Ticket;
}

 

export default function TicketItem({ ticket }: TicketItemProps) {
    const { state } = useAuth();
    const role = state.user?.role || "customer";
    return (
        <Link to={`/tickets/${ticket.id}`}>
            <div className="ticket-header">
                <h3>{ticket.subject}</h3>
                {role==="customer"&&
                <span className={`status status-${ticket.status_name || "open"}`}>
                    {ticket.status_name || "Open"}
                </span>}
                {role === "admin" && (
                    <p>assigned to:{ticket.assigned_to ?? "Not assigned"}</p>)}
               

            </div>

            <div className="ticket-body">
                <p className="priority">
                    priority: {ticket.priority_name || "Normal"}
                </p>
                <p className="date">
                    Opened on: {new Date(ticket.created_at).toLocaleDateString("he-IL")}
                </p>
            </div>
        </Link>
    );
}