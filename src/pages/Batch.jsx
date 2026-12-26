import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const pageSize = 5;
const emptyForm = { code: "", timing: "", courseId: "" };
const darkTheme = { background: "#2A2540", color: "#F8FAFC", confirmButtonColor: "#7C3AED" };
const inputStyle = "rounded-lg border border-[#3D3659] bg-[#1C1929] px-4 py-2 outline-none focus:border-[#A78BFA]";
const pageBtn = "rounded border border-[#3D3659] px-3 py-1 disabled:opacity-40";

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export default function Batch() {
    const [batches, setBatches] = useState(() => getData("batches"));
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);

    const courses = getData("courses");
    const totalPages = Math.ceil(batches.length / pageSize);
    const visible = batches.slice((page - 1) * pageSize, page * pageSize);

    function saveData(list) {
        setBatches(list);
        localStorage.setItem("batches", JSON.stringify(list));
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function resetForm() {
        setForm(emptyForm);
        setEditId(null);
        setError("");
    }

    function handleSubmit(e) {
        e.preventDefault();

        const data = {
            code: form.code.trim().toUpperCase(),
            timing: form.timing.trim(),
            courseId: Number(form.courseId),
        };

        if (!data.code || !data.timing || !data.courseId) {
            setError("All fields are required");
            return;
        }

        if (batches.some((b) => b.code === data.code && b.id !== editId)) {
            setError("Batch code already exists");
            return;
        }

        if (editId) {
            saveData(batches.map((b) => (b.id === editId ? { id: editId, ...data } : b)));
        } else {
            saveData([...batches, { id: Date.now(), ...data }]);
        }
        resetForm();
    }

    function handleEdit(batch) {
        setEditId(batch.id);
        setForm({ code: batch.code || "", timing: batch.timing, courseId: batch.courseId });
        setError("");
    }

    async function handleDelete(id) {
        if (getData("students").some((s) => s.batchId === id)) {
            Swal.fire({ ...darkTheme, icon: "error", title: "Cannot delete", text: "This batch has students." });
            return;
        }

        const result = await Swal.fire({
            ...darkTheme,
            icon: "warning",
            title: "Delete this batch?",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            confirmButtonColor: "#DC2626",
        });
        if (!result.isConfirmed) return;

        const list = batches.filter((b) => b.id !== id);
        saveData(list);
        resetForm();

        if (page > 1 && page > Math.ceil(list.length / pageSize)) {
            setPage(page - 1);
        }
    }

    return (
        <div>
            <h2 className="mb-4 text-2xl font-semibold">Batches</h2>

            <form onSubmit={handleSubmit} className="mb-2 flex flex-wrap gap-3">
                <input name="code" value={form.code} onChange={handleChange} placeholder="Batch code (144)" className={inputStyle} />
                <input name="timing" value={form.timing} onChange={handleChange} placeholder="Timing (10 AM - 12 PM)" className={inputStyle} />
                <select name="courseId" value={form.courseId} onChange={handleChange} className={inputStyle}>
                    <option value="">Select course</option>
                    {courses.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>
                <button className="rounded-lg bg-[#7C3AED] px-5 py-2">{editId ? "Update" : "Add"}</button>
                {editId && (
                    <button type="button" onClick={resetForm} className={inputStyle}>Cancel</button>
                )}
            </form>
            <p className="mb-3 h-6 text-[#F87171]">{error}</p>

            {batches.length === 0 ? (
                <p className="text-[#9590AD]">No data found</p>
            ) : (
                <>
                    <table className="w-full bg-[#2A2540] text-left">
                        <thead className="bg-[#1C1929]">
                            <tr>
                                <th className="p-3">S.No</th>
                                <th className="p-3">Batch Code</th>
                                <th className="p-3">Timing</th>
                                <th className="p-3">Course</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((batch, index) => (
                                <tr key={batch.id} className="border-t border-[#3D3659]">
                                    <td className="p-3">{(page - 1) * pageSize + index + 1}</td>
                                    <td className="p-3">{batch.code}</td>
                                    <td className="p-3">{batch.timing}</td>
                                    <td className="p-3">{courses.find((c) => c.id === batch.courseId)?.name}</td>
                                    <td className="flex gap-4 p-3">
                                        <button onClick={() => handleEdit(batch)} title="Edit" className="text-[#38BDF8]">
                                            <FaEdit />
                                        </button>
                                        <button onClick={() => handleDelete(batch.id)} title="Delete" className="text-[#F87171]">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="mt-4 flex gap-2">
                        <button disabled={page === 1} onClick={() => setPage(page - 1)} className={pageBtn}>Previous</button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button key={i} onClick={() => setPage(i + 1)} className={`${pageBtn} ${page === i + 1 ? "bg-[#7C3AED]" : ""}`}>
                                {i + 1}
                            </button>
                        ))}
                        <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className={pageBtn}>Next</button>
                    </div>
                </>
            )}
        </div>
    );
}