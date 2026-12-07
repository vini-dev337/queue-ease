import { useNavigate } from "react-router";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const LogOut = () => {
    const navigate = useNavigate();
    const { setIsLoggedIn } = useAuth();

    const handleLogOut = async () => {
        try {
            const response = await api.post("/auth/logout");

            if (response.data.success) {
                setIsLoggedIn(false);
                navigate("/");
            }
        } catch (error) {
            console.log("Logout error:", error.response?.data || error.message);
        }
    };

    return (
        <button onClick={handleLogOut}
            className="h-11 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-[#1d4ed8]"
        >
            Log out
        </button>
    );
};

export default LogOut;