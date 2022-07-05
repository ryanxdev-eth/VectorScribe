const listTarget = document.querySelector('#riffList');

async function loadRiffs() {
  try {
    const res = await fetch('../logs/vectors.json');
    if (!res.ok) {
      throw new Error('Could not load riff log');
    }
    const payload = await res.json();
    if (!payload.length) {
      listTarget.textContent = 'No riffs yet. Use the CLI to log one.';
      return;
    }
    payload.slice(-5).reverse().forEach((riff) => {
      const card = document.createElement('article');
      card.className = 'preview-card';
      const heading = document.createElement('h2');
      heading.textContent = riff.name;
      const notes = document.createElement('p');
      notes.textContent = riff.notes || 'No notes recorded.';
      const points = document.createElement('code');
      points.textContent = riff.points.map((point) => point.join(',')).join(' | ');
      const tags = document.createElement('small');
      tags.textContent = riff.tags?.length ? `tags: ${riff.tags.join(', ')}` : 'no tags';
      card.append(heading, notes, points, tags);
      listTarget.append(card);
    });
  } catch (error) {
    console.error(error);
    listTarget.textContent = 'Preview requires a vectors.json log file in the logs directory.';
  }
}

loadRiffs();
