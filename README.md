# 🚀 Aplicação Node.js com MySQL usando Docker

Este projeto demonstra uma aplicação **Node.js (Hello World)** que se conecta a um banco de dados **MySQL**, ambos executando em containers Docker e orquestrados via **Docker Compose**.

O objetivo é servir como **exemplo didático** para estudos de containers, redes Docker e comunicação entre serviços.

---

## 🧱 Estrutura do Projeto

```bash
docker-app/
├── app/
│   ├── package.json
│   ├── index.js
│   └── Dockerfile
├── docker-compose.yaml
└── README.md
```

---

## 📦 Pré-requisitos

* Docker instalado
* Docker Compose (plugin `docker compose`)

Verifique com:

```bash
docker --version
docker compose version
```

---

## 🌐 Rede Docker

Este projeto utiliza uma rede Docker externa chamada `devops`.

Crie a rede (apenas uma vez):

```bash
docker network create devops
```

---

## ⚙️ Variáveis de Ambiente

As variáveis de ambiente são configuradas no `docker-compose.yaml`.

### MySQL

```env
MYSQL_ROOT_PASSWORD=root
MYSQL_DATABASE=rocketseat-db
MYSQL_USER=admin
MYSQL_PASSWORD=root
```

### Aplicação Node.js

```env
DB_HOST=mysql
DB_USER=admin
DB_PASS=root
DB_NAME=rocketseat-db
```

> ⚠️ O valor `DB_HOST=mysql` refere-se ao **nome do serviço** no Docker Compose, não a `localhost`.

---

## ▶️ Subindo os Containers

Execute os comandos abaixo na raiz do projeto:

```bash
docker compose down -v
docker compose up --build
```

Isso irá:

* Criar o volume do banco
* Subir o MySQL
* Aguardar o MySQL ficar saudável (healthcheck)
* Subir a aplicação somente após o banco estar pronto

---

## 🩺 Healthcheck

O MySQL possui um **healthcheck**, garantindo que a aplicação só suba quando o banco estiver pronto:

```yaml
healthcheck:
  test: ["CMD-SHELL", "mysqladmin ping -h localhost || exit 1"]
  interval: 10s
  timeout: 5s
  retries: 10
  start_period: 40s
```

---

## 🧪 Testando a Aplicação

### 1️⃣ Verificar status dos containers

```bash
docker ps
```

Esperado:

```text
BD    healthy
App   Up
```

---

### 2️⃣ Testar rota principal

```bash
curl http://localhost:3000/
```

Resposta esperada:

```text
Hello World - Conectado ao MySQL!
```

---

### 3️⃣ Testar conexão com o banco

```bash
curl http://localhost:3000/db
```

Resposta esperada (exemplo):

```json
[
  {
    "banco": "rocketseat-db",
    "data": "2026-01-16T21:30:00.000Z"
  }
]
```

---

## 🧠 Conceitos Trabalhados

* Containers Docker
* Docker Compose
* Redes Docker
* Comunicação entre containers
* Healthcheck
* Dependência entre serviços (`depends_on`)

---

## 📚 Observação Final

Este projeto é ideal para:

* Estudos de **DevOps**
* Aulas introdutórias de **Containers**
* Testes de conectividade entre serviços

---

👨‍💻 Desenvolvido por Wilgner Corrêa para fins educacionais 🚀