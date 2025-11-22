# Sistema de Cadastro de Usuários (Node.js – Console)

Este projeto é um sistema simples de gerenciamento de usuários executado no terminal, criado com foco em estudo de lógica de programação, manipulação de arrays, validações e boas práticas de autenticação utilizando **hash de senhas com bcrypt**.

O sistema permite registrar, listar, remover, autenticar e exportar/importar usuários em formato JSON.

---

## 🚀 Funcionalidades

### ✔ Registrar usuário
- Nome não pode ser vazio.
- E-mail deve conter `@`.
- Não permite e-mails duplicados (usa `.some()`).
- Senha com mínimo de 4 caracteres.
- Senha armazenada como **hash** (`bcrypt.hashSync`).

### ✔ Login
- Localiza usuário pelo e-mail (`find()`).
- Valida senha com `bcrypt.compareSync`.
- Mensagens claras para cada caso.

### ✔ Listar usuários (somente admin)
- Exibe índice, nome e e-mail.
- Usa `.forEach()`.

### ✔ Remover usuário (somente admin)
- Pesquisa o índice do usuário com `.findIndex()`.
- Remove com `.splice()`.

### ✔ Exportar lista
- Salva o array de usuários em `usuarios.json`.

### ✔ Importar lista
- Lê e carrega os dados de `usuarios.json`.

### ✔ Menu interativo
- Sistema baseado em `prompt-sync`.
- Loop principal controlado por flag `rodando`.

---

## 🛠 Tecnologias utilizadas

- **Node.js**
- **prompt-sync** — Entrada via terminal
- **bcryptjs** — Hash seguro para senhas
- **fs (File System)** — Leitura/gravação de arquivos JSON

---

## 📁 Estrutura básica do projeto

# Sistema_Usuario_Node
/seu-projeto
│── index.js # Código do sistema
└── README.md


---

## ▶ Como executar

1. Instale as dependências:
   ```bash
   npm install prompt-sync bcryptjs
2. Execute o sistema:
   node index.js

O sistema possui uma variável simples:
let isAdmin = true;

📘 Objetivo do Projeto

Este sistema foi desenvolvido com foco em:

Aprender manipulação de arrays em JavaScript (find, some, findIndex, forEach).

Praticar sintaxe moderna (arrow functions, const/let).

Estudar lógica de autenticação com hash seguro.

Criar um mini CRUD funcional no terminal.

Evoluir progressivamente até um sistema mais completo.

🧩 Próximos Passos (planejados)

Criar função editarUsuario().

Adicionar persistência automática (auto-save).

Validar e-mail ignorando caixa alta/baixa.

Criar sistema de logs.

Implementar roles reais (Admin / User).

Migrar para uma API em Express.

Criar interface web futuramente.

📄 Licença

Uso livre para fins educacionais e estudos pessoais.
