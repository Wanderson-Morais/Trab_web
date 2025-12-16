// __tests__/userValidation.test.js
// Testes unitários para as funções de validação de usuário

const {
  normalizeEmail,
  validateUserData,
  isValidEmailFormat,
  isValidObjectId
} = require('../utils/userValidation');

describe('userValidation - normalizeEmail', () => {
  test('deve converter email para lowercase', () => {
    const result = normalizeEmail('USER@EXAMPLE.COM');
    expect(result).toBe('user@example.com');
  });

  test('deve remover espaços em branco', () => {
    const result = normalizeEmail('  user@example.com  ');
    expect(result).toBe('user@example.com');
  });

  test('deve retornar string vazia para input null', () => {
    const result = normalizeEmail(null);
    expect(result).toBe('');
  });

  test('deve retornar string vazia para input undefined', () => {
    const result = normalizeEmail(undefined);
    expect(result).toBe('');
  });

  test('deve retornar string vazia para input não-string', () => {
    const result = normalizeEmail(123);
    expect(result).toBe('');
  });

  test('deve normalizar email com espaços e uppercase', () => {
    const result = normalizeEmail('  TEST@Email.COM  ');
    expect(result).toBe('test@email.com');
  });
});

describe('userValidation - validateUserData', () => {
  test('deve validar dados corretos com sucesso', () => {
    const userData = {
      email: 'user@example.com',
      senha: 'senha123',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('deve falhar quando email está ausente', () => {
    const userData = {
      email: '',
      senha: 'senha123',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Email é obrigatório');
  });

  test('deve falhar quando senha está ausente', () => {
    const userData = {
      email: 'user@example.com',
      senha: '',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Senha é obrigatória');
  });

  test('deve falhar quando nome está ausente', () => {
    const userData = {
      email: 'user@example.com',
      senha: 'senha123',
      nome: ''
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Nome é obrigatório');
  });

  test('deve falhar quando email tem formato inválido', () => {
    const userData = {
      email: 'emailinvalido',
      senha: 'senha123',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Email com formato inválido');
  });

  test('deve falhar quando senha tem menos de 6 caracteres', () => {
    const userData = {
      email: 'user@example.com',
      senha: '12345',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Senha deve ter pelo menos 6 caracteres');
  });

  test('deve acumular múltiplos erros', () => {
    const userData = {
      email: '',
      senha: '123',
      nome: ''
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(1);
    expect(result.errors).toContain('Email é obrigatório');
    expect(result.errors).toContain('Senha deve ter pelo menos 6 caracteres');
    expect(result.errors).toContain('Nome é obrigatório');
  });

  test('deve validar email com formato correto', () => {
    const userData = {
      email: 'valid.email+tag@example.co.uk',
      senha: 'senha123',
      nome: 'João Silva'
    };

    const result = validateUserData(userData);

    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
});

describe('userValidation - isValidEmailFormat', () => {
  test('deve validar email correto', () => {
    expect(isValidEmailFormat('user@example.com')).toBe(true);
  });

  test('deve validar email com subdomínio', () => {
    expect(isValidEmailFormat('user@mail.example.com')).toBe(true);
  });

  test('deve validar email com caracteres especiais', () => {
    expect(isValidEmailFormat('user.name+tag@example.com')).toBe(true);
  });

  test('deve rejeitar email sem @', () => {
    expect(isValidEmailFormat('userexample.com')).toBe(false);
  });

  test('deve rejeitar email sem domínio', () => {
    expect(isValidEmailFormat('user@')).toBe(false);
  });

  test('deve rejeitar email sem usuário', () => {
    expect(isValidEmailFormat('@example.com')).toBe(false);
  });

  test('deve rejeitar email com espaços', () => {
    expect(isValidEmailFormat('user @example.com')).toBe(false);
  });

  test('deve rejeitar input null', () => {
    expect(isValidEmailFormat(null)).toBe(false);
  });

  test('deve rejeitar input undefined', () => {
    expect(isValidEmailFormat(undefined)).toBe(false);
  });

  test('deve rejeitar input não-string', () => {
    expect(isValidEmailFormat(12345)).toBe(false);
  });
});

describe('userValidation - isValidObjectId', () => {
  test('deve validar ObjectId válido', () => {
    expect(isValidObjectId('507f1f77bcf86cd799439011')).toBe(true);
  });

  test('deve validar ObjectId com letras maiúsculas', () => {
    expect(isValidObjectId('507F1F77BCF86CD799439011')).toBe(true);
  });

  test('deve rejeitar ID com menos de 24 caracteres', () => {
    expect(isValidObjectId('507f1f77bcf86cd7994390')).toBe(false);
  });

  test('deve rejeitar ID com mais de 24 caracteres', () => {
    expect(isValidObjectId('507f1f77bcf86cd7994390111')).toBe(false);
  });

  test('deve rejeitar ID com caracteres não-hexadecimais', () => {
    expect(isValidObjectId('507f1f77bcf86cd79943901g')).toBe(false);
  });

  test('deve rejeitar string vazia', () => {
    expect(isValidObjectId('')).toBe(false);
  });

  test('deve rejeitar input null', () => {
    expect(isValidObjectId(null)).toBe(false);
  });

  test('deve rejeitar input undefined', () => {
    expect(isValidObjectId(undefined)).toBe(false);
  });

  test('deve rejeitar input não-string', () => {
    expect(isValidObjectId(123456)).toBe(false);
  });
});
