import axios from "axios";
import { type UpdateTicketPayload } from "../interfaces";
import { API_BASE_URL } from "../config";   


export async function register(name:string,email:string,password:string)
{
    const res = await axios.post(`${API_BASE_URL}/auth/register`,{name,email,password});
    return {data:res.data,status:res.status};
}

export async function login(email:string,password:string)
{
    const res = await axios.post(`${API_BASE_URL}/auth/login`,{email,password});
    return {data:res.data,status:res.status};
}


//admin only functions
export async function getUsers(token:string)
{
    const res = await axios.get(`${API_BASE_URL}/users`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function createUser(name:string,email:string,password:string,role:string,token:string) 
{
    const res = await axios.post(`${API_BASE_URL}/users`,{name,email,password,role},{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function getUserById(id:number,token:string)
{
    const res = await axios.get(`${API_BASE_URL}/users/${id}`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

//tickets
export async function getTickets(token:string)
{
    const res = await axios.get(`${API_BASE_URL}/tickets`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function createTicket(subject:string,description:string,token:string)
{
    const res = await axios.post(`${API_BASE_URL}/tickets`,{subject,description},{headers:
        {Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function getTicketById(id:number,token:string)
{
    const res = await axios.get(`${API_BASE_URL}/tickets/${id}`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function updateTicket(id:number,updateTicket:UpdateTicketPayload,token:string)
{
    const res = await axios.patch(`${API_BASE_URL}/tickets/${id}`,updateTicket,{headers:
        { Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function deleteTicket(id:number,token:string)
{
    const res = await axios.delete(`${API_BASE_URL}/tickets/${id}`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

//comments
export async function getCommentsByTicketId(ticket_id:number,token:string)
{
    const  res = await axios.get(`${API_BASE_URL}/tickets/${ticket_id}/comments`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function addComment(ticket_id:number,content:string,token:string)
{
    const res = await axios.post(`${API_BASE_URL}/tickets/${ticket_id}/comments`,{content},{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

//statuses
export async function getStatuses(token:string)
{
    const res = await axios.get(`${API_BASE_URL}/statuses`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function createStatus(name:string,token:string)
{
    const res = await axios.post(`${API_BASE_URL}/statuses`,{name},{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

//priorities
export async function getPriorities(token:string)
{
    const res = await axios.get(`${API_BASE_URL}/priorities`,{headers:{Authorization:`Bearer ${token}`}});
    return {data:res.data,status:res.status};
}

export async function createPriority(name:string,token:string)
{
    
}


