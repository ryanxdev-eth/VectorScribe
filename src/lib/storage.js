const { readFileSync, writeFileSync, existsSync, mkdirSync } = require('fs');
const { join } = require('path');

const STORAGE_DIR = join(__dirname, '..', '..', 'logs');
const STORAGE_FILE = join(STORAGE_DIR, 'vectors.json');

function ensureStorage() {
  if (!existsSync(STORAGE_DIR)) {
    mkdirSync(STORAGE_DIR, { recursive: true });
  }
  if (!existsSync(STORAGE_FILE)) {
    writeFileSync(STORAGE_FILE, '[]', { encoding: 'utf-8' });
  }
}

function readStorage() {
  ensureStorage();
  return JSON.parse(readFileSync(STORAGE_FILE, { encoding: 'utf-8' }));
}

function writeStorage(data) {
  ensureStorage();
  writeFileSync(STORAGE_FILE, JSON.stringify(data, null, 2), { encoding: 'utf-8' });
}

function appendEntry(entry) {
  const current = readStorage();
  current.push(entry);
  writeStorage(current);
}

module.exports = {
  STORAGE_FILE,
  readStorage,
  writeStorage,
  appendEntry,
};
