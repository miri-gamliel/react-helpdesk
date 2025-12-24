import { Card, CardContent, Container, Typography } from "@mui/material";
import NewTicketForm from "../components/new-ticket-form";


export default function NewTicketPage() {
    return (
        <Container maxWidth="sm">
            <Typography variant="h4" gutterBottom>
                Create new ticket
            </Typography>
            /*להוסיף פה משפט חמוד של הוראה או משהו שמדייק*/

            <Card>
                <CardContent>
                    <NewTicketForm />
                </CardContent>
            </Card>
        </Container>
    );
}