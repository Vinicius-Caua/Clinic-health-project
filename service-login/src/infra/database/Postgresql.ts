import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config(); 

export const verifyConnectionToPostgresql = () => {
    const pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: Number(process.env.DB_PORT),
    });
    
    async function testConnection(): Promise<void>{
        try{
            const client = await pool.connect();
            console.log('Conectado ao banco PostgreSQL com sucesso!')
            client.release();
        } catch (err) {
            console.error('Erro ao conectar ao banco de dados:', err);
        }
    }
    
    testConnection();
}
