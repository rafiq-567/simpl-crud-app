"use client";
import { useEffect, useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", marks: "", city: "" });

  // Load students
  const loadStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Submit new student
  const createStudent = async (e) => {
    e.preventDefault();
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", age: "", marks: "", city: "" });
    loadStudents();
  };

  // Delete student
  const deleteStudent = async (id) => {
    await fetch(`/api/students/${id}`, { method: "DELETE" });
    loadStudents();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Students CRUD App</h1>

      {/* Form */}
      <form onSubmit={createStudent}>
        <input placeholder="Name" 
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Age" 
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })} />
        <input placeholder="Marks" 
          value={form.marks}
          onChange={(e) => setForm({ ...form, marks: e.target.value })} />
        <input placeholder="City" 
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })} />

        <button type="submit">Add Student</button>
      </form>

      <hr />

      {/* List */}
      <h2>All Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} — {s.age} — {s.marks} — {s.city}
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
