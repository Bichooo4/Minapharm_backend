import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
   host: process.env.PG_HOST,
   port: process.env.PG_PORT || 5432,
   user: process.env.PG_USER,
   password: process.env.PG_PASSWORD,
   database: process.env.PG_DATABASE,
   ssl: process.env.PG_SSL === 'true' ? { rejectUnauthorized: false } : false
});

const connectDB = async () => {
   try {
      const client = await pool.connect();
      console.log('PostgreSQL connected successfully');
      client.release();
   } catch (error) {
      console.error(`PostgreSQL connection error: ${error.message}`);
      throw error;
   }
};

export { pool };
export default connectDB;