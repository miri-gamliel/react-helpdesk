import { Avatar, Button, Divider, List, ListItem, Stack, Typography } from "@mui/material";
import type { Ticket } from "../pages/tickets-page";
import type { Comment } from "../interfaces";
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext";
import { addComment, getCommentsByTicketId } from "../services/authService";
import AddCommentDialog from "./add-comment-dialog";

interface TicketProps {
    ticket: Ticket;
}
export default function TicketComments({ ticket }: TicketProps) {
    const [comments, setComments] = useState<Comment[]>([]);
    const { state } = useAuth();
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const fetchComments = async () => {
        try {
            const res = await getCommentsByTicketId(ticket.id, state.token || "");
            setComments(res.data);
        }
        catch (error) {
            console.error("Error fetching comments:", error);
        }
    }

    const submitAddComment = async (content: string) => {
        const res = await addComment(ticket.id, content, state.token || "");
        if (res.status === 201) {
            setComments([...comments, res.data]);
        }
        //else show error
    }

    useEffect(() => {
        //if אם לא עבר זמן לקחת מהזיכרון
        fetchComments();
    }, [state.token]);

    if (comments.length === 0) {
        return <Typography>אין תגובות לטיקט זה</Typography>;
    }

    return (
        <>
            <List>
                {comments.map((comment) => (
                    <div key={comment.id}>
                        <ListItem alignItems="flex-start">
                            <Avatar sx={{ mr: 2 }}>
                                {comment.author_name?.[0]?.toUpperCase() || "U"}
                            </Avatar>
                            <Stack>
                                <Typography variant="subtitle2">
                                    {comment.author_name || "Unknown Author"}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {new Date(comment.created_at).toLocaleString("he-IL")}
                                </Typography>
                                <Typography variant="body1" >
                                    {comment.content}
                                </Typography>
                            </Stack>
                        </ListItem>
                        <Divider component="li" />
                    </div>
                ))}
            </List>


            <Button variant="contained" onClick={handleOpen} sx={{ mt: 2 }}>
                Add comment
            </Button>

            <AddCommentDialog
                open={open}
                onClose={handleClose}
                onSubmit={submitAddComment}
            />


        </>
    );
}