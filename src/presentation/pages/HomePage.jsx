import { useEffect, useState } from "react";
import { homeStyles as styles } from "../styles/homeStyles";

export default function HomePage({ viewModel }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(viewModel.getUsers());
  }, [viewModel]);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Arquetipo Funcional React Web</h1>

        {users.length === 0 ? (
          <div style={styles.empty}>
            No hay usuarios registrados
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Usuario</th>
                <th style={styles.th}>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, index) => (
                <tr key={index}>
                  <td style={styles.td}>{u.username}</td>
                  <td style={styles.td}>{u.email || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
