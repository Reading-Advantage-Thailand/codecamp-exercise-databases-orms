import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function getAllStudents() {
  // TODO: Return all students ordered by name (ascending)
  throw new Error("Not implemented");
}

export async function getStudentById(id: number) {
  // TODO: Return a single student by ID, or null if not found
  throw new Error("Not implemented");
}

export async function getStudentsByClass(classId: number) {
  // TODO: Return all students enrolled in the given class
  // Hint: join enrollments with students
  throw new Error("Not implemented");
}

export async function getStudentsWithEnrollments() {
  // TODO: Return all students with their enrolled class names
  // Hint: use a left join on enrollments and classes
  throw new Error("Not implemented");
}
