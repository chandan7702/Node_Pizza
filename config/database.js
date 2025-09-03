import mysql from 'mysql2/promise';

// Create a connection pool
const pool = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: 'mysql',
  database: 'mydb'
});

// Async function to test a connection from the pool
async function testConnection() {
  let connection;
  try {
    connection = await pool.getConnection();
    console.log('Successfully connected to the database via pool.');

    const [results] = await connection.query('SELECT 1 + 1 AS solution');
    console.log('The solution is:', results[0].solution);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (connection) connection.release();
  }
}

// Call the test function
testConnection();

export default pool;
