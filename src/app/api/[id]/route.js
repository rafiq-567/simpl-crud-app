// app/api/students/[id]/route.js
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req, { params }) {
  const { id } = params;
  const rows = await query('SELECT * FROM students WHERE id = ?', [id]);
  if (rows.length === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(rows[0]);
}

export async function PUT(req, { params }) {
  const { id } = params;
  const body = await req.json();
  const { name, age, marks, city } = body;

  await query(
    'UPDATE students SET name = ?, age = ?, marks = ?, city = ? WHERE id = ?',
    [name, age || null, marks || null, city || null, id]
  );

  const updated = await query('SELECT * FROM students WHERE id = ?', [id]);
  return NextResponse.json(updated[0]);
}

export async function DELETE(req, { params }) {
  const { id } = params;
  await query('DELETE FROM students WHERE id = ?', [id]);
  return NextResponse.json({ success: true });
}
