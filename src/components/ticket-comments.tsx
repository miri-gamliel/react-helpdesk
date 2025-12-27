import { Avatar, Box, Button, Chip, Divider, List, ListItem, ListItemText, Paper, Stack, Typography } from "@mui/material";
import type { Ticket } from "../pages/tickets-page";
import type { Comment } from "../interfaces";
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext";
import { addComment, getCommentsByTicketId } from "../services/authService";
import AddCommentDialog from "./add-comment-dialog";
import React from "react";
import AddCommentIcon from '@mui/icons-material/AddComment';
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
        <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                Discussion
                <Chip label={comments.length} size="small" />
            </Typography>
            
            <Paper variant="outlined" sx={{ borderRadius: 3, bgcolor: '#fafafa' }}>
                <List sx={{ p: 0 }}>
                    {comments.length === 0 ? (
                        <Typography sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }}>
                            No comments yet. Be the first to reply!
                        </Typography>
                    ) : (
                        comments.map((comment, index) => (
                            <React.Fragment key={comment.id}>
                                <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                                    <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>
                                        {comment.author_name?.[0]?.toUpperCase()}
                                    </Avatar>
                                    <ListItemText
                                        primary={
                                            <Stack direction="row" justifyContent="space-between">
                                                <Typography variant="subtitle2" fontWeight="bold">
                                                    {comment.author_name}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {new Date(comment.created_at).toLocaleString("en-GB")}
                                                </Typography>
                                            </Stack>
                                        }
                                        secondary={
                                            <Typography variant="body2" color="text.primary" sx={{ mt: 1 }}>
                                                {comment.content}
                                            </Typography>
                                        }
                                    />
                                </ListItem>
                                {index < comments.length - 1 && <Divider component="li" />}
                            </React.Fragment>
                        ))
                    )}
                </List>
            </Paper>

            <Button 
                variant="contained" 
                fullWidth 
                onClick={handleOpen} 
                sx={{ mt: 2, py: 1.5, borderRadius: 2 }}
                startIcon={<AddCommentIcon />}
            >
                Post a Reply
            </Button>

            <AddCommentDialog open={open} onClose={handleClose} onSubmit={submitAddComment} />
        </Box>
        </>
    );
}