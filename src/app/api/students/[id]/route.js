import db from "@/lib/db";

export async function DELETE(req, context) {
  const { id } = await context.params;  // FIXED here

  await db.query("DELETE FROM students WHERE id = ?", [id]);

  return Response.json({ message: "Deleted" });
}
