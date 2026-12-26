import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const pageSize = 5;

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export default function Course() {
    const [courses, setCourses] = useState(() => getData("courses"));
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(courses.length / pageSize);
    const visible = courses.slice((page - 1) * pageSize, page * pageSize);

    function saveData(list) {
        setCourses(list);
        localStorage.setItem("courses", JSON.stringify(list));
    }

    function resetForm() {
        setName("");
        setEditId(null);
        setError("");
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "") {
            setError("Course name is required");
            return;
        }

        if (editId) {
            saveData(courses.map((c) => (c.id === editId ? { ...c, name: name.trim() } : c)));
        } else {
            saveData([...courses, { id: Date.now(), name: name.trim() }]);
        }
        resetForm();
    }

    function handleEdit(course) {
        setEditId(course.id);
        setName(course.name);
        setError("");
    }

    async function handleDelete(id) {
        const darkTheme = { background: "#2A2540", color: "#F8FAFC", confirmButtonColor: "#7C3AED" };

        if (getData("batches").some((b) => b.courseId === id)) {
            Swal.fire({
                ...darkTheme,
                icon: "error",
                title: "Cannot delete",
                text: "This course has batches. Delete those batches first.",
            });
            return;
        }

        const result = await Swal.fire({
            ...darkTheme,
            icon: "warning",
            title: "Delete this course?",
            text: "You cannot undo this.",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            confirmButtonColor: "#DC2626",
        });

        if (!result.isConfirmed) return;

        const list = courses.filter((c) => c.id !== id);
        saveData(list);
        resetForm();

        if (page > 1 && page > Math.ceil(list.length / pageSize)) {
            setPage(page - 1);
        }

        Swal.fire({ ...darkTheme, icon: "success", title: "Deleted", timer: 1500, showConfirmButton: false });
    }

    return (
        <div>
            <h2 className="mb-4 text-2xl font-semibold">Courses</h2>

            <form onSubmit={handleSubmit} className="mb-2 flex gap-3">
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Course name"
                    className="w-80 rounded-lg border border-[#3D3659] bg-[#1C1929] px-4 py-2 outline-none focus:border-[#A78BFA]"
                />
                <button className="rounded-lg bg-[#7C3AED] px-5 py-2">
                    {editId ? "Update" : "Add"}
                </button>
                {editId && (
                    <button type="button" onClick={resetForm} className="rounded-lg border border-[#3D3659] px-5 py-2">
                        Cancel
                    </button>
                )}
            </form>
            <p className="mb-3 h-6 text-[#F87171]">{error}</p>

            {courses.length === 0 ? (
                <p className="text-[#9590AD]">No data found</p>
            ) : (
                <>
                    <table className="w-full bg-[#2A2540] text-left">
                        <thead className="bg-[#1C1929]">
                            <tr>
                                <th className="p-3">S.No</th>
                                <th className="p-3">Course Name</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((course, index) => (
                                <tr key={course.id} className="border-t border-[#3D3659]">
                                    <td className="p-3">{(page - 1) * pageSize + index + 1}</td>
                                    <td className="p-3">{course.name}</td>
                                    <td className="flex gap-4 p-3">
                                        <button onClick={() => handleEdit(course)} title="Edit" className="text-[#38BDF8]">
                                            <FaEdit />
                                        </button>
                                        <button onClick={() => handleDelete(course.id)} title="Delete" className="text-[#F87171]">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="mt-4 flex gap-2">
                        <button disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded border border-[#3D3659] px-3 py-1 disabled:opacity-40">
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i}
                                onClick={() => setPage(i + 1)}
                                className={`rounded px-3 py-1 ${page === i + 1 ? "bg-[#7C3AED]" : "border border-[#3D3659]"}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="rounded border border-[#3D3659] px-3 py-1 disabled:opacity-40">
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}