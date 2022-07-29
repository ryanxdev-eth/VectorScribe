const storage = require('../src/lib/storage');
const library = require('../src/data/vector-library');

function parsePointStrings(riff) {
  return riff.points.map((segment) => segment.split(',').map((value) => Number(value.trim())));
}

function seed() {
  library.forEach((template) => {
    storage.appendEntry({
      name: template.name,
      notes: template.inspiration,
      tags: template.tags,
      points: parsePointStrings(template),
      createdAt: new Date().toISOString(),
    });
  });
  console.log('Seeded riff log from the library file.');
}

seed();
