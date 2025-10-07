# TaskFlow - To-Do List

Um aplicativo de lista de tarefas desenvolvido com **Spring Boot** no backend e **Angular** no frontend.  
Permite adicionar, marcar como concluídas, editar e deletar tarefas com uma interface interativa.

---

## 🚀 Funcionalidades

- Adicionar novas tarefas
- Marcar tarefas como concluídas
- Editar tarefas existentes
- Deletar tarefas
- Frontend responsivo e interativo

## 🛠 Tecnologias

- **Backend:** Java, Spring Boot, Maven
- **Frontend:** Angular, HTML, CSS, TypeScript
- **Controle de versão:** Git, GitHub

## Estrutura do Projeto

```
todo-list/
│
├── todo-backend/ # Backend Spring Boot
│   ├── src/main/java/com/example/todo_list/
│   │   ├── Config/
│   │   ├── Controller/
│   │   ├── Model/
│   │   ├── Repository/
│   │   └── Service/
│   ├── src/main/resources/
│   └── pom.xml
│
├── todo-frontend/ # Frontend Angular
│   ├── src/app/
│   │   ├── components/todo/
│   │   ├── models/
│   │   └── services/
│   ├── src/assets/
│   ├── angular.json
│   ├── package.json
│   └── styles.css
│
└── README.md
```

## ⚡ Instalação e Execução

### Pré-requisitos

- Java 17+ e Maven
- Node.js e npm
- Angular CLI (`npm install -g @angular/cli`)

---

### Backend (Spring Boot)

1. Entre na pasta do backend:

```bash
cd todo-backend
```

### Rode a aplicação:

```bash
mvn spring-boot:run
```

**A API estará disponível em http://localhost:8080/api/todos.**  

### Frontend (Angular)
Entre na pasta do frontend:

```bash
cd todo-frontend
```

## Instale e rode o servidor Angular:

```bash
npm install
npx ng serve
```
O frontend estará disponível em http://localhost:4200.


### 📌 Observações
Certifique-se de iniciar o backend antes do frontend.
Este projeto é para fins de estudo e demonstração.
O frontend consome a API REST do backend.
