import { BarChart, Bar, PieChart, Pie, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { FaUserGraduate, FaBook, FaClock } from "react-icons/fa";

const colors = ["#7C3AED", "#F472B6", "#34D399", "#FBBF24", "#38BDF8"];
const boxStyle = "rounded-xl border border-[#3D3659] bg-[#2A2540] p-5";

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function ChartBox({ title, hasData, children }) {
    return (
        <div className={boxStyle}>
            <h3 className="mb-4 font-semibold">{title}</h3>
            {hasData ? (
                <ResponsiveContainer width="100%" height={350}>
                    {children}
                </ResponsiveContainer>
            ) : (
                <p className="text-[#9590AD]">No data found</p>
            )}
        </div>
    );
}

export default function Dashboard() {
    const students = getData("students");
    const courses = getData("courses");
    const batches = getData("batches");

    const cards = [
        { title: "Total Students", value: students.length, icon: <FaUserGraduate /> },
        { title: "Total Courses", value: courses.length, icon: <FaBook /> },
        { title: "Total Batches", value: batches.length, icon: <FaClock /> },
    ];

    // har batch me kitne students
    const batchData = batches.map((batch) => ({
        name: batch.code,
        students: students.filter((s) => s.batchId === batch.id).length,
    }));

    // har course me kitne batches
    const courseData = courses
        .map((course, index) => ({
            name: course.name,
            value: batches.filter((b) => b.courseId === course.id).length,
            fill: colors[index % colors.length],
        }))
        .filter((item) => item.value > 0);

    // date ke hisaab se total students (id = Date.now())
    const totals = {};
    students.forEach((s, index) => {
        const date = new Date(s.id).toLocaleDateString("en-IN");
        totals[date] = index + 1;
    });

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
                {cards.map((card) => (
                    <div key={card.title} className={`${boxStyle} flex items-center justify-between`}>
                        <div>
                            <p className="text-[#C4C0D6]">{card.title}</p>
                            <h2 className="text-3xl font-bold">{card.value}</h2>
                        </div>
                        <div className="text-3xl text-[#F472B6]">{card.icon}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <ChartBox title="Students per batch" hasData={batchData.length > 0}>
                    <BarChart data={batchData}>
                        <XAxis dataKey="name" stroke="#C4C0D6" />
                        <YAxis stroke="#C4C0D6" allowDecimals={false} />
                        <Tooltip
                            cursor={{ fill: "#352F50" }}
                            contentStyle={{ background: "#1C1929", border: "1px solid #3D3659" }}
                        />
                        <Bar dataKey="students" fill="#7C3AED" />
                    </BarChart>
                </ChartBox>

                <div className={boxStyle}>
                    <h3 className="mb-4 font-semibold">Batches per course</h3>

                    {courseData.length === 0 ? (
                        <p className="text-[#9590AD]">No data found</p>
                    ) : (
                        <div className="flex items-center gap-6">
                            <div className="relative h-[250px] w-1/2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={courseData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} stroke="#2A2540" strokeWidth={4} />
                                        <Tooltip
                                            contentStyle={{ background: "#1C1929", border: "1px solid #3D3659" }}
                                            itemStyle={{ color: "#F8FAFC" }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold">{batches.length}</span>
                                    <span className="text-sm text-[#9590AD]">Batches</span>
                                </div>
                            </div>

                            <div className="w-1/2 space-y-2">
                                {courseData.map((c) => (
                                    <div key={c.name} className="flex items-center justify-between rounded-lg bg-[#1C1929] px-4 py-2">
                                        <div className="flex items-center gap-2">
                                            <span className="h-3 w-3 rounded-full" style={{ background: c.fill }} />
                                            {c.name}
                                        </div>
                                        <span className="font-semibold">{c.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
