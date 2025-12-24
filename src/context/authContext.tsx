import { createContext, useReducer, useContext, type Dispatch, type ReactNode } from "react";

export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at?: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
}

export const initialAuthState: AuthState = {
    user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user") as string) : null,
    token: localStorage.getItem("token") || null
};

interface authContextValue {
    state: AuthState;
    dispatch: React.Dispatch<AuthAction>;
}

export const AuthContext = createContext<authContextValue | undefined>(undefined);

type AuthAction =
    | { type: "LOGIN"; payload: { user: User; token: string } }
    | { type: "LOGOUT" };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
    switch (action.type) {
        case "LOGIN":
            console.log("Reducer LOGIN action payload:", action.payload);
            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("user", JSON.stringify(action.payload.user));
            return {
                user: action.payload.user,
                token: action.payload.token
            };
        case "LOGOUT":
            localStorage.setItem("token","");
            localStorage.setItem("user", "");
            return {
                user: null,
                token: null
            };
        default:
            return state;
    }
};



export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialAuthState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

