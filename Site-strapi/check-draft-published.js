const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

// Check how many rows per document_id (draft vs published)
const rows = db.prepare(`
  SELECT document_id, titre, titre_en, published_at, translations_done 
  FROM actualites 
  WHERE titre = 'Soirée contes'
`).all();
console.log('Rows for "Soirée contes":');
console.log(JSON.stringify(rows, null, 2));

// Count total rows
const count = db.prepare("SELECT COUNT(*) as cnt FROM actualites").get();
console.log('\nTotal rows:', count.cnt);

db.close();
