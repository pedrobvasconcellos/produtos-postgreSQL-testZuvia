import { useState } from "react";
import api from "../api";
import "./Register.css";

export default function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", { nome, email, senha });
      setMensagem("Cadastro realizado com sucesso! Faça login.");
      setNome(""); setEmail(""); setSenha("");
    } catch (err) {
      setMensagem(err.response?.data?.error || "Erro no cadastro");
    }
  };

  return (
    <div className="container-register">
      <h2>Registro</h2>
      {mensagem && <p style={{ color: mensagem.includes("sucesso") ? "green" : "red", textAlign: "center", marginBottom: "10px" }}>{mensagem}</p>}
      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} />
      <button onClick={handleRegister}>Cadastrar</button>
    </div>
  );
}
