import { Card, CardContent, Divider, Stack, Typography } from "@mui/material";
import type { Ticket } from "../pages/tickets-page";

interface TicketProps {
    ticket: Ticket;
}
export default function TicketInfo({ ticket }: TicketProps) {
    return(
    <Card>
      <CardContent>
        <Stack spacing={2}>
          {/* Description */}
          <Typography variant="body1">
            {ticket.description}
          </Typography>

          <Divider />

          {/* Meta info */}
          <Stack spacing={0.5}>
            <Typography variant="caption" color="text.secondary">
              Created at:{" "}
              {new Date(ticket.created_at).toLocaleString("he-IL")}
            </Typography>

            {ticket.updated_at && (
              <Typography variant="caption" color="text.secondary">
                Updated at:{" "}
                {new Date(ticket.updated_at).toLocaleString("he-IL")}
              </Typography>
            )}

            {ticket.assigned_to && (
              <Typography variant="caption">
                Assigned to agent #{ticket.assigned_to}
              </Typography>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>

    );
}