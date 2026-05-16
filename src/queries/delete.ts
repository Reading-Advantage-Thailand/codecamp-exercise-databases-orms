import { db } from "../db.js";
import { students, enrollments } from "../schema/index.js";

export async function deleteStudent(id: number): Promise<boolean> {
  // TODO: Delete a student by ID, return true if a row was deleted
  // Hint: use .returning() and check the array length
  throw new Error("Not implemented");
}

export async function unenrollStudent(data: {
  studentId: number;
  classId: number;
}): Promise<boolean> {
  // TODO: Remove an enrollment row, return true if a row was deleted
  throw new Error("Not implemented");
}
