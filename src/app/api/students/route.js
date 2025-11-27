// app/api/students/route.js
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  const students = await query('SELECT * FROM students ORDER BY id ASC');
  return NextResponse.json(students);
}

export async function POST(req) {
  const body = await req.json();
  const { name, age, marks, city } = body;

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  const result = await query(
    'INSERT INTO students (name, age, marks, city) VALUES (?, ?, ?, ?)',
    [name, age || null, marks || null, city || null]
  );

  // result.insertId available from mysql2
  return NextResponse.json({ id: result.insertId, ...body }, { status: 201 });
}
