const express = require('express');
const app = express();
const port = 8080;

app.use(express.static('public'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));

const { DatabaseSync} = require('node:sqlite');
const db = new DatabaseSync('database.db', {readonly:
false});

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      year TEXT NOT NULL,
      major TEXT NOT NULL,
      color TEXT NOT NULL
        );
    `);

app.get('/', (req, res) => {
  let users = db.prepare('SELECT * FROM users').all();
    res.render('index', { 'users': users });
  
});

app.listen(port, () => {
  console.log(`Now listening on port 8080...`);
});

app.post('/', (req, res) => {
    //res.send('Confirmed!');
    let name = req.body['name'];
    let year = req.body['year'];
    let major = req.body['major'];
    let color = req.body['color'];

    db.prepare('INSERT INTO users (name, year, major, color) VALUES (?,?,?,?)').run(name, year, major, color);

    let users = db.prepare('SELECT * FROM users').all();
    res.render('index', { 'users': users });

   // console.log(users); 

    //console.log(name,year,major,color);
});
