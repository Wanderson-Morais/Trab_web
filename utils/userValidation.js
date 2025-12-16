// utils/userValidation.js
// ------------------------
// Funções de lógica pura para validação e normalização de dados de usuários
// Estas funções são testáveis unitariamente pois não têm efeitos colaterais

/**
 * Normaliza o email removendo espaços e convertendo para lowercase
 * @param {string} email - Email a ser normalizado
 * @returns {string} Email normalizado
 */
const normalizeEmail = (email) => {
  if (!email || typeof email !== 'string') {
    return '';
  }
  return email.toLowerCase().trim();
};

/**
 * Verifica se o email tem um formato básico válido
 * @param {string} email - Email a ser validado
 * @returns {boolean} True se o formato é válido
 */
const isValidEmailFormat = (email) => {
  if (!email || typeof email !== 'string') {
    return false;
  }
  // Regex simples para validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida se os campos obrigatórios do usuário estão presentes
 * @param {Object} userData - Dados do usuário
 * @param {string} userData.email - Email do usuário
 * @param {string} userData.senha - Senha do usuário
 * @param {string} userData.nome - Nome do usuário
 * @returns {Object} Objeto com isValid (boolean) e errors (array de strings)
 */
const validateUserData = ({ email, senha, nome }) => {
  const errors = [];

  if (!email || email.trim() === '') {
    errors.push('Email é obrigatório');
  }

  if (!senha || senha.trim() === '') {
    errors.push('Senha é obrigatória');
  }

  if (!nome || nome.trim() === '') {
    errors.push('Nome é obrigatório');
  }

  // Validação adicional: email deve ter formato válido
  if (email && !isValidEmailFormat(email)) {
    errors.push('Email com formato inválido');
  }

  // Validação adicional: senha deve ter pelo menos 6 caracteres
  if (senha && senha.length < 6) {
    errors.push('Senha deve ter pelo menos 6 caracteres');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Verifica se um ID do MongoDB é válido
 * @param {string} id - ID a ser validado
 * @returns {boolean} True se o ID é válido
 */
const isValidObjectId = (id) => {
  if (!id || typeof id !== 'string') {
    return false;
  }
  // MongoDB ObjectId tem 24 caracteres hexadecimais
  return /^[a-f\d]{24}$/i.test(id);
};

module.exports = {
  normalizeEmail,
  validateUserData,
  isValidEmailFormat,
  isValidObjectId
};
