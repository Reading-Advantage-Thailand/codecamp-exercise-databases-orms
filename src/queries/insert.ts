import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function createStudent(data: { name: string; email: string }) {
  // TODO: Insert a new student and return the created row
  // Hint: use .returning() to get the inserted row back
  throw new Error("Not implemented");
}

export async function createClass(data: {
  name: string;
  subject: string;
  teacherName: string;
}) {
  // TODO: Insert a new class and return the created row
  throw new Error("Not implemented");
}

export async function enrollStudent(data: {
  studentId: number;
  classId: number;
}) {
  // TODO: Insert an enrollment row and return the created row
  throw new Error("Not implemented");
}
