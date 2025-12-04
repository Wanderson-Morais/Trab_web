# Trabalho 4 - Defesas Arquiteturais

**Aluno:** Wanderson Morais
**Disciplina:** DCC 704 – Arquitetura e Tecnologias de Sistemas WEB
**Professor:** Jean Bertrand

## Descrição

Sistema CRUD de usuários com Node.js, Express, EJS e MongoDB. Implementa defesas contra vulnerabilidades críticas de segurança web.

## Defesas Implementadas

### 1. Helmet - HTTP Headers
- Content-Security-Policy (CSP)
- X-Frame-Options
- X-Content-Type-Options

### 2. CSRF - Tokens Anti-Falsificação
- Tokens em todos os formulários POST
- Exceção na rota de login

### 3. Rate Limiting - Força Bruta
- Limite de 5 tentativas por minuto
- Aplicado na rota de login

### 4. SQL Injection - Queries Parametrizadas
- Mongoose com queries seguras
- Sem concatenação de strings

### 5. XSS - Output Escaping
- EJS com escape automático (`<%= %>`)
- Proteção em todas as views

### 6. Credenciais - Variáveis de Ambiente
- Arquivo `.env` para dados sensíveis
- Senhas com hash bcrypt
- `.gitignore` configurado

## Vulnerabilidades Mitigadas

### SQL Injection
- **Onde:** `models/User.js`, `controllers/userController.js`, `controllers/authController.js`
- **Como:** Mongoose usa queries parametrizadas (`User.find()`, `User.findById()`, `User.create()`)

### Cross-Site Scripting (XSS)
- **Onde:** Todas as views EJS
- **Como:** Uso de `<%= %>` ao invés de `<%- %>`
- **Arquivos:** `login.ejs`, `usersList.ejs`, `formUsuario.ejs`, `editUsuario.ejs`, `perfil.ejs`

### Cross-Site Request Forgery (CSRF)
- **Onde:** `server.js` (middleware), todas as views com formulários
- **Como:** Token `_csrf` em campos hidden dos formulários

### Força Bruta
- **Onde:** `server.js` (linhas 66-76)
- **Como:** `express-rate-limit` retorna HTTP 429 após 5 tentativas

### Broken Access Control
- **Onde:** `middleware/auth.js`, `server.js`
- **Como:** Middleware `isAuth` verifica sessão antes de acessar rotas protegidas

### HTTP Hardening
- **Onde:** `server.js` (linha 21)
- **Como:** Middleware `helmet()` configura headers de segurança

### Exposição de Credenciais
- **Onde:** `.env`, `.gitignore`, `server.js`
- **Como:** Variáveis de ambiente (`process.env.MONGODB_URI`, `process.env.SESSION_SECRET`)

## Tecnologias

- Node.js / Express
- MongoDB / Mongoose
- EJS
- bcryptjs
- helmet
- csurf
- express-rate-limit
- express-session
- dotenv

## Instalação

```bash
npm install
```

Configure o arquivo `.env`:

```
MONGODB_URI=mongodb://localhost:27017/projeto_mvc
PORT=3030
SESSION_SECRET=sua_chave_secreta
NODE_ENV=development
```

## Execução

Inicie o MongoDB:
```bash
net start MongoDB
```

Execute o servidor:
```bash
node server.js
```

Acesse: `http://localhost:3030`

## Estrutura

```
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middleware/
│   └── auth.js
├── models/
│   └── User.js
├── views/
│   ├── login.ejs
│   ├── perfil.ejs
│   ├── usersList.ejs
│   ├── formUsuario.ejs
│   └── editUsuario.ejs
├── public/css/
│   └── style.css
└── server.js
```

## Rotas

- `GET /login` - Login
- `POST /login` - Autenticação
- `POST /logout` - Logout
- `GET /users` - Lista usuários
- `GET /users/new` - Formulário cadastro
- `POST /users` - Criar usuário
- `GET /users/:id/edit` - Formulário edição
- `POST /users/:id/update` - Atualizar
- `POST /users/:id/delete` - Deletar
- `GET /perfil` - Perfil usuário
