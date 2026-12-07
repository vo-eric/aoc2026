var fs = require('fs');
var input = fs.readFileSync('input.txt', 'utf8');

const part1 = () => {
  const path = 'roygbv'.split('');
  let total = 0;
  let i = 0;

  for (const char of input) {
    const position = path.indexOf(char);
    const distance = i < position ? position - i : position + path.length - i;
    total += distance;
    i = position;
  }

  return total;
};

const scores = {
  r: 6,
  v: 5,
  b: 4,
  g: 3,
  y: 2,
  o: 1,
};

const part2 = () => {
  const path = 'roygbv'.split('');
  let total = 0;
  let i = 0;
  const newInput = input
    .split('')
    .sort((a, b) => scores[b] - scores[a])
    .join('');

  for (const char of newInput) {
    const position = path.indexOf(char);
    const distance = i < position ? position - i : position + path.length - i;
    total += distance;
    i = position;
  }

  return total;
};

console.log(part2());
