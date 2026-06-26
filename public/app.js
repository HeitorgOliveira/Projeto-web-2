async function carregarPocoes() {
  const grid = document.getElementById("pocoes-grid");
  const loading = document.getElementById("loading");
  const errorMsg = document.getElementById("error-msg");

  grid.innerHTML = "";
  loading.style.display = "block";
  errorMsg.style.display = "none";

  try {
    const res = await fetch("/api/pocoes");
    if (!res.ok) throw new Error("Erro ao buscar poções.");
    const pocoes = await res.json();

    loading.style.display = "none";

    if (pocoes.length === 0) {
      grid.innerHTML = '<p class="loading-msg">Nenhuma poção disponível no momento.</p>';
      return;
    }

    pocoes.forEach((p) => {
      const card = document.createElement("article");
      card.className = "pocao-card";
      card.innerHTML = `
        <div class="pocao-img-wrap">
          ${
            p.imagem
              ? `<img src="${escapeHtml(p.imagem)}" alt="${escapeHtml(p.nome)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="pocao-img-placeholder" style="display:none">⚗️</div>`
              : `<div class="pocao-img-placeholder">⚗️</div>`
          }
        </div>
        <div class="pocao-info">
          <h3 class="pocao-nome">${escapeHtml(p.nome)}</h3>
          <p class="pocao-desc">${escapeHtml(p.descricao)}</p>
          <div class="pocao-rodape">
            <span class="pocao-preco">${formatarPreco(p.preco)}</span>
            <button class="btn btn-buy" onclick="alert('Poção adicionada ao caldeirão! 🧪')">Comprar</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (err) {
    loading.style.display = "none";
    errorMsg.style.display = "block";
    errorMsg.textContent = "Não foi possível carregar as poções. Tente novamente mais tarde.";
  }
}

function formatarPreco(preco) {
  return `${Number(preco).toLocaleString("pt-BR")} moedas`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", carregarPocoes);
