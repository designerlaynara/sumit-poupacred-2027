/* Summit Poupacred 2027 — menu mobile, abas e renderização do cronograma */
(function () {
  "use strict";

  var ICONS = "assets/img/icons.svg";
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="' + ICONS + "#" + name + '"></use></svg>';
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- Menu mobile ---------- */
  var menu = document.getElementById("mobile-menu");
  var openBtn = document.querySelector(".menu-toggle");
  if (menu && openBtn) {
    var closeBtn = menu.querySelector(".mobile-menu__close");
    var setOpen = function (open) {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      (open ? closeBtn : openBtn).focus();
    };
    openBtn.addEventListener("click", function () { setOpen(true); });
    closeBtn.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
    });
  }

  /* ---------- Cronograma ---------- */
  var root = document.getElementById("cronograma");
  var data = window.CRONOGRAMA;
  if (!root || !data) return;

  var updated = document.querySelector("[data-atualizado]");
  if (updated) updated.textContent = "Atualizado em " + data.atualizadoEm + " · sujeito a alterações";

  function renderRow(l) {
    var tipo = l.tipo || "padrao";
    var body;
    if (tipo === "intervalo") {
      body = '<p class="row__title">' + icon("coffee") + esc(l.pauta) + "</p>";
    } else if (tipo === "definir") {
      body = '<p class="row__title">' + esc(l.pauta || "Pauta a definir") + '</p><span class="tag">Em definição</span>';
    } else {
      body = '<p class="row__title">' + esc(l.pauta) + "</p>" +
        (l.responsavel ? '<p class="row__owner"><span class="sr-only">Responsável: </span>' + esc(l.responsavel) + "</p>" : "");
    }
    return '<li class="row row--' + tipo + '"><time class="row__time">' + esc(l.hora) + '</time><div class="row__body">' + body + "</div></li>";
  }

  // Link do Google Agenda para um dia (evento com horário, fuso de Brasília)
  function agendaUrl(d) {
    var e = encodeURIComponent;
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + e("Summit Poupacred 2027 — " + d.nome) +
      "&dates=" + d.agenda.inicio + "/" + d.agenda.fim +
      "&ctz=America/Sao_Paulo" +
      "&details=" + e("Encontro estratégico de lideranças — " + d.nome + " (" + d.data + "). Programação da noite a definir.\nCronograma completo: " + location.origin + "/cronograma.html#" + d.id) +
      "&location=" + e("Poupacred Casemiro Dias, Presidente Prudente - SP");
  }

  function renderDay(d, i) {
    var prev = data.dias[i - 1], next = data.dias[i + 1];
    var nav = '<nav class="day-nav" aria-label="Navegação entre dias">';
    if (prev) nav += '<a class="card day-nav__card" href="#' + prev.id + '" data-day-link="' + prev.id + '">' + icon("arrow-left") +
      "<span><small>Dia anterior</small><strong>" + esc(prev.nome + " · " + prev.data.split(",")[0].replace("-feira", "") + ", " + prev.data.split(", ")[1]) + "</strong></span></a>";
    nav += '<div class="day-nav__actions">';
    if (d.agenda) nav += '<a class="btn btn--primary" href="' + esc(agendaUrl(d)) + '" target="_blank" rel="noopener">Adicionar ' + esc(d.nome) + " à agenda" + icon("calendar") + "</a>";
    nav += '<button class="btn" type="button" data-print>' + "Baixar cronograma em PDF" + icon("download") + "</button></div>";
    if (next) nav += '<a class="card day-nav__card" href="#' + next.id + '" data-day-link="' + next.id + '"><span><small>Próximo dia</small><strong>' +
      esc(next.nome + " · " + next.data.split(",")[0].replace("-feira", "") + ", " + next.data.split(", ")[1]) + "</strong></span>" + icon("arrow-right") + "</a>";
    nav += "</nav>";

    var periods = d.periodos.map(function (p) {
      if (p.noite) {
        return '<section class="period period--noite" aria-label="' + esc(d.nome + " — " + p.nome) + '">' +
          '<header class="period__head"><div><p class="eyebrow">' + esc(p.nome) + '</p><h3 class="display-s">' + esc(p.titulo) + "</h3></div>" +
          '<div class="period__aside"><span class="range">' + icon("clock") + esc(p.faixa) + '</span><span class="tag">Em definição</span></div></header></section>';
      }
      return '<section class="period" aria-label="' + esc(d.nome + " — " + p.nome) + '">' +
        '<header class="period__head"><div><p class="eyebrow">' + esc(p.nome) + '</p><h3 class="display-s">' + esc(p.titulo) + "</h3></div>" +
        '<span class="range">' + icon("clock") + esc(p.faixa) + "</span></header>" +
        '<div class="period__cols" aria-hidden="true"><span>Horário</span><span>Pauta / Responsável</span></div>' +
        '<ol class="rows">' + p.linhas.map(renderRow).join("") + "</ol></section>";
    }).join("");

    return '<article class="day" id="' + d.id + '" role="tabpanel" aria-labelledby="tab-' + d.id + '" tabindex="-1">' +
      '<div class="container"><header class="day__head"><span class="day__num" aria-hidden="true">' + esc(d.numero) + "</span>" +
      '<div><h2 class="display-m">' + esc(d.nome) + "</h2><p>" + esc(d.data) + "</p></div></header>" +
      '<div class="periods">' + periods + "</div>" + nav + "</div></article>";
  }

  root.innerHTML = data.dias.map(renderDay).join("");

  var tabsEl = document.querySelector("[data-tabs]");
  tabsEl.innerHTML = data.dias.map(function (d) {
    return '<button class="tab" role="tab" type="button" id="tab-' + d.id + '" aria-controls="' + d.id + '" data-day="' + d.id + '">' +
      "<b>" + esc(d.nome) + "</b><span>" + esc(d.aba) + "</span></button>";
  }).join("");

  function show(id, scroll) {
    var found = data.dias.some(function (d) { return d.id === id; });
    if (!found) id = data.dias[0].id;
    data.dias.forEach(function (d) {
      var on = d.id === id;
      document.getElementById(d.id).hidden = !on;
      var t = document.getElementById("tab-" + d.id);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    var crumb = document.querySelector("[data-crumb-day]");
    if (crumb) crumb.textContent = data.dias.filter(function (d) { return d.id === id; })[0].nome;
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    if (scroll) document.querySelector(".page-head").scrollIntoView({ behavior: "smooth" });
  }

  tabsEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-day]");
    if (b) show(b.getAttribute("data-day"));
  });
  tabsEl.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab"));
    var i = tabs.indexOf(document.activeElement);
    var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); show(n.getAttribute("data-day"));
  });
  root.addEventListener("click", function (e) {
    var a = e.target.closest("[data-day-link]");
    if (a) { e.preventDefault(); show(a.getAttribute("data-day-link"), true); }
    if (e.target.closest("[data-print]")) window.print();
  });
  window.addEventListener("hashchange", function () { show(location.hash.slice(1)); });

  show(location.hash.slice(1));

  /* ---------- Versão para PDF / impressão (uma página A4 por dia) ---------- */
  var sheets = document.getElementById("print-sheets");
  if (sheets) {
    var printRow = function (l) {
      var tipo = l.tipo || "padrao";
      var pauta = tipo === "definir" ? (l.pauta || "Pauta a definir") : l.pauta;
      return '<tr class="pr pr--' + tipo + '"><td class="pr__time">' + esc(l.hora) + '</td><td class="pr__title">' + esc(pauta) +
        '</td><td class="pr__owner">' + esc(l.responsavel || "") + "</td></tr>";
    };
    sheets.innerHTML = data.dias.map(function (d) {
      return '<section class="sheet">' +
        '<header class="sheet__head">' +
          '<img src="assets/img/logo-summit-2027-positivo.svg" alt="Summit Poupacred 2027" class="sheet__logo">' +
          '<div class="sheet__title"><p class="sheet__eyebrow">Encontro estratégico de lideranças</p>' +
          "<h2>Cronograma do encontro</h2>" +
          '<p class="sheet__day"><b>' + esc(d.nome) + "</b> · " + esc(d.data) + " de 2027</p>" +
          "<p>Poupacred Casemiro Dias · Presidente Prudente/SP</p></div>" +
          '<span class="sheet__num">' + esc(d.numero) + "</span>" +
        "</header>" +
        d.periodos.map(function (p) {
          if (p.noite) {
            return '<div class="sheet__noite"><span class="sheet__period">' + esc(p.nome) + "</span> " + esc(p.titulo) +
              '<span class="sheet__range">' + esc(p.faixa) + "</span></div>";
          }
          return '<table class="sheet__table">' +
            '<caption><span class="sheet__period">' + esc(p.nome) + "</span> " + esc(p.titulo) + '<span class="sheet__range">' + esc(p.faixa) + "</span></caption>" +
            '<colgroup><col class="c-time"><col class="c-title"><col class="c-owner"></colgroup>' +
            "<thead><tr><th>Horário</th><th>Pauta / Setor</th><th>Responsável</th></tr></thead>" +
            "<tbody>" + p.linhas.map(printRow).join("") + "</tbody></table>";
        }).join("") +
        '<footer class="sheet__foot">' +
          '<span><i class="sheet__swatch"></i>Apresentações</span>' +
          "<span>Superintendências: 30 min por equipe</span>" +
          "<span>Matriz: 20 min por apresentação</span>" +
          '<span class="sheet__updated">Atualizado em ' + esc(data.atualizadoEm) + "</span>" +
        "</footer></section>";
    }).join("");
  }
  var originalTitle = document.title;
  window.addEventListener("beforeprint", function () { document.title = "Cronograma - Summit Poupacred 2027"; });
  window.addEventListener("afterprint", function () { document.title = originalTitle; });

  // Link "Baixar cronograma" (cronograma.html?imprimir=1) abre a janela de impressão / salvar como PDF
  if (/[?&]imprimir=1/.test(location.search)) {
    var go = function () { setTimeout(function () { window.print(); }, 300); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }
})();
