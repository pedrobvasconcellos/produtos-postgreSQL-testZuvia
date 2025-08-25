import express from "express";
import { listarProdutos, criarProduto } from "../controllers/produtosController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verifyToken, listarProdutos);
router.post("/", verifyToken, criarProduto);

export default router;