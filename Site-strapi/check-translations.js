const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
const rows = db.prepare("SELECT document_id, titre, titre_en, translations_done FROM actualites WHERE published_at IS NOT NULL LIMIT 5").all();
console.log(JSON.stringify(rows, null, 2));
db.close();
