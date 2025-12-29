import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerStyles as styles } from "../styles/registerStyles";

export default function RegisterPage({ viewModel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleRegister = () => {
    const result = viewModel.register(username, password, email);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Crear cuenta</h2>

        <input
          style={styles.input}
          placeholder="Correo (usuario)"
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

        <input
          style={styles.input}
          placeholder="Email (opcional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {error && <div style={styles.error}>{error}</div>}

        <button style={styles.button} onClick={handleRegister}>
          Registrarse
        </button>

        <div style={styles.footer}>
          <Link to="/" style={styles.link}>
            Volver al login
          </Link>
        </div>
      </div>
    </div>
  );
}
