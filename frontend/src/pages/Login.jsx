import { useState } from "react";
import api from "../api";
import "./Login.css";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, senha });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setMensagem("Login realizado com sucesso!");
    } catch (err) {
      setMensagem(err.response?.data?.error || "Erro no login");
    }
  };

  return (
    <div className="container-login">
      <h2>Login</h2>
      {mensagem && <p style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{mensagem}</p>}
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} />
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}
