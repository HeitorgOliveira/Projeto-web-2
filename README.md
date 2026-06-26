# Poções e Soluções

Site de vendas da loja mágica de Annabelle Merigold — **SCC0219 Atividade Prática 2**.

## Tecnologias

- **Backend:** Node.js + Express
- **Banco de dados:** SQLite in-memory via Sequelize
- **Frontend:** HTML, CSS, JavaScript puro (AJAX com `fetch`)

## Pré-requisitos

- Node.js 18+ instalado

## Instalação e execução

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor
npm start
```

O servidor roda em **http://localhost:3000**.
```

## Observações

- O banco de dados é **in-memory**: os dados são reiniciados a cada restart do servidor.
- O banco é automaticamente populado com 6 poções iniciais ao subir o servidor.
- A funcionalidade de "Comprar" não está implementada nesta entrega.
