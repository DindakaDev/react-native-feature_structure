import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('app.db');

// Initialize database schema
export const initDatabase = () => {
    db.execSync(`
    CREATE TABLE IF NOT EXISTS people (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
};

export interface Person {
    id: string;
    name: string;
    age: number;
    created_at: number;
}

export const database = {
    addPerson: (person: Omit<Person, 'id' | 'created_at'>): Person => {
        const id = Date.now().toString();
        const created_at = Date.now();

        db.runSync(
            'INSERT INTO people (id, name, age, created_at) VALUES (?, ?, ?, ?)',
            [id, person.name, person.age, created_at]
        );

        return { id, ...person, created_at };
    },

    getAllPeople: (): Person[] => {
        const result = db.getAllSync<Person>('SELECT * FROM people ORDER BY created_at DESC');
        return result;
    },

    deletePerson: (id: string): void => {
        db.runSync('DELETE FROM people WHERE id = ?', [id]);
    },

    deleteAll: (): void => {
        db.runSync('DELETE FROM people');
    },
};

// Initialize on import
initDatabase();
