#!/usr/bin/env node

const storage = require('./lib/storage');
const formatter = require('./lib/formatter');

function printHelp() {
  console.log(`
VectorScribe Companion CLI Helper
Usage:
  vectorscribe log [--name "Sketch title"] [--points "x1,y1 x2,y2"] [--notes "captured idea"] [--tags "bot,experiment"]
  vectorscribe list
  vectorscribe preview
`);
}

function parseArgs() {
  const argv = process.argv.slice(2);
  const parsed = { command: argv[0], meta: {} };
  let currentKey;
  for (let i = 1; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--')) {
      currentKey = token.slice(2);
      parsed.meta[currentKey] = '';
    } else if (currentKey) {
      parsed.meta[currentKey] = parsed.meta[currentKey]
        ? `${parsed.meta[currentKey]} ${token}`
        : token;
    }
  }
  return parsed;
}

function normalizeMeta(meta) {
  const points = (meta.points || '').trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((segment) => segment.split(',').map((num) => Number(num)));
  return {
    name: meta.name || 'untitled riff',
    notes: (meta.notes || '').trim(),
    tags: (meta.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean),
    points,
    createdAt: new Date().toISOString(),
  };
}

function logRiff(meta) {
  const payload = normalizeMeta(meta);
  storage.appendEntry(payload);
  console.log(`Stored ${payload.name} with ${payload.points.length} entries.`);
}

function listRiffs() {
  const all = storage.readStorage();
  if (!all.length) {
    console.log('No riffs in the log yet. Run `vectorscribe log` first.');
    return;
  }
  all.forEach((riff, index) => {
    console.log(formatter.summarizeRiff(riff, index));
  });
}

function preview() {
  const all = storage.readStorage();
  const recent = all.slice(-3).map((riff) => ({ ...riff, pointBreakdown: riff.points.map((pt) => pt.join(',')) }));
  console.log(JSON.stringify(recent, null, 2));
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
  } else if (command === 'preview') {
    preview();
  } else {
    printHelp();
  }
}

main();
