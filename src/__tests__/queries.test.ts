import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "../schema/index.js";
import { students, classes, enrollments } from "../schema/index.js";
import { sql } from "drizzle-orm";

let sqlite: InstanceType<typeof Database>;
let db: ReturnType<typeof drizzle>;

beforeAll(() => {
  sqlite = new Database(":memory:");
  db = drizzle(sqlite, { schema });

  sqlite.exec(`
    CREATE TABLE students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    );
    CREATE TABLE classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      subject TEXT NOT NULL,
      teacher_name TEXT NOT NULL
    );
    CREATE TABLE enrollments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL REFERENCES students(id),
      class_id INTEGER NOT NULL REFERENCES classes(id)
    );
  `);
});

afterAll(() => {
  sqlite.close();
});

beforeEach(() => {
  sqlite.exec("DELETE FROM enrollments");
  sqlite.exec("DELETE FROM classes");
  sqlite.exec("DELETE FROM students");
  sqlite.exec("DELETE FROM sqlite_sequence");

  db.insert(students)
    .values([
      { name: "Alice Chen", email: "alice@example.com" },
      { name: "Bob Smith", email: "bob@example.com" },
      { name: "Charlie Kim", email: "charlie@example.com" },
    ])
    .run();

  db.insert(classes)
    .values([
      { name: "Web Dev 101", subject: "Programming", teacherName: "Prof. Johnson" },
      { name: "DB Design", subject: "CS", teacherName: "Prof. Lee" },
    ])
    .run();

  db.insert(enrollments)
    .values([
      { studentId: 1, classId: 1 },
      { studentId: 1, classId: 2 },
      { studentId: 2, classId: 1 },
      { studentId: 3, classId: 2 },
    ])
    .run();
});

describe("SELECT queries", () => {
  it("getAllStudents returns students ordered by name", async () => {
    const { getAllStudents } = await import("../queries/select.js");
    const result = await getAllStudents();
    expect(result).toHaveLength(3);
    expect(result[0].name).toBe("Alice Chen");
    expect(result[1].name).toBe("Bob Smith");
    expect(result[2].name).toBe("Charlie Kim");
  });

  it("getStudentById returns the correct student", async () => {
    const { getStudentById } = await import("../queries/select.js");
    const result = await getStudentById(1);
    expect(result).not.toBeNull();
    expect(result!.name).toBe("Alice Chen");
  });

  it("getStudentById returns null for non-existent ID", async () => {
    const { getStudentById } = await import("../queries/select.js");
    const result = await getStudentById(999);
    expect(result).toBeNull();
  });

  it("getStudentsByClass returns students enrolled in a class", async () => {
    const { getStudentsByClass } = await import("../queries/select.js");
    const result = await getStudentsByClass(1);
    expect(result).toHaveLength(2);
    const names = result.map((s: any) => s.name);
    expect(names).toContain("Alice Chen");
    expect(names).toContain("Bob Smith");
  });

  it("getStudentsWithEnrollments returns joined data", async () => {
    const { getStudentsWithEnrollments } = await import("../queries/select.js");
    const result = await getStudentsWithEnrollments();
    expect(result.length).toBeGreaterThanOrEqual(3);
  });
});

describe("INSERT queries", () => {
  it("createStudent inserts and returns the new student", async () => {
    const { createStudent } = await import("../queries/insert.js");
    const result = await createStudent({ name: "Diana Patel", email: "diana@example.com" });
    expect(result).toBeDefined();
    expect(result.name).toBe("Diana Patel");
    expect(result.email).toBe("diana@example.com");
    expect(result.id).toBeDefined();
  });

  it("createClass inserts and returns the new class", async () => {
    const { createClass } = await import("../queries/insert.js");
    const result = await createClass({ name: "UI/UX", subject: "Design", teacherName: "Prof. Garcia" });
    expect(result).toBeDefined();
    expect(result.name).toBe("UI/UX");
  });

  it("enrollStudent inserts an enrollment row", async () => {
    const { enrollStudent } = await import("../queries/insert.js");
    const result = await enrollStudent({ studentId: 3, classId: 1 });
    expect(result).toBeDefined();
    expect(result.studentId).toBe(3);
    expect(result.classId).toBe(1);
  });
});

describe("UPDATE queries", () => {
  it("updateStudentEmail updates and returns the student", async () => {
    const { updateStudentEmail } = await import("../queries/update.js");
    const result = await updateStudentEmail(1, "newalice@example.com");
    expect(result).toBeDefined();
    expect(result.email).toBe("newalice@example.com");
    expect(result.id).toBe(1);
  });

  it("updateClassName updates and returns the class", async () => {
    const { updateClassName } = await import("../queries/update.js");
    const result = await updateClassName(1, "Advanced Web Dev");
    expect(result).toBeDefined();
    expect(result.name).toBe("Advanced Web Dev");
  });
});

describe("DELETE queries", () => {
  it("deleteStudent removes and returns true", async () => {
    const { deleteStudent } = await import("../queries/delete.js");
    sqlite.exec("DELETE FROM enrollments WHERE student_id = 3");
    const result = await deleteStudent(3);
    expect(result).toBe(true);
  });

  it("deleteStudent returns false for non-existent ID", async () => {
    const { deleteStudent } = await import("../queries/delete.js");
    const result = await deleteStudent(999);
    expect(result).toBe(false);
  });

  it("unenrollStudent removes an enrollment", async () => {
    const { unenrollStudent } = await import("../queries/delete.js");
    const result = await unenrollStudent({ studentId: 1, classId: 1 });
    expect(result).toBe(true);
  });
});
