export interface Status {
    id: number;
    name: string;
}

export interface Priority {
    id: number;
    name: string;
}
export interface Comment {
    id: number;
    ticket_id: number;
    author_id: number;
    content: string;
    author_name: string;
    author_email: string;
    created_at: string;
}

export interface UpdateTicketPayload {
    status_id?: number;
    priority_id?: number;
    assigned_to?: number;
}

