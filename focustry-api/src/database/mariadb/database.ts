import mysql from 'mysql2';

/** Raw SQL **/

const rawDb = mysql.createConnection({
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT),
  connectionLimit: 10,
});

export default rawDb;
