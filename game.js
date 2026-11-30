/*
- BAKE SHOP - Confeitaria da Matemática
- --------------------------------------
- Lógica do jogo de proporção e multiplicação em receitas,
- seguindo o contrato de comunicação com o portal Jogos VR.
*/
(function () {
  "use strict";

  // 1. Configuração geral e lista de pedidos (dificuldade crescente)
  var CONFIG = {
    slug: "bake-shop",
    title: "Bake Shop",
    pontosPorAcerto: 100,
    penalidadeErro: 30,
  };

  var PEDIDOS = [
    {
      cliente: "Bia",
      avatar: "👧",
      fala: "Oi, Lili! Quero o DOBRO da receita de Cupcake de Morango para mim e minha irmã!",
      fatorTexto: "2 porções (o dobro)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 3, unidade: "un." },
        { id: "ovos", nome: "Ovos", emoji: "🥚", qtd: 1, unidade: "un." },
      ],
      respostas: { morangos: 6, ovos: 2 },
      explicacao: "O dobro significa multiplicar por 2: 3 × 2 = 6 morangos e 1 × 2 = 2 ovos.",
    },
    {
      cliente: "Lucas",
      avatar: "👦",
      fala: "Vou receber meus amigos! Preciso de 3 PORÇÕES da receita de Bolo Cremoso.",
      fatorTexto: "3 porções (o triplo)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 4, unidade: "un." },
        { id: "leite", nome: "Copos de Leite", emoji: "🥛", qtd: 2, unidade: "copos" },
      ],
      respostas: { morangos: 12, leite: 6 },
      explicacao: "Para 3 porções, multiplicamos tudo por 3: 4 × 3 = 12 morangos e 2 × 3 = 6 copos de leite.",
    },
    {
      cliente: "Dona Clara",
      avatar: "👩",
      fala: "Estou sem fome hoje... Quero só a METADE da receita de Torta Doce!",
      fatorTexto: "Metade (dividir por 2)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 8, unidade: "un." },
        { id: "acucar", nome: "Colheres de Açúcar", emoji: "🥄", qtd: 4, unidade: "colheres" },
      ],
      respostas: { morangos: 4, acucar: 2 },
      explicacao: "Metade significa dividir por 2: 8 ÷ 2 = 4 morangos e 4 ÷ 2 = 2 colheres de açúcar.",
    },
    {
      cliente: "Pedro",
      avatar: "🧑",
      fala: "Vai ter festa na turma! Faça 4 PORÇÕES do Muffin Especial de Morango.",
      fatorTexto: "4 porções (multiplicar por 4)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 3, unidade: "un." },
        { id: "ovos", nome: "Ovos", emoji: "🥚", qtd: 2, unidade: "un." },
        { id: "manteiga", nome: "Tabletes de Manteiga", emoji: "🧈", qtd: 1, unidade: "tab." },
      ],
      respostas: { morangos: 12, ovos: 8, manteiga: 4 },
      explicacao: "Multiplicando por 4: 3 × 4 = 12 morangos, 2 × 4 = 8 ovos e 1 × 4 = 4 tabletes de manteiga.",
    },
    {
      cliente: "Sofia",
      avatar: "👧",
      fala: "Quero dividir um lanche leve: faça 1/3 (UM TERÇO) da receita do Pavê Gigante.",
      fatorTexto: "1/3 da receita (dividir por 3)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 9, unidade: "un." },
        { id: "leite", nome: "Copos de Leite", emoji: "🥛", qtd: 6, unidade: "copos" },
        { id: "acucar", nome: "Colheres de Açúcar", emoji: "🥄", qtd: 3, unidade: "colheres" },
      ],
      respostas: { morangos: 3, leite: 2, acucar: 1 },
      explicacao: "Um terço (1/3) é dividir por 3: 9 ÷ 3 = 3 morangos, 6 ÷ 3 = 2 copos de leite e 3 ÷ 3 = 1 colher de açúcar.",
    },
    {
      cliente: "Chef Bruno",
      avatar: "👨‍🍳",
      fala: "Desafio final! Prepare 5 PORÇÕES da Super Torta Real para o evento da escola!",
      fatorTexto: "5 porções (multiplicar por 5)",
      receitaBase: [
        { id: "morangos", nome: "Morangos", emoji: "🍓", qtd: 3, unidade: "un." },
        { id: "ovos", nome: "Ovos", emoji: "🥚", qtd: 2, unidade: "un." },
        { id: "acucar", nome: "Colheres de Açúcar", emoji: "🥄", qtd: 4, unidade: "colheres" },
      ],
      respostas: { morangos: 15, ovos: 10, acucar: 20 },
      explicacao: "Para 5 porções, multiplicamos por 5: 3 × 5 = 15 morangos, 2 × 5 = 10 ovos e 4 × 5 = 20 colheres de açúcar.",
    },
  ];

  // Estado atual da partida
  var estado = {
    rodadaAtual: 0,
    pontos: 0,
    acertosDePrimeira: 0,
    tigela: {},
    rodadaRespondida: false,
    iniciadoEm: null,
    finalizado: false,
  };

  // Referências dos elementos da tela
  var els = {
    telaInicio: document.getElementById("tela-inicio"),
    telaJogo: document.getElementById("tela-jogo"),
    telaFim: document.getElementById("tela-fim"),
    textoRodada: document.getElementById("texto-rodada"),
    textoPontos: document.getElementById("texto-pontos"),
    btnTema: document.getElementById("btn-tema"),
    btnComecar: document.getElementById("btn-comecar"),
    avatarCliente: document.getElementById("avatar-cliente"),
    nomeCliente: document.getElementById("nome-cliente"),
    textoPedido: document.getElementById("texto-pedido"),
    listaReceitaBase: document.getElementById("lista-receita-base"),
    tigelaVisual: document.getElementById("tigela-visual"),
    tigelaStatus: document.getElementById("tigela-status"),
    controlesIngredientes: document.getElementById("controles-ingredientes"),
    caixaFeedback: document.getElementById("caixa-feedback"),
    mensagemFeedback: document.getElementById("mensagem-feedback"),
    btnProximo: document.getElementById("btn-proximo"),
    areaAssar: document.getElementById("area-assar"),
    btnLimpar: document.getElementById("btn-limpar"),
    btnAssar: document.getElementById("btn-assar"),
    mensagemFinal: document.getElementById("mensagem-final"),
    pontosFinais: document.getElementById("pontos-finais"),
    pontosMaximos: document.getElementById("pontos-maximos"),
    acertosFinais: document.getElementById("acertos-finais"),
    btnReiniciar: document.getElementById("btn-reiniciar"),
  };

  // 2. Avisa o portal que o jogo carregou
  window.parent.postMessage({ type: "vrgame:ready" }, "*");

  // Alterna qual tela está visível
  function mostrarTela(telaAtiva) {
    els.telaInicio.hidden = telaAtiva !== "inicio";
    els.telaJogo.hidden = telaAtiva !== "jogo";
    els.telaFim.hidden = telaAtiva !== "fim";
    reportHeight();
  }

  // Atualiza o placar no topo
  function atualizarPlacar() {
    var numeroExibido = Math.min(estado.rodadaAtual + 1, PEDIDOS.length);
    els.textoRodada.textContent = numeroExibido + "/" + PEDIDOS.length;
    els.textoPontos.textContent = String(estado.pontos);
  }

  // Atualiza o texto dentro da tigela
  function atualizarTextoTigela() {
    var pedido = PEDIDOS[estado.rodadaAtual];
    var partes = [];

    pedido.receitaBase.forEach(function (item) {
      var qtdAtual = estado.tigela[item.id] || 0;
      if (qtdAtual > 0) {
        partes.push(qtdAtual + " " + item.emoji);
      }
    });

    if (partes.length === 0) {
      els.tigelaStatus.textContent = "Tigela vazia";
    } else {
      els.tigelaStatus.textContent = "Na tigela: " + partes.join("  |  ");
    }
  }

  // Anima a tigela quando adiciona ingrediente
  function animarTigela() {
    els.tigelaVisual.classList.remove("tigela-animar");
    void els.tigelaVisual.offsetWidth; // Reinicia a animação CSS
    els.tigelaVisual.classList.add("tigela-animar");
  }

  // Monta a rodada atual na tela
  function carregarRodada() {
    var pedido = PEDIDOS[estado.rodadaAtual];
    estado.tigela = {};
    estado.rodadaRespondida = false;

    atualizarPlacar();

    els.avatarCliente.textContent = pedido.avatar;
    els.nomeCliente.textContent = pedido.cliente + " — Pedido: " + pedido.fatorTexto;
    els.textoPedido.textContent = pedido.fala;

    // Preenche a receita original
    els.listaReceitaBase.innerHTML = "";
    pedido.receitaBase.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item.emoji + " " + item.qtd + " " + item.nome;
      els.listaReceitaBase.appendChild(li);
    });

    // Cria os botões de + e - para cada ingrediente
    els.controlesIngredientes.innerHTML = "";
    pedido.receitaBase.forEach(function (item) {
      estado.tigela[item.id] = 0;

      var linha = document.createElement("div");
      linha.className = "linha-ingrediente";

      var info = document.createElement("div");
      info.className = "info-ingrediente";
      info.textContent = item.emoji + " " + item.nome;

      var botoes = document.createElement("div");
      botoes.className = "botoes-qtd";

      var btnMenos = document.createElement("button");
      btnMenos.type = "button";
      btnMenos.className = "btn-qtd menos";
      btnMenos.textContent = "-";
      btnMenos.setAttribute("aria-label", "Diminuir " + item.nome);

      var valorTexto = document.createElement("span");
      valorTexto.className = "valor-qtd";
      valorTexto.id = "qtd-" + item.id;
      valorTexto.textContent = "0";

      var btnMais = document.createElement("button");
      btnMais.type = "button";
      btnMais.className = "btn-qtd";
      btnMais.textContent = "+";
      btnMais.setAttribute("aria-label", "Aumentar " + item.nome);

      btnMenos.addEventListener("click", function () {
        if (estado.rodadaRespondida) return;
        if (estado.tigela[item.id] > 0) {
          estado.tigela[item.id] -= 1;
          valorTexto.textContent = String(estado.tigela[item.id]);
          atualizarTextoTigela();
          animarTigela();
        }
      });

      btnMais.addEventListener("click", function () {
        if (estado.rodadaRespondida) return;
        if (estado.tigela[item.id] < 30) {
          estado.tigela[item.id] += 1;
          valorTexto.textContent = String(estado.tigela[item.id]);
          atualizarTextoTigela();
          animarTigela();
        }
      });

      botoes.appendChild(btnMenos);
      botoes.appendChild(valorTexto);
      botoes.appendChild(btnMais);

      linha.appendChild(info);
      linha.appendChild(botoes);
      els.controlesIngredientes.appendChild(linha);
    });

    atualizarTextoTigela();
    els.caixaFeedback.hidden = true;
    els.areaAssar.hidden = false;
    reportHeight();
  }

  // Zera todos os ingredientes da tigela na rodada atual
  function esvaziarTigela() {
    if (estado.rodadaRespondida) return;
    var pedido = PEDIDOS[estado.rodadaAtual];
    pedido.receitaBase.forEach(function (item) {
      estado.tigela[item.id] = 0;
      var span = document.getElementById("qtd-" + item.id);
      if (span) span.textContent = "0";
    });
    atualizarTextoTigela();
  }

  // Verifica se as quantidades na tigela batem com o pedido
  function conferirPedido() {
    if (estado.rodadaRespondida) return;
    estado.rodadaRespondida = true;

    var pedido = PEDIDOS[estado.rodadaAtual];
    var acertouTudo = true;

    pedido.receitaBase.forEach(function (item) {
      var colocado = estado.tigela[item.id] || 0;
      var esperado = pedido.respostas[item.id];
      if (colocado !== esperado) {
        acertouTudo = false;
      }
    });

    els.areaAssar.hidden = true;
    els.caixaFeedback.hidden = false;
    els.caixaFeedback.classList.remove("acerto", "erro");

    if (acertouTudo) {
      estado.pontos += CONFIG.pontosPorAcerto;
      estado.acertosDePrimeira += 1;
      els.caixaFeedback.classList.add("acerto");
      els.mensagemFeedback.innerHTML =
        "<strong>Perfeito! Receita na medida certa! (+100 pontos)</strong><br>" +
        pedido.explicacao;
    } else {
      estado.pontos = Math.max(0, estado.pontos - CONFIG.penalidadeErro);
      els.caixaFeedback.classList.add("erro");
      els.mensagemFeedback.innerHTML =
        "<strong>Ops! A receita desandou... (-30 pontos)</strong><br>" +
        pedido.explicacao;
    }

    if (estado.rodadaAtual === PEDIDOS.length - 1) {
      els.btnProximo.textContent = "Ver Resultado Final 🏆";
    } else {
      els.btnProximo.textContent = "Próximo Pedido ➔";
    }

    atualizarPlacar();
    reportHeight();
  }

  // Avança para o próximo pedido ou encerra o jogo
  function avancarRodada() {
    estado.rodadaAtual += 1;
    if (estado.rodadaAtual >= PEDIDOS.length) {
      finalizarJogo();
    } else {
      carregarRodada();
    }
  }

  // Mostra a tela final e avisa o portal
  function finalizarJogo() {
    estado.finalizado = true;
    var tempoEmMs = estado.iniciadoEm ? Date.now() - estado.iniciadoEm : 0;
    var maximo = PEDIDOS.length * CONFIG.pontosPorAcerto;

    els.pontosFinais.textContent = String(estado.pontos);
    els.pontosMaximos.textContent = String(maximo);
    els.acertosFinais.textContent = String(estado.acertosDePrimeira);

    if (estado.acertosDePrimeira === PEDIDOS.length) {
      els.mensagemFinal.textContent = "Incrível! Você acertou todas as proporções e virou Mestre Confeiteiro!";
    } else if (estado.acertosDePrimeira >= 4) {
      els.mensagemFinal.textContent = "Muito bem! A confeitaria foi um sucesso hoje!";
    } else {
      els.mensagemFinal.textContent = "Bom treino! Que tal jogar mais uma vez para praticar as receitas?";
    }

    mostrarTela("fim");

    // 3. Avisa o portal que a partida terminou e envia o resultado
    window.parent.postMessage(
      {
        type: "vrgame:finish",
        score: estado.pontos,
        maxScore: maximo,
        timeMs: tempoEmMs,
        detail: { jogo: CONFIG.slug },
      },
      "*"
    );
  }

  // Inicia ou reinicia o jogo do zero
  function iniciarJogo() {
    estado.rodadaAtual = 0;
    estado.pontos = 0;
    estado.acertosDePrimeira = 0;
    estado.iniciadoEm = Date.now();
    estado.finalizado = false;

    mostrarTela("jogo");
    carregarRodada();
  }

  // 4. Controle de tema claro/escuro (compatível com o portal e navegador direto)
  function applyTheme(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
    }
  }

  function preferredTheme() {
    try {
      var fromQuery = new URLSearchParams(window.location.search).get("theme");
      if (fromQuery === "dark" || fromQuery === "light") return fromQuery;
    } catch (error) {
      // Segue para a próxima opção
    }

    try {
      var saved = window.localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (error) {
      // Segue para a preferência do sistema
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function alternarTemaManual() {
    var atual = document.documentElement.dataset.theme;
    var proximo = atual === "dark" ? "light" : "dark";
    applyTheme(proximo);
    try {
      window.localStorage.setItem("theme", proximo);
    } catch (error) {
      // Ignora se armazenamento estiver bloqueado
    }
  }

  // 5. Envia a altura da tela para o portal ajustar o quadro do jogo
  var lastHeight = 0;

  function reportHeight() {
    var height = Math.ceil(document.body.getBoundingClientRect().height);
    if (Math.abs(height - lastHeight) < 4) return;
    lastHeight = height;
    window.parent.postMessage({ type: "vrgame:resize", height: height }, "*");
  }

  // Escuta mensagens vindas do portal
  window.addEventListener("message", function (event) {
    if (!event.data) return;

    if (event.data.type === "vrgame:theme") {
      applyTheme(event.data.theme);
    }

    if (event.data.type === "vrgame:fullscreen") {
      document.documentElement.classList.toggle(
        "is-fullscreen",
        Boolean(event.data.fullscreen)
      );
    }
  });

  // Eventos dos botões
  els.btnTema.addEventListener("click", alternarTemaManual);
  els.btnComecar.addEventListener("click", iniciarJogo);
  els.btnLimpar.addEventListener("click", esvaziarTigela);
  els.btnAssar.addEventListener("click", conferirPedido);
  els.btnProximo.addEventListener("click", avancarRodada);
  els.btnReiniciar.addEventListener("click", iniciarJogo);

  // Inicialização da página
  applyTheme(preferredTheme());

  if (window.self === window.top) {
    document.documentElement.classList.add("is-standalone");
  }

  window.addEventListener("storage", function (event) {
    if (event.key === "theme") applyTheme(event.newValue);
  });

  window.addEventListener("resize", reportHeight);
  if ("ResizeObserver" in window) {
    new ResizeObserver(reportHeight).observe(document.body);
  }
  window.requestAnimationFrame(reportHeight);
})();