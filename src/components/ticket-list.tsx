import TicketItem from "./ticket-item";
import {type Ticket } from "../pages/tickets-page";

interface Props {
  tickets: Ticket[];
}

export default function TicketList({ tickets }:Props) {
         if (!tickets||tickets.length === 0) {
            if(!tickets)
                console.log("tickets is null or undefined");
            else
                console.log("tickets array is empty");
                return <div>אין טיקטים להצגה</div>;
}
    return(
        <>
        {tickets.map((ticket) => (
            <TicketItem key={ticket.id} ticket={ticket} />
        ))}
        </>
    );
}