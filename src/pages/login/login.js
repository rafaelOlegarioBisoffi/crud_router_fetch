import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../../services/api';
import './login.css';

export default function Login({ setIsAuthenticated, setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const users = await getUsers();
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (!user) {
        setError('Credenciais inválidas');
        setLoading(false);
        return;
      }

      localStorage.setItem('currentUser', user.username);
      setCurrentUser(user.username);
      setIsAuthenticated(true);
      navigate('/');
    } catch (err) {
      setError('Erro ao conectar com o servidor');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterRedirect = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2 className="login-title">Login</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Login'}
        </button>

        <div className="forgot-password">
          <button
            className="link"
            type="button"
            onClick={handleRegisterRedirect}
            disabled={loading}
          >
            Não tem uma conta? Registre-se
          </button>
        </div>
      </form>

      <div className="demo-credentials">
        <h3>Credenciais de Teste:</h3>
        <p><strong>Username:</strong> aluno</p>
        <p><strong>Senha:</strong> 123456</p>
      </div>
    </div>
  );
}
