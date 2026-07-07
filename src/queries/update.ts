import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { students, classes } from "../schema/index.js";

export async function updateStudentEmail(id: number, newEmail: string) {
  // Update a student's email by ID and return the updated row using .returning()
  const [updatedStudent] = await db
    .update(students)
    .set({ email: newEmail })
    .where(eq(students.id, id))
    .returning();
  
  return updatedStudent || null;
}

export async function updateClassName(id: number, newName: string) {
  // Update a class name by ID and return the updated row using .returning()
  const [updatedClass] = await db
    .update(classes)
    .set({ name: newName })
    .where(eq(classes.id, id))
    .returning();
  
  return updatedClass || null;
}
