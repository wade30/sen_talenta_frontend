import { Navigate } from 'react-router-dom';

// La double vérification fait partie du flux de connexion (voir Login) : cette route y renvoie.
export default function VerifyOTP() {
    return <Navigate to="/auth/login" replace />;
}
