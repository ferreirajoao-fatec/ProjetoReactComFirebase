# 🔐 Projeto React + Firebase Authentication

Este projeto é uma aplicação web desenvolvida com **React (Vite)** e integrada ao **Firebase**, permitindo autenticação de usuários com login e cadastro utilizando email e senha.

---

## 🚀 Tecnologias Utilizadas

* ⚛️ React (com Vite)
* 🔥 Firebase (Authentication)
* 💅 CSS moderno (Glassmorphism + tema roxo escuro)
* 🧠 JavaScript (ES6+)

---

## 🎯 Funcionalidades

* ✅ Cadastro de usuário com email e senha
* ✅ Login de usuário
* ✅ Logout
* ✅ Persistência de sessão (usuário continua logado)
* ✅ Tratamento de erros (senha inválida, usuário inexistente, etc.)
* ✅ Interface moderna e responsiva

---

## 📁 Estrutura do Projeto

```
src/
│
├── components/
│   ├── AuthForm.jsx
│   ├── UserContent.jsx
│   └── Loading.jsx
│
├── services/
│   └── auth.js
│
├── firebase.js
├── App.jsx
└── App.css
```

---

## 🔧 Como rodar o projeto

### 1️⃣ Clonar o repositório

```
git clone https://github.com/seu-usuario/seu-repositorio.git
```

### 2️⃣ Entrar na pasta

```
cd project-react-vite-firebase
```

### 3️⃣ Instalar dependências

```
npm install
```

### 4️⃣ Rodar o projeto

```
npm run dev
```

---

## 🔥 Configuração do Firebase

### 1. Criar projeto no Firebase

Acesse: https://console.firebase.google.com/

### 2. Ativar autenticação

* Vá em **Authentication**
* Clique em **Get Started**
* Ative o método **Email/Password**

### 3. Adicionar app web

* Clique em `</>`
* Copie as credenciais

### 4. Configurar no projeto

No arquivo `firebase.js`:

```js
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_BUCKET",
  messagingSenderId: "SEU_ID",
  appId: "SEU_APP_ID"
};
```

---

## 💜 Design

O projeto utiliza um tema moderno com:

* Fundo escuro com degradê roxo
* Card com efeito glass (blur)
* Inputs estilizados
* Botões com efeito glow

---

## 🚀 Melhorias futuras

* 🔐 Login com Google
* 🗂️ Integração com Firestore
* 👁️ Mostrar/ocultar senha
* 🎨 Modo claro/escuro
* 📱 Responsividade completa

---

## 👨‍💻 Autor

Desenvolvido por **João Ferreira**
🎓 FATEC Matão – Desenvolvimento de Software Multiplataforma

---

## 📄 Licença

Este projeto é de uso educacional.

