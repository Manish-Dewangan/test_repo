export function clampNumber(value, min, max) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return min;
  }

  return Math.min(Math.max(value, min), max);
}

export function formatPercentage(part, total) {
  if (typeof part !== 'number' || typeof total !== 'number' || total <= 0) {
    return '0%';
  }

  const ratio = clampNumber((part / total) * 100, 0, 100);
  return `${Math.round(ratio)}%`;
}
