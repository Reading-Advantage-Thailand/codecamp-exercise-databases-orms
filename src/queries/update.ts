import { db } from "../db.js";
import { students, classes } from "../schema/index.js";
import { eq } from "drizzle-orm";

export async function updateStudentEmail(id: number, newEmail: string) {
  const [result] = await db.update(students).set({ email: newEmail }).where(eq(students.id, id)).returning();
  return result;
}

export async function updateClassName(id: number, newName: string) {
  const [result] = await db.update(classes).set({ name: newName }).where(eq(classes.id, id)).returning();
  return result;
}
