// Conexion a MySQL.
const mysql = require("mysql2/promise");

// Un "pool" es un grupo de conexiones abiertas y listas para usarse.
const pool = mysql.createPool({
    host: "localhost", 
    user: "root",        
    password: "",        
    database: "escolar",
    port: 3306           
});

// Exportamos el pool para que el modelo lo pueda usar
module.exports = pool;
