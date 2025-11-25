import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers, createUser } from '../../services/api';
import './register.css';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Verificar se usuário já existe
      const users = await getUsers();
      if (users.find((u) => u.username === username)) {
        setError('Username já existe. Escolha outro.');
        setLoading(false);
        return;
      }

      // Criar novo usuário
      const newUser = {
        username,
        password,
        email,
      };

      await createUser(newUser);

      alert('Usuário registrado com sucesso!');
      navigate('/login');
    } catch (err) {
      setError('Erro ao registrar usuário');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2 className="register-title">Registro de Usuário</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrar'}
        </button>

        <div className="form-group">
          <button
            className="link"
            type="button"
            onClick={() => navigate('/login')}
            disabled={loading}
          >
            Já tem uma conta? Faça login
          </button>
        </div>
      </form>
    </div>
  );
}
