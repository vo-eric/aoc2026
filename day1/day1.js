var fs = require('fs');
var input = fs.readFileSync('input.txt', 'utf8');
var parsedInput = input.split(/\r?\n/);

const part1 = () => {
  const counts = new Map();
  for (const line of parsedInput) {
    const number = Number(line);
    counts.set(number, (counts.get(number) || 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return sorted.slice(0, 3).reduce((prev, curr) => (prev *= curr[0]), 1);
};

const part2 = () => {
  const counts = new Map();
  for (const line of parsedInput) {
    const number = Number(line);
    counts.set(number, (counts.get(number) || 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => a[1] - b[1]);
  return sorted.slice(0, 3).reduce((prev, curr) => (prev *= curr[0]), 1);
};

console.log(part2());
