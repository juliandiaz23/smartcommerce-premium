const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database(
    "./database.db",
    (error) => {

        if(error){
            console.log(error.message);
        } else {
            console.log("SQLite conectado");
        }

    }
);

db.serialize(() => {

    db.run(`
    
        CREATE TABLE IF NOT EXISTS productos(
        
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            precio REAL,
            stock INTEGER,
            imagen TEXT
        
        )
    
    `);

});

module.exports = db;