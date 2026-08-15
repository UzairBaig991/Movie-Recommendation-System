// Very small NLP parser for demo purposes: extracts genre and keywords from prompt.
function parse(prompt) {
  const text = prompt.toLowerCase();
  const genres = [];
  const known = ['action','comedy','romance','sci-fi','scifi','horror','drama','fantasy','animation','anime','family','adventure'];
  for (const g of known) if (text.includes(g)) genres.push(g.replace('scifi','sci-fi'));
  const query = text.replace(/[^a-z0-9 ]/g,' ');
  return { genres, query };
}

module.exports = { parse };
