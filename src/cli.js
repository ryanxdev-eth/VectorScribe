#!/usr/bin/env node

const { readFileSync, writeFileSync, existsSync, mkdirSync } = require('fs');
const { join } = require('path');

const STORAGE_DIR = join(__dirname, '..', 'logs');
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

function printHelp() {
  console.log(`
VectorScribe Companion CLI
Usage:
  vectorscribe log --name "Sketch" --points "0,0 10,0" [--tags "loop,bot"]
  vectorscribe list
  vectorscribe preview
Options:
  --name     A short label for the riff.
  --points   A space separated list of x,y coordinates.
  --tags     Optional comma separated tags.
  --preview  Dumps the latest data for static preview work.
`);
}

function parseArgs() {
  const args = process.argv.slice(2);
  const parsed = { command: args[0], meta: {} };
  let currentKey = null;
  for (let i = 1; i < args.length; i += 1) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      currentKey = arg.slice(2);
      parsed.meta[currentKey] = '';
    } else if (currentKey) {
      parsed.meta[currentKey] = parsed.meta[currentKey]
        ? `${parsed.meta[currentKey]} ${arg}`
        : arg;
    }
  }
  return parsed;
}

function logRiff(meta) {
  const storage = readStorage();
  const timestamp = new Date().toISOString();
  const cleaned = {
    name: meta.name || 'untitled',
    points: (meta.points || '').trim().split(/\s+/).filter(Boolean),
    tags: (meta.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean),
    createdAt: timestamp,
  };
  storage.push(cleaned);
  writeStorage(storage);
  console.log(`Logged riff ${cleaned.name} with ${cleaned.points.length} point groups.`);
}

function listRiffs() {
  const storage = readStorage();
  if (!storage.length) {
    console.log('No riffs logged yet.');
    return;
  }
  storage.forEach((riff, index) => {
    console.log(`#${index + 1} ${riff.name} (${riff.points.length} points) - ${riff.createdAt}`);
  });
}

function previewPayload() {
  const storage = readStorage();
  console.log(JSON.stringify(storage.slice(-3), null, 2));
}

function main() {
  if (process.argv.length < 3) {
    printHelp();
    return;
  }
  const { command, meta } = parseArgs();
  if (command === 'log') {
    logRiff(meta);
  } else if (command === 'list') {
    listRiffs();
  } else if (command === 'preview' || meta.preview) {
    previewPayload();
  } else {
    printHelp();
  }
}

main();
