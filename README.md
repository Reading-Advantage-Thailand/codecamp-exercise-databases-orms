# Codecamp Exercise: Databases & ORMs (Drizzle)

## Learning Objectives

- Define database tables using Drizzle ORM schema syntax
- Write SELECT queries with filters, joins, and ordering
- Write INSERT queries with returning clauses
- Write UPDATE queries scoped by conditions
- Write DELETE queries with safety checks
- Use Drizzle's query builder to compose complex queries

## Exercise Instructions

### Setup

1. **Fork** this repository and **clone** your fork
2. Run `npm install` to install dependencies
3. Run `npm run db:push` to create the database tables
4. Run `npm run db:seed` to populate sample data

### Step 1: Implement SELECT Queries (`src/queries/select.ts`)

- `getAllStudents()` — return all students ordered by name
- `getStudentById(id)` — return a single student by ID, or `null`
- `getStudentsByClass(classId)` — return all students in a given class
- `getStudentsWithEnrollments()` — return students with their class enrollments (use a join)

### Step 2: Implement INSERT Queries (`src/queries/insert.ts`)

- `createStudent({ name, email })` — insert a student, return the created row
- `createClass({ name, subject, teacherName })` — insert a class, return the created row
- `enrollStudent({ studentId, classId })` — insert an enrollment row

### Step 3: Implement UPDATE Queries (`src/queries/update.ts`)

- `updateStudentEmail(id, newEmail)` — update a student's email, return the updated row
- `updateClassName(id, newName)` — update a class name, return the updated row

### Step 4: Implement DELETE Queries (`src/queries/delete.ts`)

- `deleteStudent(id)` — delete a student by ID, return `true` if deleted
- `unenrollStudent({ studentId, classId })` — remove an enrollment row

### Step 5: Run Tests

- Run `npm test` to verify your implementations
- All tests should pass when your queries are correct

## Acceptance Criteria

- [ ] All 4 query files implemented with working Drizzle queries
- [ ] `getAllStudents()` returns students ordered alphabetically
- [ ] `getStudentsWithEnrollments()` uses a join (not separate queries)
- [ ] INSERT queries return the created row using `.returning()`
- [ ] UPDATE queries scope by ID and return the updated row
- [ ] DELETE queries return a boolean success indicator
- [ ] `npm test` passes with all tests green

## File Structure

```
codecamp-exercise-databases-orms/
├── README.md
├── LICENSE
├── .gitignore
├── package.json
├── tsconfig.json
├── drizzle.config.ts
├── src/
│   ├── db.ts                    # Database connection (provided)
│   ├── schema/
│   │   └── index.ts             # Table definitions (provided)
│   ├── queries/
│   │   ├── select.ts            # TODO: Implement SELECT queries
│   │   ├── insert.ts            # TODO: Implement INSERT queries
│   │   ├── update.ts            # TODO: Implement UPDATE queries
│   │   └── delete.ts            # TODO: Implement DELETE queries
│   ├── seed.ts                  # Seed script (provided)
│   └── __tests__/
│       └── queries.test.ts      # Tests for your queries (provided)
```

## Commands

```bash
npm install          # Install dependencies
npm run db:push      # Create database tables
npm run db:seed      # Populate sample data
npm test             # Run all tests
```

## Tips

- Use `db.select().from(table).where(eq(table.column, value))` for filtered selects
- Use `db.insert(table).values({...}).returning()` to get the inserted row back
- Use `db.update(table).set({...}).where(eq(table.id, id)).returning()` for updates
- Use `innerJoin` or `leftJoin` on select queries to combine tables
- Check the Drizzle ORM docs at https://orm.drizzle.team/docs/select
