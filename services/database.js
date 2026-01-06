import * as SQLite from "expo-sqlite";

// Open database
export const db = SQLite.openDatabaseSync("todos.db");

// Initialize database
export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY,
      title TEXT
    );
  `);
};

// Add todo (offline)
export const addTodoOffline = (title) => {
  db.runSync(
    "INSERT INTO todos (id, title) VALUES (?, ?)",
    [Date.now(), title]
  );
};

// Update todo (offline)
export const updateTodoOffline = (id, title) => {
  db.runSync(
    "UPDATE todos SET title = ? WHERE id = ?",
    [title, id]
  );
};

// Delete todo (offline)
export const deleteTodoOffline = (id) => {
  db.runSync(
    "DELETE FROM todos WHERE id = ?",
    [id]
  );
};

// Load all todos
export const loadTodos = () => {
  return db.getAllSync("SELECT * FROM todos");
};
