import { eq, and } from "drizzle-orm";
import { db } from "../db.js";
import { students, enrollments } from "../schema/index.js";

export async function deleteStudent(id: number): Promise<boolean> {
  // Delete a student by ID, return true if a row was deleted
  // Use .returning() and check the array length
  const result = await db
    .delete(students)
    .where(eq(students.id, id))
    .returning();
  
  return result.length > 0;
}

export async function unenrollStudent(data: {
  studentId: number;
  classId: number;
}): Promise<boolean> {
  // Remove an enrollment row, return true if a row was deleted
  const result = await db
    .delete(enrollments)
    .where(
      and(
        eq(enrollments.studentId, data.studentId),
        eq(enrollments.classId, data.classId)
      )
    )
    .returning();
  
  return result.length > 0;
}
