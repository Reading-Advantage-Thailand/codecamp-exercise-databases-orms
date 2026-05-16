import { db } from "../db.js";
import { students, classes } from "../schema/index.js";

export async function updateStudentEmail(id: number, newEmail: string) {
  // TODO: Update a student's email by ID and return the updated row
  // Hint: use .set({...}).where(eq(students.id, id)).returning()
  throw new Error("Not implemented");
}

export async function updateClassName(id: number, newName: string) {
  // TODO: Update a class name by ID and return the updated row
  throw new Error("Not implemented");
}
