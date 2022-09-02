const storage = require('../src/lib/storage');

function summarize() {
  const entries = storage.readStorage();
  console.log(`Log has ${entries.length} entries.`);
  const withPoints = entries.filter((entry) => entry.points.length);
  console.log(`Entries with coordinate data: ${withPoints.length}`);
  if (entries.length && withPoints.length === entries.length) {
    console.log('All entries include point data.');
  }
}

summarize();
