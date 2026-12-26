import { Outlet, Navigate } from "react-router-dom";
import Logo from "../components/Logo";
import Logout from "../components/Logout";
import Sidebar from "../components/Sidebar";


export default function Layout() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
        return <Navigate to="/admin" />;
    }

    return (
        <div className="flex min-h-screen min-w-[1024px] flex-col bg-[#13111C] text-[#F8FAFC]">
            <header className="flex items-center justify-between border-b border-[#3D3659] bg-[#2A2540] px-6 py-3">
                <Logo />
                <Logout />
            </header>

            <div className="flex flex-1">
                <Sidebar/>
                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}