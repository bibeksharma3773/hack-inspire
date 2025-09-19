const fs = require('fs');
const path = require('path');

// Usage: node scripts/generate-quotes.js [count]
// Default count is 10000
const count = parseInt(process.argv[2], 10) || 10000;
const outPath = path.join(__dirname, '..', 'data', 'quotes.json');

// Small library of phrases to assemble meaningful, original-sounding quotes
const subjects = [
  'Courage', 'Curiosity', 'Patience', 'Compassion', 'Discipline', 'Kindness', 'Hope', 'Creativity', 'Gratitude', 'Simplicity'
];
const verbs = [
  'is the quiet practice of', 'begins with', 'grows from', 'requires', 'is found in', 'flourishes through', 'asks for', 'invites'
];
const complements = [
  'small, consistent steps', 'listening more than speaking', 'staying present in the ordinary', 'embracing imperfection', 'choosing action over worry', 'holding space for others', 'making time for rest'
];
const closers = [
  '— a life well-lived.', '— the art of staying human.', '— the foundation of real change.', '— the quiet path to strength.', '— the first step to becoming fluent in living.'
];

const authors = [
  '— Unknown',
  '— A Friend',
  '— A Thoughtful Stranger',
  '— An Observer',
  '— A Curious Mind',
  null
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeQuote(i) {
  // Compose a few patterns for variety
  const pattern = i % 5;
  let text = '';
  if (pattern === 0) {
    text = `${pick(subjects)} ${pick(verbs)} ${pick(complements)}`;
  } else if (pattern === 1) {
    text = `${pick(complements)} ${pick(closers)}`;
  } else if (pattern === 2) {
    text = `${pick(subjects)} ${pick(verbs)} ${pick(complements)}, and ${pick(complements)}`;
  } else if (pattern === 3) {
    text = `${pick(subjects)} asks us to ${pick(['slow down', 'pay attention', 'show up', 'listen', 'be brave'])} ${pick(['today', 'every day', 'in small ways'])}`;
  } else {
    text = `${pick(['Remember', 'Notice', 'Try'])} to ${pick(['be kind', 'sit quietly', 'make one small change', 'share what you can'])} — ${pick(['it matters', 'it adds up', 'it changes things'])}`;
  }
  // Clean up and ensure punctuation
  if (!/[.!?]$/.test(text)) text = text + '.';
  return { id: i + 1, text, author: Math.random() > 0.4 ? pick(authors) : null };
}

const quotes = [];
for (let i = 0; i < count; i++) {
  quotes.push(makeQuote(i));
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(quotes, null, 2));
console.log(`Wrote ${quotes.length} quotes to ${outPath}`);
