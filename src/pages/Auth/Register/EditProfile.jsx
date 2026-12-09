import { useState } from "react";
import { authAPI } from "../../services/api/services";
import { getApiError } from "../../services/api/api";
import { useAuthContext } from "../../services/context/AuthContext";

export default function EditProfile() {
    const { user, setUser } = useAuthContext();
    const [firstName, setFirstName] = useState(user?.first_name || "");
    const [phone, setPhone] = useState(user?.phone || "");
    const [feedback, setFeedback] = useState({ type: "", message: "" });

    const handleUpdate = async (e) => {
        e.preventDefault();
        setFeedback({ type: "", message: "" });

        try {
            const updatedProfile = await authAPI.updateProfile({
                first_name: firstName,
                phone: phone,
            });
            setUser(updatedProfile);
            setFeedback({ type: "success", message: "Profil mis à jour avec succès !" });
        } catch (error) {
            setFeedback({ type: "error", message: getApiError(error) });
        }
    };

    return (
        <form onSubmit={handleUpdate} className="space-y-4">
            {feedback.message && (
                <div
                    className={`p-3 rounded text-sm ${
                        feedback.type === "success"
                            ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                            : "bg-red-500/10 border border-red-500/30 text-red-400"
                    }`}
                >
                    {feedback.message}
                </div>
            )}
            {/* Champs de modification */}
        </form>
    );
}