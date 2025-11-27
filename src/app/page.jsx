// app/page.jsx
'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', marks: '', city: '' });
  const [editingId, setEditingId] = useState(null);

  async function fetchStudents() {
    const res = await fetch('/api/students');
    const data = await res.json();
    setStudents(data);
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      await fetch(`/api/students/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: form.age ? Number(form.age) : null, marks: form.marks ? Number(form.marks) : null })
      });
      setEditingId(null);
    } else {
      await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: form.age ? Number(form.age) : null, marks: form.marks ? Number(form.marks) : null })
      });
    }
    setForm({ name: '', age: '', marks: '', city: '' });
    fetchStudents();
  }

  async function handleEdit(s) {
    setEditingId(s.id);
    setForm({ name: s.name, age: s.age ?? '', marks: s.marks ?? '', city: s.city ?? '' });
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/students/${id}`, { method: 'DELETE' });
    fetchStudents();
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Students CRUD</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
        <input placeholder="Marks" value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} />
        <input placeholder="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', age: '', marks: '', city: '' }); }}>Cancel</button>}
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Marks</th><th>City</th><th>Actions</th></tr></thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.marks}</td>
              <td>{s.city}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
