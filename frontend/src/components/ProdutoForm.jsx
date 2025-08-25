import { useState } from "react";
import api from "../api";
import "./ProdutoForm.css";

export default function ProdutoForm({ onProdutoCriado }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [estoque, setEstoque] = useState("");
  const [categoria, setCategoria] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async () => {
    try {
      await api.post("/produtos", { nome, descricao, preco, estoque, categoria });
      setMensagem("Produto criado com sucesso!");
      setNome(""); setDescricao(""); setPreco(""); setEstoque(""); setCategoria("");
      onProdutoCriado();
    } catch (err) {
      setMensagem(err.response?.data?.error || "Erro ao criar produto");
    }
  };

  return (
    <div className="form-produto">
      <h3>Criar Produto</h3>
      {mensagem && <p style={{ color: mensagem.includes("sucesso") ? "green" : "red", marginBottom: "10px" }}>{mensagem}</p>}
      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <input placeholder="Preço" value={preco} onChange={e => setPreco(e.target.value)} />
      <input placeholder="Estoque" value={estoque} onChange={e => setEstoque(e.target.value)} />
      <input placeholder="Categoria" value={categoria} onChange={e => setCategoria(e.target.value)} />
      <button onClick={handleSubmit}>Criar</button>
    </div>
  );
}
