import { pool } from "../db/conn.js";

export const listarProdutos = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM produtos ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar produtos" });
  }
};

export const criarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco, estoque, categoria } = req.body;

    if (!nome || preco == null || estoque == null)
      return res.status(400).json({ error: "Campos obrigatórios faltando" });

    const precoNum = parseFloat(preco);
    const estoqueNum = parseInt(estoque, 10);

    const result = await pool.query(
      "INSERT INTO produtos (nome, descricao, preco, estoque, categoria) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [nome, descricao, precoNum, estoqueNum, categoria]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao adicionar produto" });
  }
};
