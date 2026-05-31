import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '../data/academy.db');

let db;

export async function initDb() {
  db = await open({ filename: dbPath, driver: sqlite3.Database });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY,
      name TEXT,
      avatar TEXT,
      xp INTEGER,
      coins INTEGER,
      level INTEGER,
      streak INTEGER,
      badges TEXT,
      completedLessons TEXT
    );
  `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY,
      unlockedWorlds TEXT,
      completedChallenges TEXT,
      totalXP INTEGER,
      timeMinutes INTEGER
    );
  `);
  const profile = await db.get('SELECT * FROM profile WHERE id = 1');
  if (!profile) {
    await db.run(`INSERT INTO profile (id, name, avatar, xp, coins, level, streak, badges, completedLessons)
      VALUES (1, 'StarCoder', '🌟', 120, 45, 2, 4, 'Explorer,First Print', '[]')
    `);
  }
  const progress = await db.get('SELECT * FROM progress WHERE id = 1');
  if (!progress) {
    await db.run(`INSERT INTO progress (id, unlockedWorlds, completedChallenges, totalXP, timeMinutes)
      VALUES (1, '[1]', '[]', 120, 18)
    `);
  }
}

export async function getProfile() {
  const row = await db.get('SELECT * FROM profile WHERE id = 1');
  return {
    name: row.name,
    avatar: row.avatar,
    xp: row.xp,
    coins: row.coins,
    level: row.level,
    streak: row.streak,
    badges: row.badges.split(',').filter(Boolean),
    completedLessons: JSON.parse(row.completedLessons || '[]')
  };
}

export async function saveProgress(payload) {
  const progress = payload.progress || payload;
  await db.run(`UPDATE progress SET unlockedWorlds = ?, completedChallenges = ?, totalXP = ?, timeMinutes = ? WHERE id = 1`,
    JSON.stringify(progress.unlockedWorlds || []),
    JSON.stringify(progress.completedChallenges || []),
    progress.totalXP || 0,
    progress.timeMinutes || 0
  );
  if (payload.profile) {
    const { name, avatar, xp, coins, level, streak, badges } = payload.profile;
    await db.run(`UPDATE profile SET name = ?, avatar = ?, xp = ?, coins = ?, level = ?, streak = ?, badges = ?, completedLessons = ? WHERE id = 1`,
      name,
      avatar,
      xp,
      coins,
      level,
      streak,
      Array.isArray(badges) ? badges.join(',') : badges,
      JSON.stringify(payload.profile.completedLessons || [])
    );
  }
  return true;
}

export async function getLessons() {
  return { message: 'Lessons are stored in the client curriculum.' };
}

export async function getAnalytics() {
  const progress = await db.get('SELECT * FROM progress WHERE id = 1');
  return {
    unlockedWorlds: JSON.parse(progress.unlockedWorlds || '[]'),
    completedChallenges: JSON.parse(progress.completedChallenges || '[]'),
    totalXP: progress.totalXP,
    timeMinutes: progress.timeMinutes
  };
}
