## O que é Programação?

Programação é o processo de criar instruções para que um computador execute determinadas tarefas.

Essas instruções são escritas em uma linguagem que o computador consegue interpretar.

## O que é uma Linguagem de Programação?

Uma linguagem de programação é uma forma padronizada de comunicação entre humanos e computadores.

Algumas linguagens conhecidas:

- JavaScript
- Python
- Java
- C#
- PHP
- Go

Cada linguagem possui sua própria sintaxe e características.

---

## O que é JavaScript?

JavaScript é uma linguagem de programação utilizada para criar aplicações web.

Ela pode ser executada:

### No navegador

Exemplo:

```
Frontend
```

### No servidor

Exemplo:

```
Backend (Node.js)
```

Por isso o JavaScript é muito utilizado para desenvolvimento Full Stack.

---

# O que é uma Aplicação Web?

Uma aplicação web é um sistema acessado através do navegador.

Exemplos:

- Instagram
- YouTube
- Netflix
- Gmail
- Sistemas empresariais

Quando usamos uma aplicação web existem várias camadas trabalhando juntas.

---

# As 3 Camadas do Curso

```
Usuário   ↓Frontend (React)   ↓Backend (Node.js)   ↓Banco de Dados (MySQL)
```

---

# O que é Frontend?

Frontend é tudo aquilo que o usuário vê e interage.

Exemplos:

- Botões
- Formulários
- Menus
- Tabelas
- Telas
- Dashboards

É a interface da aplicação.

### Tecnologias

- HTML
- CSS
- JavaScript
- React

---

### Exemplo

Tela de login:

```
+----------------+| E-mail         || Senha          || [ Entrar ]     |+----------------+
```

Tudo isso pertence ao frontend.

---

## Responsabilidades do Frontend

- Exibir informações
- Capturar dados do usuário
- Validar formulários
- Fazer chamadas para APIs
- Atualizar a interface

---

# O que é React?

React é uma biblioteca JavaScript utilizada para construir interfaces de usuário.

Com React criamos:

- Componentes
- Páginas
- Formulários
- Dashboards

Exemplo:

```
function Button() {  return <button>Entrar</button>;}
```

---

# O que é Backend?

Backend é a parte da aplicação que fica no servidor.

O usuário não vê diretamente o backend.

Ele é responsável por:

- Regras de negócio
- Autenticação
- Processamento de dados
- Integrações
- Comunicação com banco de dados

---

### Exemplo

Quando o usuário faz login:

```
Frontend   ↓Backend   ↓Verifica usuário e senha   ↓Retorna sucesso ou erro
```

---

## Tecnologias Backend

- Node.js
- Java
- C#
- Python
- PHP

Neste curso utilizaremos:

```
Node.js
```

---

# O que é Node.js?

Node.js é um ambiente de execução que permite rodar JavaScript fora do navegador.

Sem Node:

```
JavaScript apenas no navegador
```

Com Node:

```
JavaScript no servidor
```

Exemplo:

```
const http = require("http");
```

Esse código jamais rodaria diretamente no navegador.

---

# O que é um Banco de Dados?

Banco de dados é um sistema responsável por armazenar informações.

Exemplos de informações:

- Usuários
- Produtos
- Pedidos
- Mensagens
- Clientes

---

# O que é MySQL?

MySQL é um banco de dados relacional.

Ele organiza informações em tabelas.

Exemplo:

### Tabela usuários

|id|nome|email|
|---|---|---|
|1|João|joao@email.com|
|2|Maria|maria@email.com|

---

# Como as Camadas se Comunicam?

Imagine um sistema de login:

## Passo 1

Usuário preenche:

```
EmailSenha
```

---

## Passo 2

Frontend envia:

```
POST /login
```

para o backend.

---

## Passo 3

Backend recebe:

```
EmailSenha
```

---

## Passo 4

Backend consulta o MySQL:

```
SELECT * FROM usuariosWHERE email = 'joao@email.com'
```

---

## Passo 5

MySQL responde:

```
Usuário encontrado
```

---

## Passo 6

Backend responde ao frontend:

```
{  "success": true}
```

---

## Passo 7

Frontend exibe:

```
Login realizado com sucesso
```

---

# Visualizando o Fluxo Completo

```
┌──────────────┐│   Usuário    │└──────┬───────┘       │       ▼┌──────────────┐│ React        ││ Frontend     │└──────┬───────┘       │ HTTP/API       ▼┌──────────────┐│ Node.js      ││ Backend      │└──────┬───────┘       │ SQL       ▼┌──────────────┐│ MySQL        ││ Banco Dados  │└──────────────┘
```

# Resumo para os alunos

|Camada|Responsabilidade|Tecnologia do Curso|
|---|---|---|
|Frontend|Interface que o usuário vê|React|
|Backend|Regras de negócio e APIs|Node.js|
|Banco de Dados|Armazenar informações|MySQL|

Uma frase que costuma ajudar bastante iniciantes:

> **O React mostra os dados, o Node.js processa os dados e o MySQL armazena os dados.**