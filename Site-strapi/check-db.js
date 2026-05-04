const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
const cols = db.prepare("PRAGMA table_info('actualites')").all();
console.log(cols.map(c => c.name).join(', '));
db.close();
