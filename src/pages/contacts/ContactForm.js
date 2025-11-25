import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getContactById, createContact, updateContact } from '../../services/api';
import './ContactForm.css';

export default function ContactForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchContact = async () => {
      try {
        setLoading(true);
        const contact = await getContactById(id);
        setFormData(contact);
      } catch (err) {
        setError('Erro ao carregar contato');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchContact();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (id) {
        // Editar contato
        await updateContact(id, formData);
        alert('Contato atualizado com sucesso!');
      } else {
        // Criar novo contato
        await createContact(formData);
        alert('Contato criado com sucesso!');
      }
      navigate('/lista');
    } catch (err) {
      setError('Erro ao salvar contato');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2 className="contact-form-title">
          {id ? 'Editar Contato' : 'Novo Contato'}
        </h2>

        {error && <div className="error-message">{error}</div>}

        <div className="contact-form-group">
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form-group">
          <label htmlFor="phone">Telefone:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form-buttons">
          <button
            type="button"
            className="contact-form-cancel"
            onClick={() => navigate('/lista')}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="contact-form-submit"
            disabled={loading}
          >
            {loading ? 'Salvando...' : id ? 'Salvar' : 'Cadastrar'}
          </button>
        </div>
      </form>
    </div>
  );
}
