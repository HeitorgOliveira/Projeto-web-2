async function carregarPocoes() {
  const lista = document.getElementById("admin-pocoes-lista");
  const loading = document.getElementById("admin-loading");
  const errorEl = document.getElementById("admin-error");

  lista.innerHTML = "";
  loading.style.display = "block";
  errorEl.style.display = "none";

  try {
    const res = await fetch("/api/pocoes");
    if (!res.ok) throw new Error("Erro ao buscar poções.");
    const pocoes = await res.json();

    loading.style.display = "none";

    if (pocoes.length === 0) {
      lista.innerHTML = '<p class="loading-msg">Nenhuma poção cadastrada ainda.</p>';
      return;
    }

    pocoes.forEach((p) => {
      const item = document.createElement("div");
      item.className = "admin-pocao-item";
      item.dataset.id = p.id;
      item.innerHTML = `
        ${
          p.imagem
            ? `<img class="admin-pocao-img" src="${escapeHtml(p.imagem)}" alt="${escapeHtml(p.nome)}" onerror="this.outerHTML='<div class=\\'admin-pocao-img-placeholder\\'>⚗️</div>'" />`
            : `<div class="admin-pocao-img-placeholder">⚗️</div>`
        }
        <div class="admin-pocao-info">
          <div class="admin-pocao-nome">${escapeHtml(p.nome)}</div>
          <div class="admin-pocao-desc">${escapeHtml(p.descricao)}</div>
        </div>
        <span class="admin-pocao-preco">${Number(p.preco).toLocaleString("pt-BR")} moedas</span>
        <button class="btn btn-danger" onclick="removerPocao(${p.id}, this)">Remover</button>
      `;
      lista.appendChild(item);
    });
  } catch (err) {
    loading.style.display = "none";
    errorEl.style.display = "block";
    errorEl.textContent = "Erro ao carregar poções. Verifique se o servidor está ativo.";
  }
}

async function removerPocao(id, btn) {
  if (!confirm("Deseja remover esta poção permanentemente?")) return;

  btn.disabled = true;
  btn.textContent = "Removendo...";

  try {
    const res = await fetch(`/api/pocoes/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Falha ao remover.");

    const item = document.querySelector(`.admin-pocao-item[data-id="${id}"]`);
    if (item) item.remove();

    const lista = document.getElementById("admin-pocoes-lista");
    if (lista.children.length === 0) {
      lista.innerHTML = '<p class="loading-msg">Nenhuma poção cadastrada ainda.</p>';
    }
  } catch (err) {
    btn.disabled = false;
    btn.textContent = "Remover";
    alert("Erro ao remover poção.");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

function mostrarFeedback(tipo, msg) {
  const el = document.getElementById("form-feedback");
  el.className = `form-feedback ${tipo}`;
  el.textContent = msg;
  el.style.display = "block";
  setTimeout(() => { el.style.display = "none"; }, 4000);
}

document.getElementById("form-pocao").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector("button[type=submit]");

  const payload = {
    nome: form.nome.value.trim(),
    descricao: form.descricao.value.trim(),
    imagem: form.imagem.value.trim(),
    preco: parseFloat(form.preco.value),
  };

  btn.disabled = true;
  btn.textContent = "Cadastrando...";

  try {
    const res = await fetch("/api/pocoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Erro ao cadastrar.");
    }

    mostrarFeedback("success", "✨ Poção cadastrada com sucesso!");
    form.reset();
    await carregarPocoes();
  } catch (err) {
    mostrarFeedback("error", err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ Cadastrar Poção";
  }
});

document.addEventListener("DOMContentLoaded", carregarPocoes);
