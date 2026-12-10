import { useContext } from "react";
import AuthContext from "./authContext.js";

export function useAuthContext() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuthContext doit être utilisé dans un AuthProvider."
        );
    }

    return context;
}

export const useAuth = useAuthContext;
