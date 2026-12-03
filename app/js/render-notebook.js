(function () {
  var activeSubject = "all";
  var statusFilter = "all"; // "all" | "pending" | "studied"
  var searchText = "";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.RenderNotebook = {
    renderView: function (container, nav) {
      function draw() {
        var edital = (window.CADERNO_DATA && window.CADERNO_DATA.edital) || [];
        var allQ = window.CadernoState.getAllQuestions();
        var qByTopic = {};
        allQ.forEach(function (q) {
          qByTopic[q.topicId] = (qByTopic[q.topicId] || 0) + 1;
        });

        var totalTopics = 0;
        var studiedTopics = 0;
        var withContentCount = 0;
        edital.forEach(function (s) {
          s.topics.forEach(function (t) {
            totalTopics++;
            if (window.CadernoState.isTopicStudied(t.id)) studiedTopics++;
            if (window.CADERNO_DATA.topics && window.CADERNO_DATA.topics[t.id]) withContentCount++;
          });
        });

        var pct = totalTopics > 0 ? Math.round((studiedTopics / totalTopics) * 100) : 0;
        var query = searchText.trim().toLowerCase();

        var subjectPillsHtml =
          '<button type="button" class="nb-filter-pill' + (activeSubject === "all" ? " active" : "") + '" data-nb-subj="all">Todas as matérias</button>' +
          edital.map(function (s) {
            return '<button type="button" class="nb-filter-pill' + (activeSubject === s.id ? " active" : "") + '" data-nb-subj="' + esc(s.id) + '">' +
              '<span class="subject-dot" style="background:' + esc(s.accent) + '"></span>' +
              esc(s.shortName) +
              "</button>";
          }).join("");

        var visibleSubjects = edital.filter(function (s) {
          return activeSubject === "all" || s.id === activeSubject;
        });

        var cardsHtml = visibleSubjects.map(function (s) {
          var sStudied = 0;
          s.topics.forEach(function (t) {
            if (window.CadernoState.isTopicStudied(t.id)) sStudied++;
          });
          var sPct = s.topics.length > 0 ? Math.round((sStudied / s.topics.length) * 100) : 0;

          var filteredTopics = s.topics.filter(function (t) {
            var isSt = window.CadernoState.isTopicStudied(t.id);
            if (statusFilter === "studied" && !isSt) return false;
            if (statusFilter === "pending" && isSt) return false;
            if (query) {
              var matchTitle = t.title.toLowerCase().indexOf(query) !== -1;
              var matchGroup = (t.group || "").toLowerCase().indexOf(query) !== -1;
              var matchSubj = s.name.toLowerCase().indexOf(query) !== -1;
              if (!matchTitle && !matchGroup && !matchSubj) return false;
            }
            return true;
          });

          if (filteredTopics.length === 0) return "";

          var topicsHtml = filteredTopics.map(function (t) {
            var isSt = window.CadernoState.isTopicStudied(t.id);
            var hasSummary = Boolean(window.CADERNO_DATA.topics && window.CADERNO_DATA.topics[t.id]);
            var hasCustom = Boolean(window.CadernoState.getSummaryOverride(t.id));
            var qCount = qByTopic[t.id] || 0;
            var metaParts = [t.group];
            if (hasCustom) metaParts.push("Editado");
            else if (hasSummary) metaParts.push("Resumo + Mapa");
            if (qCount > 0) metaParts.push(qCount + "q");

            return (
              '<button type="button" class="nb-topic-item' + (isSt ? " is-studied" : "") + '" data-open-subj="' + esc(s.id) + '" data-open-topic="' + esc(t.id) + '">' +
              '<span class="nb-topic-check" aria-hidden="true">' + (isSt ? "✓" : "•") + "</span>" +
              '<span class="nb-topic-info">' +
              '<span class="nb-topic-name">' + esc(t.title) + "</span>" +
              '<span class="nb-topic-meta">' + esc(metaParts.join(" • ")) + "</span>" +
              "</span>" +
              "</button>"
            );
          }).join("");

          return (
            '<article class="nb-subject-card">' +
            '<div class="nb-subject-header">' +
            '<div class="nb-subject-title-wrap">' +
            '<span class="subject-dot" style="background:' + esc(s.accent) + ';width:11px;height:11px"></span>' +
            "<h3>" + esc(s.name) + "</h3>" +
            "</div>" +
            '<span style="font-size:0.82rem;font-weight:800;color:var(--primary)">' + sStudied + "/" + s.topics.length + " estudados (" + sPct + "%)</span>" +
            "</div>" +
            '<p class="nb-subject-desc">' + esc(s.description) + "</p>" +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + sPct + "%;background:" + esc(s.accent) + '"></div></div>' +
            '<div class="nb-topics-grid">' + topicsHtml + "</div>" +
            "</article>"
          );
        }).join("");

        if (!cardsHtml) {
          cardsHtml =
            '<div class="empty-state">' +
            '<div class="empty-state-icon" aria-hidden="true">🔎</div>' +
            "<h2>Nenhum tópico encontrado</h2>" +
            "<p>Tente limpar a busca ou trocar o filtro de matéria/status.</p>" +
            "</div>";
        }

        container.innerHTML =
          '<div class="q-header">' +
          "<div>" +
          '<div class="topic-eyebrow">Estudo Ativo • Resumos Editáveis, Mapas Mentais &amp; Videoaulas</div>' +
          '<h2 class="topic-heading">Meu Caderno</h2>' +
          '<p class="topic-subtitle">Explore todos os tópicos do edital, personalize seus resumos e acompanhe o que já foi estudado.</p>' +
          "</div>" +
          "</div>" +
          '<div class="q-stats-grid">' +
          '<div class="q-stat-card"><div class="q-stat-label">Progresso</div><div class="q-stat-value acc">' + pct + "%</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Estudados</div><div class="q-stat-value ok">' + studiedTopics + "/" + totalTopics + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Com Resumo</div><div class="q-stat-value">' + withContentCount + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Matérias</div><div class="q-stat-value">' + edital.length + "</div></div>" +
          "</div>" +
          '<section class="nb-filter-card">' +
          '<div class="nb-search-row">' +
          '<input id="nb-search-input" type="search" class="search-input" value="' + esc(searchText) + '" placeholder="Buscar tópico, assunto ou matéria..." aria-label="Buscar tópico no Meu Caderno">' +
          '<div class="nb-pills-row">' +
          '<button type="button" class="nb-filter-pill' + (statusFilter === "all" ? " active" : "") + '" data-nb-status="all">Todos</button>' +
          '<button type="button" class="nb-filter-pill' + (statusFilter === "pending" ? " active" : "") + '" data-nb-status="pending">Pendentes</button>' +
          '<button type="button" class="nb-filter-pill' + (statusFilter === "studied" ? " active" : "") + '" data-nb-status="studied">Estudados</button>' +
          "</div>" +
          "</div>" +
          '<div class="nb-pills-row">' + subjectPillsHtml + "</div>" +
          "</section>" +
          '<div class="nb-subjects-stack">' + cardsHtml + "</div>";

        var searchEl = container.querySelector("#nb-search-input");
        if (searchEl) {
          searchEl.addEventListener("input", function (e) {
            searchText = e.target.value || "";
            draw();
            var nextEl = container.querySelector("#nb-search-input");
            if (nextEl) {
              nextEl.focus();
              nextEl.setSelectionRange(nextEl.value.length, nextEl.value.length);
            }
          });
        }

        container.querySelectorAll("[data-nb-subj]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeSubject = btn.getAttribute("data-nb-subj");
            draw();
          });
        });

        container.querySelectorAll("[data-nb-status]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            statusFilter = btn.getAttribute("data-nb-status");
            draw();
          });
        });

        container.querySelectorAll("[data-open-topic]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (nav && nav.openTopic) {
              nav.openTopic(btn.getAttribute("data-open-subj"), btn.getAttribute("data-open-topic"));
            }
          });
        });
      }

      draw();
    }
  };
})();
