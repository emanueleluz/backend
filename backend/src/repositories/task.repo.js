import { db } from "../config/db.js";

export async function createTask(title) {
  await db.query(
    "INSERT INTO tasks (title) VALUES (?)",
    [title]
  );
}

export async function getTasks() {
  const [rows] = await db.query("SELECT * FROM tasks");
  return rows;
}