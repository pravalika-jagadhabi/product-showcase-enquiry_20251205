// Seed script to create tables and insert sample data using schema.sql and seed.sql
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const DB_FILE = process.env.DATABASE_FILE || path.join(__dirname, 'db.sqlite');

function runSqlFile(db, filePath){
  const sql = fs.readFileSync(filePath, 'utf8');
  return new Promise((resolve,reject)=>{
    db.exec(sql, (err)=> err ? reject(err) : resolve());
  });
}

(async ()=>{
  const db = new sqlite3.Database(DB_FILE);
  try{
    console.log('Running schema.sql and seed.sql...');
    await runSqlFile(db, path.join(__dirname,'..','schema.sql'));
    await runSqlFile(db, path.join(__dirname,'..','seed.sql'));
    console.log('Seed complete. DB file:', DB_FILE);
    db.close();
  }catch(err){
    console.error(err);
    db.close();
  }
})();
