function summarizeRiff(riff, index) {
  return `#${index + 1} ${riff.name} with ${riff.points.length} points (${riff.tags.join(', ') || 'no tags'})`;
}

function formatPointSet(points) {
  return points.join(' | ');
}

module.exports = {
  summarizeRiff,
  formatPointSet,
};
