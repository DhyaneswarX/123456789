const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'db.sqlite'));

// Initialize tables
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT
);

CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT
);

CREATE TABLE IF NOT EXISTS achievements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  category TEXT,
  date TEXT,
  description TEXT,
  proof TEXT,
  status TEXT,
  student TEXT,
  rollno TEXT,
  dept TEXT,
  year TEXT
);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  category TEXT,
  datetime TEXT,
  venue TEXT,
  description TEXT,
  deadline TEXT
);
`);

// Seed demo data if achievements table is empty
const countAchievements = db.prepare('SELECT COUNT(1) AS c FROM achievements').get().c;
if (countAchievements === 0) {
  const seed = [
    { title: 'Football Tournament', category: 'Sports', date: '2025-09-20', description: '', proof: '', status: 'Approved', student: 'Praveen' },
    { title: 'Hackathon', category: 'Technical', date: '2025-09-18', description: '', proof: '', status: 'Pending', student: 'Praveen' },
    { title: 'Music Fest', category: 'Cultural', date: '2025-09-15', description: '', proof: '', status: 'Approved', student: 'Praveen' },
    { title: 'Blood Donation', category: 'Volunteering', date: '2025-09-10', description: '', proof: '', status: 'Approved', student: 'Praveen' },
    { title: 'Robotics Workshop', category: 'Technical', date: '2025-09-05', description: '', proof: '', status: 'Rejected', student: 'Praveen' }
  ];
  const insert = db.prepare(`INSERT INTO achievements (title, category, date, description, proof, status, student) VALUES (@title, @category, @date, @description, @proof, @status, @student)`);
  const insertMany = db.transaction((rows) => { rows.forEach(r => insert.run(r)); });
  insertMany(seed);
}

module.exports = db;