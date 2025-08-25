import express from 'express';
import cors from 'cors';
import pg from 'pg';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new pg.Pool({
    connectionString: 'postgresql://postgres.lfbtzoajmktappmeyqet:Juma2621%40%23@aws-1-sa-east-1.pooler.supabase.com:6543/postgres'
});

const app = express();

const PORT = 3002;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'client')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

app.get('/deletar', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'index2.html'));
});

app.post('/cadastro', async (req, res)=> {
        console.log("Dados recebidos:", req.body);
        const { nomeProd, precoCompra, quant, dataCompra } = req.body;
        try {
            const novoProduto = await pool.query(
                'INSERT INTO produto ("nomeProd", "dataCompra", "precoCompra", quant) VALUES ($1, $2, $3, $4);',
                [nomeProd, dataCompra, precoCompra, quant]
            )

            res.status(201).json({ message: 'Produto cadastrado com sucesso!' });

        }   catch (error) {
                console.error('Erro ao cadastrar produto:', error);
                res.status(500).json({ error: 'Erro interno do servidor.' });
        }
});

app.post('/delete', async (req, res)=>{
    const { nomeProd } = req.body;
    try {
        const deleteProduto = await pool.query(
                'DELETE FROM produto WHERE "nomeProd" = $1',
                [nomeProd]
        )

        res.status(201).json({ message: 'Produto excluído com sucesso!' });
        
    }   catch (error) {
                console.error('Erro ao excluir produto:', error);
                res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});