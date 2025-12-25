import { createBrowserRouter, redirect } from "react-router-dom";
import App from "./App";
import LoginPage from "./pages/login-page";
import DashboardPage from "./pages/dashboard-page";
import TicketsPage from "./pages/tickets-page";
import TicketPage from "./pages/ticket-page";
import NewTicketPage from "./pages/newTicket-page";
import ErrorPage from "./pages/error-page";
import AdminUsersPage from "./pages/admin-users-page";
import AdminSystemPage from "./pages/admin-system-page";
import Role from "./components/role";
import { getTickets, getUsers } from "./services/authService";
import { useAuth } from "./context/authContext";
import { getTicketById } from "./services/authService";

async function loadTickets() {

        try {
            const res = await getTickets(localStorage.getItem("token") || "");
            console.log("Tickets fetch response:", res);
            if (res.status !== 200) {
                if (res.status === 403) {
                    throw new Response("No permission", { status: 403 });
                }
                if(res.status === 401){
                    //אין token,token פג תוקף

                }
                if (res.status === 404) {
                    throw new Response("Not found", { status: 404 });
                }
                throw new Response("Server error", { status: res.status });
            }
            return res.data;
        }
        catch (error) {
            throw new Response("Network error", { status: 503 });
        }
}

async function ticketLoader({ params }: any) {
  const id = params.id;
  const res = await getTicketById(Number(id), localStorage.getItem("token") || "");
  //if errors///
  return res.data;

  //try and catch
}


const route = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/login", element: <LoginPage />
            },
            {
                path: "/dashboard", element: <DashboardPage />
            },
            {
                path: "/tickets", element: <TicketsPage />,
                loader: loadTickets
            },
            {
                path: "/tickets/:id", element: <TicketPage />,
                loader: ticketLoader
            },
            {
                path: "tickets/new", element: <Role roles={["customer"]}><NewTicketPage /></Role>
            },
            {
                path: "/admin/users", element: <Role roles={["admin"]}><AdminUsersPage /></Role>
            },
            {
                path: "/admin/system", element: <Role roles={["admin"]}><AdminSystemPage /></Role>
            },
            {
                path: "/*", element: <ErrorPage />
            }
        ]
    }
]);

export default route;
