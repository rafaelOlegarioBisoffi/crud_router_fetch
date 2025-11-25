import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getContacts, deleteContact } from '../../services/api';
import './ContactList.css';

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      setError('Erro ao carregar contatos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este contato?')) {
      try {
        await deleteContact(id);
        setContacts(contacts.filter((contact) => contact.id !== id));
        alert('Contato deletado com sucesso!');
      } catch (err) {
        setError('Erro ao deletar contato');
        console.error(err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-contact/${id}`);
  };

  return (
    <div className="contacts-container">
      <div className="contacts-header">
        <h2 className="contacts-title">Lista de Contatos</h2>
        <button
          className="add-contact-btn"
          onClick={() => navigate('/add-contact')}
        >
          Adicionar Contato
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading && <p style={{ color: '#da70d6' }}>Carregando contatos...</p>}

      {!loading && contacts.length > 0 ? (
        <table className="contacts-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
                <td className="action-buttons">
                  <button
                    className="btn btn-edit"
                    onClick={() => handleEdit(contact.id)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(contact.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading && (
          <div className="empty-message">Nenhum contato cadastrado.</div>
        )
      )}
    </div>
  );
}
