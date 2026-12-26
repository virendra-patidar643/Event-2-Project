import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const pageSize = 5;
const emptyForm = { name: "", email: "", phone: "", batchId: "" };
const darkTheme = { background: "#2A2540", color: "#F8FAFC", confirmButtonColor: "#7C3AED" };
const inputStyle = "rounded-lg border border-[#3D3659] bg-[#1C1929] px-4 py-2 outline-none focus:border-[#A78BFA]";
const pageBtn = "rounded border border-[#3D3659] px-3 py-1 disabled:opacity-40";

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export default function Student() {
    const [students, setStudents] = useState(() => getData("students"));
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);

    const batches = getData("batches");
    const totalPages = Math.ceil(students.length / pageSize);
    const visible = students.slice((page - 1) * pageSize, page * pageSize);

    function saveData(list) {
        setStudents(list);
        localStorage.setItem("students", JSON.stringify(list));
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
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            batchId: Number(form.batchId),
        };

        if (!data.name || !data.email || !data.phone || !data.batchId) {
            setError("All fields are required");
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(data.email)) {
            setError("Enter a valid email");
            return;
        }
        if (!/^\d{10}$/.test(data.phone)) {
            setError("Phone number must be 10 digits");
            return;
        }

        if (editId) {
            saveData(students.map((s) => (s.id === editId ? { id: editId, ...data } : s)));
        } else {
            saveData([...students, { id: Date.now(), ...data }]);
        }
        resetForm();
    }

    function handleEdit(student) {
        setEditId(student.id);
        setForm({
            name: student.name,
            email: student.email,
            phone: student.phone,
            batchId: student.batchId,
        });
        setError("");
    }

    async function handleDelete(id) {
        const result = await Swal.fire({
            ...darkTheme,
            icon: "warning",
            title: "Delete this student?",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            confirmButtonColor: "#DC2626",
        });
        if (!result.isConfirmed) return;

        const list = students.filter((s) => s.id !== id);
        saveData(list);
        resetForm();

        if (page > 1 && page > Math.ceil(list.length / pageSize)) {
            setPage(page - 1);
        }
    }

    return (
        <div>
            <h2 className="mb-4 text-2xl font-semibold">Students</h2>

            <form onSubmit={handleSubmit} noValidate className="mb-2 flex flex-wrap gap-3">
                <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className={inputStyle} />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className={inputStyle} />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" maxLength="10" className={inputStyle} />
                <select name="batchId" value={form.batchId} onChange={handleChange} className={inputStyle}>
                    <option value="">Select batch</option>
                    {batches.map((b) => (
                        <option key={b.id} value={b.id}>{b.code}</option>
                    ))}
                </select>
                <button className="rounded-lg bg-[#7C3AED] px-5 py-2">{editId ? "Update" : "Add"}</button>
                {editId && (
                    <button type="button" onClick={resetForm} className={inputStyle}>Cancel</button>
                )}
            </form>
            <p className="mb-3 h-6 text-[#F87171]">{error}</p>

            {students.length === 0 ? (
                <p className="text-[#9590AD]">No data found</p>
            ) : (
                <>
                    <table className="w-full bg-[#2A2540] text-left">
                        <thead className="bg-[#1C1929]">
                            <tr>
                                <th className="p-3">S.No</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Phone</th>
                                <th className="p-3">Batch</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((student, index) => (
                                <tr key={student.id} className="border-t border-[#3D3659]">
                                    <td className="p-3">{(page - 1) * pageSize + index + 1}</td>
                                    <td className="p-3">{student.name}</td>
                                    <td className="p-3">{student.email}</td>
                                    <td className="p-3">{student.phone}</td>
                                    <td className="p-3">{batches.find((b) => b.id === student.batchId)?.code}</td>
                                    <td className="flex gap-4 p-3">
                                        <button onClick={() => handleEdit(student)} title="Edit" className="text-[#38BDF8]">
                                            <FaEdit />
                                        </button>
                                        <button onClick={() => handleDelete(student.id)} title="Delete" className="text-[#F87171]">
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