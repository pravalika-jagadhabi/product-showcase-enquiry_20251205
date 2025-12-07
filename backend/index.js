// Simple Express server with SQLite
const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const PORT = process.env.PORT || 3001;
const DB_FILE = process.env.DATABASE_FILE || path.join(__dirname, 'db.sqlite');
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'changeme';

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/images', express.static(path.join(__dirname, 'public','images')));

// helper to open db
async function getDb(){
  const db = await open({ filename: DB_FILE, driver: sqlite3.Database });
  return db;
}

// GET /api/products?search=&category=&page=&limit=
app.get('/api/products', async (req,res)=>{
  try{
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 6);
    const offset = (page-1)*limit;
    const search = (req.query.search || '').trim();
    const category = (req.query.category || '').trim();

    const db = await getDb();
    let where = [];
    let params = {};
    if(search){
      where.push('LOWER(name) LIKE LOWER($search)');
      params['$search'] = '%' + search + '%';
    }
    if(category){
      where.push('category = $category');
      params['$category'] = category;
    }
    const whereSQL = where.length ? ('WHERE ' + where.join(' AND ')) : '';
    const totalRow = await db.get('SELECT COUNT(*) as count FROM products ' + whereSQL, params);
    const total = totalRow.count || 0;
    const rows = await db.all('SELECT id, name, category, short_desc, price, image_url FROM products ' + whereSQL + ' ORDER BY id LIMIT $limit OFFSET $offset', {...params, $limit: limit, $offset: offset});
    rows.forEach(r=>{
      if(r.image_url && r.image_url.startsWith('/images')) r.image_url = r.image_url;
      else if(r.image_url) r.image_url = r.image_url;
    });
    res.json({ products: rows, total, page, limit });
    await db.close();
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/:id
app.get('/api/products/:id', async (req,res)=>{
  try{
    const db = await getDb();
    const id = req.params.id;
    const row = await db.get('SELECT * FROM products WHERE id = ?', [id]);
    if(!row) return res.status(404).json({ error: 'Product not found' });
    res.json(row);
    await db.close();
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/enquiries
app.post('/api/enquiries', async (req,res)=>{
  try{
    const { product_id, name, email, phone, message } = req.body;
    if(!product_id) return res.status(400).json({ error: 'product_id is required' });
    if(!name) return res.status(400).json({ error: 'name is required' });
    if(!email) return res.status(400).json({ error: 'email is required' });
    if(!message) return res.status(400).json({ error: 'message is required' });
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)) return res.status(400).json({ error: 'email is invalid' });

    const db = await getDb();
    const stmt = await db.run('INSERT INTO enquiries (product_id,name,email,phone,message) VALUES (?,?,?,?,?)', [product_id, name, email, phone||'', message]);
    const saved = await db.get('SELECT * FROM enquiries WHERE id = ?', [stmt.lastID]);
    await db.close();
    res.status(201).json(saved);
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/enquiries (admin)
app.get('/api/enquiries', async (req,res)=>{
  try{
    const auth = req.headers['authorization'] || '';
    const token = auth.replace('Bearer ','').trim();
    if(token !== ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });
    const db = await getDb();
    const rows = await db.all('SELECT e.*, p.name as product_name FROM enquiries e LEFT JOIN products p ON p.id = e.product_id ORDER BY e.created_at DESC');
    await db.close();
    res.json({ enquiries: rows });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, ()=>console.log('Server listening on', PORT));
