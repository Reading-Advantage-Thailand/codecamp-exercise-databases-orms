import { db } from "../db.js";
import { students, enrollments } from "../schema/index.js";
import { eq, and } from "drizzle-orm";

export async function deleteStudent(id: number): Promise<boolean> {
  const result = await db.delete(students).where(eq(students.id, id)).returning();
  return result.length > 0;
}

export async function unenrollStudent(data: { studentId: number; classId: number }): Promise<boolean> {
  const result = await db
    .delete(enrollments)
    .where(and(eq(enrollments.studentId, data.studentId), eq(enrollments.classId, data.classId)))
    .returning();
  return result.length > 0;
}
