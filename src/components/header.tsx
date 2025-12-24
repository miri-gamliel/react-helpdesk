import {useAuth} from "../context/authContext";

export default function Header(){

    const {state, dispatch}=useAuth();
    return(
        <header>
            {state.user ? (
                <div>
                    <span>Welcome, {state.user.name}!</span>
                    <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
                </div>
            ) : (
                <button onClick={() => <login</button>}
            )}
        </header>
    );
}