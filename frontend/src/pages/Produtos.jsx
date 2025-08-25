import { useEffect, useState } from "react";
import api from "../api";
import ProdutoForm from "../components/ProdutoForm";
import "./Produtos.css";

export default function Produtos({ setToken }) {
  const [produtos, setProdutos] = useState([]);

  const fetchProdutos = async () => {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch (err) {
      alert(err.response?.data?.error || "Erro ao buscar produtos");
    }
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div className="container-produtos">
      <div style={{ textAlign: "right", marginBottom: "15px" }}>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <h2>Produtos</h2>
      <ProdutoForm onProdutoCriado={fetchProdutos} />
      <ul className="produtos-lista">
        {produtos.map(p => (
          <li key={p.id}>
            <div className="produto-info">
              <span className="produto-nome">{p.nome}</span>
              <span className="produto-categoria">{p.categoria}</span>
            </div>
            <span>R$ {p.preco} | Estoque: {p.estoque}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
