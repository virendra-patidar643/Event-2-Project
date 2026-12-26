import { NavLink } from "react-router-dom";
import { FaHome, FaBook, FaClock, FaUserGraduate } from "react-icons/fa";

const links = [
    { path: "/", name: "Dashboard", icon: <FaHome /> },
    { path: "/course", name: "Course", icon: <FaBook /> },
    { path: "/batch", name: "Batch", icon: <FaClock /> },
    { path: "/student", name: "Student", icon: <FaUserGraduate /> },
];

export default function Sidebar() {
    return (
        <aside className="w-60 border-r border-[#3D3659] bg-[#1C1929] p-4">
            {links.map((link) => (
                <NavLink
                    key={link.path}
                    to={link.path}
                    end
                    className={({ isActive }) =>
                        `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 ${isActive ? "bg-[#7C3AED]" : "hover:bg-[#352F50]"
                        }`
                    }
                >
                    {link.icon}
                    {link.name}
                </NavLink>
            ))}
        </aside>
    );
}
