import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage({ viewModel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const result = await viewModel.login(username, password);

    if (result.success) {
      navigate("/home");
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Iniciar sesión</h2>

        <input
          style={styles.input}
          placeholder="Correo electrónico"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <div style={styles.error}>{error}</div>}

        <button style={styles.button} onClick={handleLogin}>
          Ingresar
        </button>

        <div style={styles.footer}>
          <span>¿No tienes cuenta?</span>
          <Link to="/register" style={styles.link}>
            Crear cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#fff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
  },
  title: {
    textAlign: "center",
    marginBottom: "24px"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer"
  },
  error: {
    marginBottom: "16px",
    color: "#d32f2f",
    fontSize: "14px",
    textAlign: "center"
  },
  footer: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px"
  },
  link: {
    marginLeft: "6px",
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
