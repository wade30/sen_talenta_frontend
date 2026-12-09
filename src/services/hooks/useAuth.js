import { useAuthContext } from "@/services/context/AuthContext.jsx";

export function useAuth() {
    return useAuthContext();
}

export default useAuth;
