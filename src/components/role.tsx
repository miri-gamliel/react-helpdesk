import { type FC } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
interface RoleProps {
    children?: React.ReactNode;
    roles: string[];
}
const Role: FC<RoleProps> = ({ children, roles }) => {
    const { state } = useAuth();

    if (!roles.includes(state.user?.role || ""))
    {
        const fallback = document.referrer || "/login";
        return <Navigate to={fallback} replace />;
    }
    return <>{children}</>
}
export default Role;
