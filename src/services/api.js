const API_BASE_URL = 'http://localhost:3001';

// ==================== USERS ====================
export const getUsers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('Erro ao buscar usuários');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const getUserByUsername = async (username) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users?username=${username}`);
    if (!response.ok) throw new Error('Usuário não encontrado');
    const users = await response.json();
    return users[0];
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const createUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Erro ao criar usuário');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

// ==================== CONTACTS ====================
export const getContacts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts`);
    if (!response.ok) throw new Error('Erro ao buscar contatos');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const getContactById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`);
    if (!response.ok) throw new Error('Contato não encontrado');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const createContact = async (contactData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    });
    if (!response.ok) throw new Error('Erro ao criar contato');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const updateContact = async (id, contactData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    });
    if (!response.ok) throw new Error('Erro ao atualizar contato');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

export const deleteContact = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao deletar contato');
    return await response.json();
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};
