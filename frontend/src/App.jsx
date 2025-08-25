import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Produtos from "./pages/Produtos";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [tela, setTela] = useState("login");

  if (!token) {
    return (
      <div>
        {tela === "login" ? (
          <>
            <Login setToken={setToken} />
            <p style={{ textAlign: "center", marginTop: "10px" }}>
              Não tem conta?{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setTela("register")}
              >
                Cadastre-se
              </span>
            </p>
          </>
        ) : (
          <>
            <Register />
            <p style={{ textAlign: "center", marginTop: "10px" }}>
              Já tem conta?{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setTela("login")}
              >
                Faça login
              </span>
            </p>
          </>
        )}
      </div>
    );
  }

  return <Produtos setToken={setToken} />;
}
