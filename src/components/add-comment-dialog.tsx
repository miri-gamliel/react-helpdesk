import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { useState } from "react";

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (content: string) => void;
}

export default function AddCommentDialog({ open, onClose, onSubmit }: Props) {
    const [content, setContent] = useState<string>("");

    const handleSubmit = () => {
        onSubmit(content);
        setContent("");
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add new comment</DialogTitle>

            <DialogContent>
                <TextField
                    label="Comment"
                    multiline
                    minRows={4}
                    fullWidth
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit}>
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}