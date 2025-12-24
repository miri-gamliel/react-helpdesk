import { useAuth } from "../context/authContext";
import { Button, Menu, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import type { Status } from "../interfaces";
import { getStatuses, updateTicket } from "../services/authService";
import type { Ticket } from "../pages/tickets-page";

interface TicketProps {
    ticket: Ticket;
}

export default function TicketActions({ ticket }: TicketProps) {
    const { state } = useAuth();
    const role = state.user?.role;
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const [statuses, setStatuses] = useState<Status[]>([]);

    function handleChange(newStatus: number) {
        console.log("Status changed to:", newStatus);
        updateTicket(ticket.id, {status_id:newStatus}, state.token || "");
    }
    useEffect(() => {
        const fetchStatuses = async () => {

            try {
                const res = await getStatuses(state.token || "");
                setStatuses(res.data);
            }
            catch (error) {
                console.error("Error fetching statuses:", error);
            }
        }
        fetchStatuses();
    }, [state.token]);

    return (
        <>
            {!(role === "customer") && (
                <>
                    <Button onClick={(e) => setAnchorEl(e.currentTarget)}>
                        Update status
                    </Button>

                    <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
                        {statuses.map((status) => (
                            <MenuItem key={status.id}
                                value={status.id}
                                onClick={() => {
                                    handleChange(status.id)
                                    setAnchorEl(null)
                                }}
                            >{status.name}</MenuItem>
                        ))}
                    </Menu>
                </>
            )}



        </>
    );
}
