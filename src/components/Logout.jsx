import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import Swal from "sweetalert2";

export default function Logout() {
    const navigate = useNavigate();

    async function handleLogout() {
        const result = await Swal.fire({
            title: "Logout?",
            icon: "question",
            background: "#2A2540",
            color: "#F8FAFC",
            confirmButtonColor: "#7C3AED",
            confirmButtonText: "Yes, logout",
            showCancelButton: true,
        });

        if (result.isConfirmed) {
            localStorage.removeItem("isLoggedIn");
            navigate("/admin");
        }
    }

    return (
        <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 hover:bg-[#6D28D9]"
        >
            <FaSignOutAlt />
            Logout
        </button>
    );
}