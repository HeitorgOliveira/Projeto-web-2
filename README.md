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

O servidor sobe em **http://localhost:3000**.

> Para desenvolvimento com hot-reload:
> ```bash
> npm run dev
> ```

## Páginas

| URL | Descrição |
|-----|-----------|
| `http://localhost:3000` | Loja (visão do comprador) |
| `http://localhost:3000/admin.html` | Painel administrativo |

## API REST

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/pocoes` | Lista todas as poções |
| GET | `/api/pocoes/:id` | Retorna uma poção pelo ID |
| POST | `/api/pocoes` | Cadastra nova poção |
| DELETE | `/api/pocoes/:id` | Remove uma poção |

### Exemplo de corpo para POST `/api/pocoes`

```json
{
  "nome": "Poção Blue Sky",
  "descricao": "Essa poção provê um surto de inspiração por 24 horas.",
  "imagem": "https://exemplo.com/pocao.png",
  "preco": 300
}
```

## Observações

- O banco de dados é **in-memory**: os dados são reiniciados a cada restart do servidor.
- O banco é automaticamente populado com 6 poções iniciais ao subir o servidor.
- A funcionalidade de "Comprar" não está implementada nesta entrega.
