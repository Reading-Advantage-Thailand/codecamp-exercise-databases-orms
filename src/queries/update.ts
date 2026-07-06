import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { students, classes } from "../schema/index.js";

export async function updateStudentEmail(id: number, newEmail: string) {
  const [updatedStudent] = await db
    .update(students)
    .set({ email: newEmail })
    .where(eq(students.id, id))
    .returning();

  return updatedStudent || null;
}

export async function updateClassName(id: number, newName: string) {
  const [updatedClass] = await db
    .update(classes)
    .set({ name: newName })
    .where(eq(classes.id, id))
    .returning();

  return updatedClass || null;
}