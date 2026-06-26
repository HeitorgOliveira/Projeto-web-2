import express from "express";
import { Sequelize, DataTypes } from "sequelize";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// SQLite in-memory database
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

const Potion = sequelize.define("Potion", {
  nome: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false },
  imagem: { type: DataTypes.STRING, allowNull: false },
  preco: { type: DataTypes.FLOAT, allowNull: false },
});

const seedData = [
  {
    nome: "Poção Blue Sky",
    descricao:
      "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
    imagem:
      "https://i.ibb.co/ZzS7xb2/rsz-sky.png",
    preco: 300,
  },
  {
    nome: "Poção do Perfume Misterioso",
    descricao:
      "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
    imagem:
      "https://i.ibb.co/pyhZJXf/rsz-lilas.png",
    preco: 200,
  },
  {
    nome: "Poção de Pinus",
    descricao:
      "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
    imagem:
      "https://i.ibb.co/DkzdL1q/rsz-pinus.png",
    preco: 3000,
  },
  {
    nome: "Poção da Beleza Eterna",
    descricao: "Veneno que mata rápido.",
    imagem:
      "https://i.ibb.co/9p872NK/rsz-1beleza.png",
    preco: 100,
  },
  {
    nome: "Poção do Arco Íris",
    descricao:
      "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.",
    imagem:
      "https://i.ibb.co/PrC09MP/rsz-2unicornio.png",
    preco: 120,
  },
  {
    nome: "Caldeirão das Verdades Secretas",
    descricao:
      "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
    imagem:
      "https://i.ibb.co/s9Lyvj8/rsz-verdades.png",
    preco: 150,
  },
];

async function init() {
  await sequelize.sync({ force: true });
  await Potion.bulkCreate(seedData);
  console.log("Banco de dados iniciado com dados iniciais.");
}

app.use(express.json());
app.use(express.static(join(__dirname, "public")));

// GET all potions
app.get("/api/pocoes", async (req, res) => {
  const pocoes = await Potion.findAll();
  res.json(pocoes);
});

// GET single potion
app.get("/api/pocoes/:id", async (req, res) => {
  const pocao = await Potion.findByPk(req.params.id);
  if (!pocao) return res.status(404).json({ error: "Poção não encontrada." });
  res.json(pocao);
});

// POST create potion
app.post("/api/pocoes", async (req, res) => {
  const { nome, descricao, imagem, preco } = req.body;
  if (!nome || !descricao || !imagem || preco == null) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios." });
  }
  const pocao = await Potion.create({ nome, descricao, imagem, preco });
  res.status(201).json(pocao);
});

// DELETE potion
app.delete("/api/pocoes/:id", async (req, res) => {
  const pocao = await Potion.findByPk(req.params.id);
  if (!pocao) return res.status(404).json({ error: "Poção não encontrada." });
  await pocao.destroy();
  res.json({ message: "Poção removida com sucesso." });
});

init().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Administração em http://localhost:${PORT}/admin.html`);
  });
});
