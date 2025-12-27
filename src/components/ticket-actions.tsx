import { useAuth, type User } from "../context/authContext";
import { Button, Menu, MenuItem, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import type { Status } from "../interfaces";
import { getStatuses, getUsers, updateTicket } from "../services/authService";
import type { Ticket } from "../pages/tickets-page";
import SettingsIcon from '@mui/icons-material/Settings';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';

interface TicketProps {
    ticket: Ticket;
}

export default function TicketActions({ ticket }: TicketProps) {
    const { state } = useAuth();
    const role = state.user?.role;
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [agents, setAgents] = useState<User[]>([]);
    const [assignAnchorEl, setAssignAnchorEl] = useState<null | HTMLElement>(null);

    function handleChange(newStatus: number) {
        console.log("Status changed to:", newStatus);
        updateTicket(ticket.id, { status_id: newStatus }, state.token || "");
    }
    function handleAssign(agentId: number) {
        updateTicket(ticket.id,{ assigned_to: agentId },state.token || "");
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
    useEffect(() => {
        if (role !== "admin") return;
        const fetchAgents = async () => {
            try {
                const res = await getUsers(state.token || "");
                setAgents(res.data.filter((u: any) => u.role === "agent"));
            } catch (e) {
                console.error("Error fetching agents", e);
            }
        };

        fetchAgents();
    }, [role, state.token]);

    return (
        <>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
            {!(role === "customer") && (
                <>
                <Button 
                    variant="outlined" 
                    startIcon={<SettingsIcon />}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                >
                    Update Status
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
            {role === "admin" && (
                <>
                <Button 
                    variant="contained" 
                    startIcon={<AssignmentIndIcon />}
                    onClick={(e) => setAssignAnchorEl(e.currentTarget)}
                >
                    Assign Agent
                </Button>
                                    <Menu
                        anchorEl={assignAnchorEl}
                        open={Boolean(assignAnchorEl)}
                        onClose={() => setAssignAnchorEl(null)}
                    >
                        {agents.map((agent) => (
                            <MenuItem
                                key={agent.id}
                                onClick={() => {
                                    handleAssign(agent.id);
                                    setAssignAnchorEl(null);
                                }}
                            >
                                {agent.name}
                            </MenuItem>
                        ))}
                    </Menu>
</>
            )}
        </Stack>
           

        </>
    );
}
