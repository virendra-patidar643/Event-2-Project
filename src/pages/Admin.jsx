import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBook, FaClock, FaUserGraduate, FaEnvelope, FaLock, FaChartBar } from "react-icons/fa";
import Logo from "../components/Logo";

const features = [
    { icon: <FaUserGraduate />, title: "Students", text: "Add, view, edit and delete student details" },
    { icon: <FaBook />, title: "Courses", text: "Keep all your courses in one list" },
    { icon: <FaClock />, title: "Batches", text: "Set batch name, timing and course" },
    { icon: <FaChartBar />, title: "Dashboard", text: "See totals and charts from saved data" },
];

const steps = ["Add a course", "Create a batch", "Add students"];

const boxStyle =
    "mb-4 flex items-center gap-3 rounded-lg border border-[#3D3659] bg-[#1C1929] px-4 text-[#9590AD] focus-within:border-[#A78BFA]";

const inputStyle = "w-full bg-transparent py-3 text-[#F8FAFC] outline-none";

export default function Admin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        if (email === "admin1234@gmail.com" && password === "admin@1234") {
            localStorage.setItem("isLoggedIn", "true");
            navigate("/");
        } else {
            setError("Wrong email or password");
        }
    }

    return (
        <div className="grid min-h-screen min-w-[1024px] grid-cols-[3fr_2fr] bg-[#13111C] text-[#F8FAFC]">
            {/* Left side */}
            <div className="flex flex-col justify-between gap-8 bg-[#2A2540] p-12">
                <Logo />

                <div>
                    <h1 className="mb-4 text-4xl font-bold">Student Management System</h1>
                    <p className="mb-8 text-[#C4C0D6]">
                        Manage courses, batches and students from one simple portal. No more
                        separate registers and sheets for your institute records.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                        {features.map((item) => (
                            <div key={item.title} className="rounded-xl border border-[#3D3659] bg-[#1C1929] p-5">
                                <div className="mb-3 w-fit rounded-lg bg-[#7C3AED] p-3 text-xl">{item.icon}</div>
                                <h3 className="font-semibold">{item.title}</h3>
                                <p className="text-sm text-[#9590AD]">{item.text}</p>
                            </div>
                        ))}
                    </div>

                    <h2 className="mb-3 mt-8 text-lg font-semibold">How it works</h2>
                    <div className="flex gap-3">
                        {steps.map((step, index) => (
                            <p key={step} className="rounded-full bg-[#1C1929] px-4 py-2 text-sm">
                                <span className="mr-2 text-[#F472B6]">{index + 1}.</span>
                                {step}
                            </p>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-[#9590AD]">For admin use only</p>
            </div>

            {/* Right side */}
            <div className="flex items-center justify-center">
                <form onSubmit={handleSubmit} className="w-96 rounded-2xl border border-[#3D3659] bg-[#2A2540] p-8">
                    <h2 className="mb-2 text-2xl font-semibold">Welcome back</h2>
                    <p className="mb-6 text-[#C4C0D6]">Login to your admin account</p>

                    <div className={boxStyle}>
                        <FaEnvelope />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputStyle}
                            required
                        />
                    </div>

                    <div className={boxStyle}>
                        <FaLock />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputStyle}
                            required
                        />
                    </div>

                    {error && <p className="mb-4 text-[#F87171]">{error}</p>}

                    <button className="w-full rounded-lg bg-[#7C3AED] py-3 font-semibold hover:bg-[#6D28D9]">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}