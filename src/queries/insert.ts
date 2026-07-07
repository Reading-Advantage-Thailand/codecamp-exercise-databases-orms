import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function createStudent(data: { name: string; email: string }) {
  // Insert a new student and return the created row using .returning()
  const [newStudent] = await db
    .insert(students)
    .values(data)
    .returning();
  
  return newStudent;
}

export async function createClass(data: {
  name: string;
  subject: string;
  teacherName: string;
}) {
  // Insert a new class and return the created row using .returning()
  const [newClass] = await db
    .insert(classes)
    .values(data)
    .returning();
  
  return newClass;
}

export async function enrollStudent(data: {
  studentId: number;
  classId: number;
}) {
  // Insert an enrollment row and return the created row using .returning()
  const [newEnrollment] = await db
    .insert(enrollments)
    .values(data)
    .returning();
  
  return newEnrollment;
}
