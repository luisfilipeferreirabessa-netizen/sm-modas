
const express=require('express');
const cors=require('cors');
const sqlite3=require('sqlite3').verbose();

const app=express();
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

const db=new sqlite3.Database('./store.db');

db.serialize(()=>{
 db.run('CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,name TEXT,price REAL)');
});

app.get('/api/products',(req,res)=>{
 db.all('SELECT * FROM products',[],(_,rows)=>res.json(rows||[]));
});

app.listen(3000,()=>console.log('http://localhost:3000'));
