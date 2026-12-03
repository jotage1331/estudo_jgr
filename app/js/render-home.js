(function () {
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    var s = Math.max(0, Number(sec) || 0);
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return (
      String(h).padStart(2, "0") + ":" +
      String(m).padStart(2, "0") + ":" +
      String(r).padStart(2, "0")
    );
  }

  window.RenderHome = {
    renderView: function (container, nav) {
      var edital = window.CADERNO_DATA.edital || [];
      var allQ = window.CadernoState.getAllQuestions();
      var qStats = window.CadernoState.getStats(allQ.map(function (q) { return q.id; }));

      var allFc = window.CadernoState.getAllFlashcards();
      var fcMastered = 0;
      var fcReview = 0;
      allFc.forEach(function (c) {
        var st = window.CadernoState.getFlashcardStatus(c.id);
        if (st === "mastered") fcMastered++;
        else if (st === "review") fcReview++;
      });

      var exams = (window.CADERNO_DATA && window.CADERNO_DATA.exams) || [];
      var examsDone = 0;
      exams.forEach(function (ex) {
        if (window.CadernoState.getExamRecord(ex.id).done) examsDone++;
      });

      var simHistory = window.CadernoState.getSimuladoHistory();
      var lastSim = simHistory[0] || null;

      var totalTopics = 0;
      var studiedTopics = 0;
      edital.forEach(function (s) {
        s.topics.forEach(function (t) {
          totalTopics++;
          if (window.CadernoState.isTopicStudied(t.id)) studiedTopics++;
        });
      });
      var editalPct = totalTopics > 0 ? Math.round((studiedTopics / totalTopics) * 100) : 0;

      var subjectsHtml = edital.map(function (s) {
        var sStudied = 0;
        var nextTopic = s.topics[0];
        var foundNext = false;
        s.topics.forEach(function (t) {
          if (window.CadernoState.isTopicStudied(t.id)) {
            sStudied++;
          } else if (!foundNext) {
            nextTopic = t;
            foundNext = true;
          }
        });
        var sPct = s.topics.length > 0 ? Math.round((sStudied / s.topics.length) * 100) : 0;

        var subjQs = allQ.filter(function (q) { return q.subjectId === s.id; });
        var sqStats = window.CadernoState.getStats(subjQs.map(function (q) { return q.id; }));
        var hasResumos = s.topics.filter(function (t) { return Boolean(window.CADERNO_DATA.topics[t.id]); }).length;

        return (
          '<article class="home-subject-card" data-open-subject="' + esc(s.id) + '" data-open-topic="' + esc(nextTopic.id) + '">' +
          '<div class="home-subject-head">' +
          '<span class="subject-dot" style="background:' + esc(s.accent) + ';width:11px;height:11px"></span>' +
          "<h3>" + esc(s.name) + "</h3>" +
          '<span class="home-subject-pct">' + sPct + "%</span>" +
          "</div>" +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + sPct + "%;background:" + esc(s.accent) + '"></div></div>' +
          '<div class="home-subject-meta">' +
          "<span>Tópicos: <strong>" + sStudied + "/" + s.topics.length + "</strong></span>" +
          "<span>Resumos: <strong>" + hasResumos + "/" + s.topics.length + "</strong></span>" +
          "<span>Questões: <strong>" + sqStats.answered + "/" + subjQs.length + "</strong>" + (sqStats.answered > 0 ? " (" + sqStats.accuracy + "%)" : "") + "</span>" +
          "</div>" +
          '<div class="home-subject-next">Continuar em: <strong>' + esc(nextTopic.title) + "</strong> →</div>" +
          "</article>"
        );
      }).join("");

      var recentSimHtml = lastSim
        ? '<div class="home-banner-sim">' +
          "<div><strong>🎯 Último Simulado (" + esc(lastSim.mode) + "):</strong> " + lastSim.correct + "/" + lastSim.total + " acertos (" + lastSim.accuracy + "%) em " + formatTime(lastSim.elapsedSec) + "</div>" +
          '<button type="button" class="btn-outline" data-go-view="simulado" style="font-size:0.8rem">Ver histórico</button>' +
          "</div>"
        : "";

      container.innerHTML =
        '<div class="home-hero">' +
        "<div>" +
        '<div class="topic-eyebrow">Painel de Estudos • CFS PMESP (VUNESP &amp; FGV)</div>' +
        '<h2 class="topic-heading">Bem-vindo ao seu Caderno de Estudos</h2>' +
        '<p class="topic-subtitle">Acompanhe seu avanço no edital e retome seus estudos de onde parou.</p>' +
        "</div>" +
        "</div>" +
        '<div class="home-kpi-grid">' +
        '<div class="home-kpi-card">' +
        '<div class="q-stat-label">Progresso do Edital</div>' +
        '<div class="q-stat-value acc">' + editalPct + "%</div>" +
        '<div class="home-kpi-sub">' + studiedTopics + " de " + totalTopics + " tópicos estudados</div>" +
        "</div>" +
        '<div class="home-kpi-card">' +
        '<div class="q-stat-label">Questões Resolvidas</div>' +
        '<div class="q-stat-value">' + qStats.answered + '<span class="home-kpi-denom">/' + allQ.length + "</span></div>" +
        '<div class="home-kpi-sub">Aproveitamento: <strong style="color:var(--success)">' + qStats.accuracy + "%</strong> • " + qStats.wrong + " erradas</div>" +
        "</div>" +
        '<div class="home-kpi-card">' +
        '<div class="q-stat-label">Flashcards</div>' +
        '<div class="q-stat-value ok">' + fcMastered + '<span class="home-kpi-denom">/' + allFc.length + "</span></div>" +
        '<div class="home-kpi-sub">' + fcReview + " marcados para revisar</div>" +
        "</div>" +
        '<div class="home-kpi-card">' +
        '<div class="q-stat-label">Provas &amp; Simulados</div>' +
        '<div class="q-stat-value">' + examsDone + '<span class="home-kpi-denom">/' + exams.length + "</span></div>" +
        '<div class="home-kpi-sub">' + simHistory.length + " simulado(s) realizado(s)</div>" +
        "</div>" +
        "</div>" +
        '<section class="home-section">' +
        '<h3 class="home-section-title">Atalhos Rápidos</h3>' +
        '<div class="home-shortcuts-grid">' +
        '<button type="button" class="home-shortcut-card" data-go-view="notebook">' +
        '<span class="nav-icon-badge badge-notebook" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg></span>' +
        '<div><strong>Meu Caderno</strong><span>' + studiedTopics + "/" + totalTopics + " tópicos • resumos e mapas</span></div>" +
        "</button>" +
        '<button type="button" class="home-shortcut-card" data-go-view="qconcursos">' +
        '<span class="nav-icon-badge badge-qconcursos" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></span>' +
        '<div><strong>Caderno de Questões</strong><span>' + allQ.length + " questões filtráveis + anotações</span></div>" +
        "</button>" +
        '<button type="button" class="home-shortcut-card" data-go-view="flashcards">' +
        '<span class="nav-icon-badge badge-flashcards" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg></span>' +
        '<div><strong>Flashcards</strong><span>' + (fcReview > 0 ? fcReview + " p/ revisar agora" : allFc.length + " cards de memorização") + "</span></div>" +
        "</button>" +
        '<button type="button" class="home-shortcut-card" data-go-view="simulado">' +
        '<span class="nav-icon-badge badge-simulado" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg></span>' +
        '<div><strong>Modo Simulado</strong><span>Gerar prova cronometrada de 60q</span></div>' +
        "</button>" +
        '<button type="button" class="home-shortcut-card" data-go-view="provas">' +
        '<span class="nav-icon-badge badge-provas" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg></span>' +
        '<div><strong>Provas Anteriores</strong><span>7 provas + gabaritos (2019–2026)</span></div>' +
        "</button>" +
        '<button type="button" class="home-shortcut-card" data-go-view="mathgame">' +
        '<span class="nav-icon-badge badge-mathgame" style="width:40px;height:40px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>' +
        '<div><strong>Jogo Rápido</strong><span>Treine +, −, ×, ÷ e raiz quadrada</span></div>' +
        "</button>" +
        "</div>" +
        "</section>" +
        recentSimHtml +
        '<section class="home-section">' +
        '<h3 class="home-section-title">Desempenho por Matéria</h3>' +
        '<div class="home-subjects-grid">' + subjectsHtml + "</div>" +
        "</section>";

      container.querySelectorAll("[data-go-view]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (nav && nav.openView) nav.openView(btn.getAttribute("data-go-view"));
        });
      });

      container.querySelectorAll("[data-open-subject]").forEach(function (card) {
        card.addEventListener("click", function () {
          if (nav && nav.openTopic) {
            nav.openTopic(card.getAttribute("data-open-subject"), card.getAttribute("data-open-topic"));
          }
        });
      });
    }
  };
})();
