(function () {
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extractYouTubeId(url) {
    var raw = String(url || "").trim();
    if (!raw) return "";
    // Aceita ID direto de 11 caracteres ou qualquer formato de URL do YouTube
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
    var patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = raw.match(patterns[i]);
      if (m) return m[1];
    }
    return "";
  }

  function renderVideosTab(panel, topicId, onCountChanged) {
    var activeId = null;
    var formError = "";

    function draw() {
      var videos = window.CadernoState.getTopicVideos(topicId);
      if (videos.length > 0 && !videos.some(function (v) { return v.id === activeId; })) {
        activeId = videos[0].id;
      }
      var activeVideo = videos.find(function (v) { return v.id === activeId; }) || null;

      var errHtml = formError ? '<div class="imp-alert err">' + esc(formError) + "</div>" : "";

      var formHtml =
        '<div class="imp-box">' +
        '<div style="font-weight:800;font-size:0.9rem">➕ Adicionar Videoaula do YouTube</div>' +
        errHtml +
        '<div class="imp-row-3">' +
        '<div class="q-filter-field"><label for="vid-url-in">Link do YouTube</label><input id="vid-url-in" class="search-input" type="url" placeholder="https://www.youtube.com/watch?v=... ou youtu.be/..."></div>' +
        '<div class="q-filter-field"><label for="vid-title-in">Título da aula</label><input id="vid-title-in" class="search-input" placeholder="Ex.: Aula 01 — Revisão VUNESP"></div>' +
        '<div class="q-filter-field"><label for="vid-note-in">Anotação / Minuto (opcional)</label><input id="vid-note-in" class="search-input" placeholder="Ex.: Bizu de exceção aos 14:20"></div>' +
        "</div>" +
        '<div><button id="btn-add-video" class="btn-primary" type="button">🎬 Adicionar Videoaula</button></div>' +
        "</div>";

      var playerHtml = "";
      if (activeVideo) {
        var isFileProtocol = window.location.protocol === "file:";
        var embedUrl = "https://www.youtube.com/embed/" + encodeURIComponent(activeVideo.ytId) + "?rel=0";
        var watchUrl = "https://www.youtube.com/watch?v=" + encodeURIComponent(activeVideo.ytId);
        var fileWarnHtml = isFileProtocol
          ? '<div class="imp-alert err" style="margin-bottom:10px">⚠️ O YouTube bloqueia embed quando aberto direto por arquivo (<code>file://</code> — Erro 153). Para assistir aqui dentro, abra o caderno pelo <strong>abrir-caderno.sh</strong> (<code>http://localhost:8765</code>) ou use o botão <strong>↗ Abrir no YouTube</strong>.</div>'
          : "";
        playerHtml =
          fileWarnHtml +
          '<div class="video-player-card">' +
          '<div class="video-embed-wrap">' +
          '<iframe src="' + embedUrl + '" title="' + esc(activeVideo.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
          "</div>" +
          '<div class="video-player-meta">' +
          "<div>" +
          "<h3>" + esc(activeVideo.title) + "</h3>" +
          (activeVideo.note ? '<p class="video-player-note">📝 ' + esc(activeVideo.note) + "</p>" : "") +
          "</div>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button id="btn-active-vid-watched" class="studied-toggle ' + (activeVideo.watched ? "is-studied" : "") + '" type="button" style="padding:6px 12px;font-size:0.8rem">' + (activeVideo.watched ? "✓ Assistida" : "○ Marcar assistida") + "</button>" +
          '<a class="btn-outline" href="' + watchUrl + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">↗ Abrir no YouTube</a>' +
          "</div>" +
          "</div>" +
          "</div>";
      } else {
        playerHtml =
          '<div class="empty-state" style="margin:0">' +
          '<div class="empty-state-icon" aria-hidden="true">🎬</div>' +
          "<h2>Nenhuma videoaula neste tópico ainda</h2>" +
          "<p>Cole acima qualquer link do YouTube para assistir direto aqui dentro do seu caderno.</p>" +
          "</div>";
      }

      var listHtml = videos.length > 0
        ? '<div class="video-list">' + videos.map(function (v, idx) {
            return (
              '<div class="video-item ' + (v.id === activeId ? "active" : "") + '" data-play-vid="' + esc(v.id) + '">' +
              '<div class="video-item-info">' +
              '<span class="video-item-title">' + (v.watched ? "✓ " : "▶ ") + (idx + 1) + ". " + esc(v.title) + "</span>" +
              (v.note ? '<span class="video-item-sub">📝 ' + esc(v.note) + "</span>" : '<span class="video-item-sub">youtube.com/watch?v=' + esc(v.ytId) + "</span>") +
              "</div>" +
              '<div class="video-item-actions">' +
              '<button type="button" class="q-delete-btn" data-del-vid="' + esc(v.id) + '" title="Remover videoaula">🗑️</button>' +
              "</div>" +
              "</div>"
            );
          }).join("") + "</div>"
        : "";

      panel.innerHTML = '<div class="video-layout">' + formHtml + playerHtml + listHtml + "</div>";

      panel.querySelector("#btn-add-video").addEventListener("click", function () {
        var urlVal = (panel.querySelector("#vid-url-in") || {}).value || "";
        var titleVal = (panel.querySelector("#vid-title-in") || {}).value || "";
        var noteVal = (panel.querySelector("#vid-note-in") || {}).value || "";
        var ytId = extractYouTubeId(urlVal);
        if (!ytId) {
          formError = "Link do YouTube inválido. Cole uma URL como https://www.youtube.com/watch?v=... ou https://youtu.be/...";
          draw();
          return;
        }
        formError = "";
        var created = window.CadernoState.addTopicVideo(topicId, {
          title: titleVal || "Videoaula " + (videos.length + 1),
          url: urlVal,
          ytId: ytId,
          note: noteVal
        });
        activeId = created.id;
        draw();
        if (onCountChanged) onCountChanged();
      });

      var watchedBtn = panel.querySelector("#btn-active-vid-watched");
      if (watchedBtn && activeVideo) {
        watchedBtn.addEventListener("click", function () {
          window.CadernoState.toggleVideoWatched(topicId, activeVideo.id);
          draw();
        });
      }

      panel.querySelectorAll("[data-play-vid]").forEach(function (row) {
        row.addEventListener("click", function (e) {
          if (e.target.closest("[data-del-vid]")) return;
          activeId = row.getAttribute("data-play-vid");
          draw();
        });
      });

      panel.querySelectorAll("[data-del-vid]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var delId = btn.getAttribute("data-del-vid");
          window.CadernoState.deleteTopicVideo(topicId, delId);
          if (activeId === delId) activeId = null;
          draw();
          if (onCountChanged) onCountChanged();
        });
      });
    }

    draw();
  }

  function cloneSummary(src) {
    return {
      goldenKey: src.goldenKey || "",
      bancaFocus: {
        vunesp: (src.bancaFocus && src.bancaFocus.vunesp) || "",
        fgv: (src.bancaFocus && src.bancaFocus.fgv) || ""
      },
      sections: (src.sections || []).map(function (sec) {
        return {
          heading: sec.heading || "",
          items: (sec.items || []).map(function (it) {
            return { label: it.label || "", text: it.text || "" };
          })
        };
      }),
      extraNotes: src.extraNotes || ""
    };
  }

  function renderSummaryHTML(summary, isEdited) {
    var sectionsHtml = (summary.sections || []).map(function (sec) {
      var itemsHtml = (sec.items || []).map(function (item) {
        return (
          '<li class="summary-item">' +
          "<strong>" + esc(item.label) + "</strong>" +
          "<span>" + esc(item.text) + "</span>" +
          "</li>"
        );
      }).join("");
      return (
        '<section class="summary-section">' +
        "<h3>" + esc(sec.heading) + "</h3>" +
        '<ul class="summary-list">' + itemsHtml + "</ul>" +
        "</section>"
      );
    }).join("");

    var extraText = String(summary.extraNotes || "").trim();
    var bizuHtml =
      '<details class="bizu-collapsible">' +
      "<summary><span>💡 Meus Bizus &amp; Anotações Extras" + (extraText ? " (1 nota)" : " (vazio — clique em Editar para adicionar)") + "</span></summary>" +
      '<div class="bizu-collapsible-body">' +
      (extraText ? esc(extraText) : "Nenhum bizu extra salvo ainda. Clique em '✏️ Editar Resumo' acima para registrar suas dicas de aula, macetes ou correções.") +
      "</div>" +
      "</details>";

    return (
      '<div class="summary-toolbar">' +
      "<div>" + (isEdited ? '<span class="summary-edited-badge">✏️ Editado por você</span>' : "") + "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      (isEdited ? '<button id="btn-reset-summary" class="btn-outline" type="button">↺ Restaurar original</button>' : "") +
      '<button id="btn-edit-summary" class="btn-outline" type="button">✏️ Editar Resumo</button>' +
      "</div>" +
      "</div>" +
      '<details class="bizu-collapsible bizu-top-panel">' +
      "<summary><span>🔑 Chave de Ouro &amp; Foco das Bancas (VUNESP / FGV)</span></summary>" +
      '<div class="bizu-top-body">' +
      '<div class="golden-key-card">' +
      '<div class="golden-key-label">Chave de Ouro</div>' +
      '<p class="golden-key-text">' + esc(summary.goldenKey) + "</p>" +
      "</div>" +
      '<div class="banca-grid" style="margin-bottom:0">' +
      '<div class="banca-card"><span class="banca-tag vunesp">FOCO VUNESP</span><p>' + esc(summary.bancaFocus.vunesp) + "</p></div>" +
      '<div class="banca-card"><span class="banca-tag fgv">FOCO FGV</span><p>' + esc(summary.bancaFocus.fgv) + "</p></div>" +
      "</div>" +
      "</div>" +
      "</details>" +
      '<div class="summary-sections">' + sectionsHtml + "</div>" +
      bizuHtml
    );
  }

  function renderSummaryEditor(panel, topicId, baseSummary, draft, onDone) {
    function captureDraft() {
      var gk = panel.querySelector("#se-golden");
      var vu = panel.querySelector("#se-vunesp");
      var fg = panel.querySelector("#se-fgv");
      var ex = panel.querySelector("#se-extra");
      if (gk) draft.goldenKey = gk.value;
      if (vu) draft.bancaFocus.vunesp = vu.value;
      if (fg) draft.bancaFocus.fgv = fg.value;
      if (ex) draft.extraNotes = ex.value;

      panel.querySelectorAll("[data-sec-idx]").forEach(function (secEl) {
        var sIdx = Number(secEl.getAttribute("data-sec-idx"));
        if (!draft.sections[sIdx]) return;
        var hIn = secEl.querySelector("[data-sec-heading]");
        if (hIn) draft.sections[sIdx].heading = hIn.value;
        secEl.querySelectorAll("[data-item-idx]").forEach(function (itEl) {
          var iIdx = Number(itEl.getAttribute("data-item-idx"));
          if (!draft.sections[sIdx].items[iIdx]) return;
          var lIn = itEl.querySelector("[data-item-label]");
          var tIn = itEl.querySelector("[data-item-text]");
          if (lIn) draft.sections[sIdx].items[iIdx].label = lIn.value;
          if (tIn) draft.sections[sIdx].items[iIdx].text = tIn.value;
        });
      });
    }

    function drawEditor() {
      var sectionsHtml = draft.sections.map(function (sec, sIdx) {
        var itemsHtml = sec.items.map(function (it, iIdx) {
          return (
            '<div class="se-item-row" data-item-idx="' + iIdx + '">' +
            '<input class="search-input" data-item-label="1" value="' + esc(it.label) + '" placeholder="Título do ponto">' +
            '<textarea class="imp-textarea" rows="2" data-item-text="1" placeholder="Explicação / exemplo...">' + esc(it.text) + "</textarea>" +
            '<button type="button" class="q-delete-btn" data-del-item="' + sIdx + ":" + iIdx + '" title="Remover item">🗑️</button>' +
            "</div>"
          );
        }).join("");

        return (
          '<div class="se-section-box" data-sec-idx="' + sIdx + '">' +
          '<div class="se-section-head">' +
          '<input class="search-input" data-sec-heading="1" value="' + esc(sec.heading) + '" placeholder="Título da seção" style="font-weight:700">' +
          '<button type="button" class="q-delete-btn" data-del-sec="' + sIdx + '" title="Remover seção">🗑️</button>' +
          "</div>" +
          itemsHtml +
          '<div><button type="button" class="btn-outline" data-add-item="' + sIdx + '" style="font-size:0.78rem;padding:4px 10px">+ Adicionar ponto</button></div>' +
          "</div>"
        );
      }).join("");

      panel.innerHTML =
        '<div class="summary-editor">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
        '<strong style="font-size:1rem">✏️ Editando Resumo Rápido</strong>' +
        '<div style="display:flex;gap:8px">' +
        '<button id="btn-se-cancel" class="btn-outline" type="button">Cancelar</button>' +
        '<button id="btn-se-save" class="btn-primary" type="button">💾 Salvar Alterações</button>' +
        "</div>" +
        "</div>" +
        '<div class="q-filter-field"><label for="se-golden">Chave de Ouro</label><textarea id="se-golden" class="imp-textarea" rows="2">' + esc(draft.goldenKey) + "</textarea></div>" +
        '<div class="imp-row-3">' +
        '<div class="q-filter-field"><label for="se-vunesp">Foco VUNESP</label><textarea id="se-vunesp" class="imp-textarea" rows="2">' + esc(draft.bancaFocus.vunesp) + "</textarea></div>" +
        '<div class="q-filter-field"><label for="se-fgv">Foco FGV</label><textarea id="se-fgv" class="imp-textarea" rows="2">' + esc(draft.bancaFocus.fgv) + "</textarea></div>" +
        "</div>" +
        sectionsHtml +
        '<div><button id="btn-se-add-sec" class="btn-outline" type="button">+ Nova Seção</button></div>' +
        '<div class="q-filter-field"><label for="se-extra">💡 Meus Bizus &amp; Anotações Extras (aparece recolhível no resumo)</label><textarea id="se-extra" class="imp-textarea" rows="4" placeholder="Anote aqui seus macetes, dicas de vídeo-aula ou pegadinhas...">' + esc(draft.extraNotes) + "</textarea></div>" +
        "</div>";

      panel.querySelector("#btn-se-cancel").addEventListener("click", function () {
        onDone();
      });

      panel.querySelector("#btn-se-save").addEventListener("click", function () {
        captureDraft();
        window.CadernoState.saveSummaryOverride(topicId, draft);
        onDone();
      });

      panel.querySelector("#btn-se-add-sec").addEventListener("click", function () {
        captureDraft();
        draft.sections.push({ heading: "Nova Seção", items: [{ label: "", text: "" }] });
        drawEditor();
      });

      panel.querySelectorAll("[data-add-item]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          captureDraft();
          var sIdx = Number(btn.getAttribute("data-add-item"));
          draft.sections[sIdx].items.push({ label: "", text: "" });
          drawEditor();
        });
      });

      panel.querySelectorAll("[data-del-item]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          captureDraft();
          var parts = btn.getAttribute("data-del-item").split(":");
          draft.sections[Number(parts[0])].items.splice(Number(parts[1]), 1);
          drawEditor();
        });
      });

      panel.querySelectorAll("[data-del-sec]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          captureDraft();
          draft.sections.splice(Number(btn.getAttribute("data-del-sec")), 1);
          drawEditor();
        });
      });
    }

    drawEditor();
  }

  function renderMindMapHTML(mm) {
    var columnsHtml = mm.blocks.map(function (block) {
      var cardsHtml = block.cards.map(function (card) {
        var bulletsHtml = card.bullets.map(function (b) {
          return "<li>" + esc(b) + "</li>";
        }).join("");
        return (
          '<article class="mm-card color-' + esc(card.color || "blue") + '">' +
          '<div class="mm-card-badge">' + esc(card.badge) + "</div>" +
          '<div class="mm-card-body">' +
          '<div class="mm-card-heading">' + esc(card.heading) + "</div>" +
          '<ul class="mm-card-bullets">' + bulletsHtml + "</ul>" +
          "</div>" +
          "</article>"
        );
      }).join("");

      return (
        '<div class="mm-column">' +
        '<div class="mm-block-header">' + esc(block.section) + "</div>" +
        '<div class="mm-cards">' + cardsHtml + "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<div class="mindmap-toolbar">' +
      '<span class="mindmap-toolbar-hint">Layout otimizado para revisão rápida em tela e impressão em A4 paisagem.</span>' +
      '<button id="btn-print-mindmap" class="btn-primary" type="button">🖨️ Imprimir / Salvar PDF</button>' +
      "</div>" +
      '<div class="mm-sheet">' +
      '<div class="mm-header">' +
      '<div class="mm-title-box"><h2>' + esc(mm.title) + "</h2><span>" + esc(mm.subtitle) + "</span></div>" +
      '<div class="mm-golden-box">' + esc(mm.goldenKey) + "</div>" +
      "</div>" +
      '<div class="mm-columns">' + columnsHtml + "</div>" +
      "</div>"
    );
  }

  window.RenderStudy = {
    renderTopic: function (container, subject, topicMeta, activeTab, callbacks) {
      var content = window.CADERNO_DATA.topics[topicMeta.id];
      if (!content) {
        this.renderEmptyTopic(container, subject, topicMeta, callbacks);
        return;
      }

      var studied = window.CadernoState.isTopicStudied(topicMeta.id);
      var topicQuestions = window.CadernoState.getAllQuestions().filter(function (q) {
        return q.topicId === topicMeta.id;
      });
      var topicVideos = window.CadernoState.getTopicVideos(topicMeta.id);

      container.innerHTML =
        '<button id="btn-back-notebook" class="nb-back-btn" type="button">← Voltar para Meu Caderno</button>' +
        '<div class="topic-header">' +
        "<div>" +
        '<div class="topic-eyebrow">' + esc(subject.name) + " • " + esc(topicMeta.group) + "</div>" +
        '<h2 class="topic-heading">' + esc(content.title) + "</h2>" +
        '<p class="topic-subtitle">' + esc(content.subtitle) + "</p>" +
        "</div>" +
        '<button id="btn-toggle-studied" class="studied-toggle ' + (studied ? "is-studied" : "") + '" type="button">' +
        (studied ? "✓ Estudado" : "○ Marcar como estudado") +
        "</button>" +
        "</div>" +
        '<div class="tabs-bar" role="tablist" aria-label="Modos de estudo do tópico">' +
        '<button class="tab-btn ' + (activeTab === "summary" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "summary") + '" data-tab="summary" type="button">📖 Resumo Rápido</button>' +
        '<button class="tab-btn ' + (activeTab === "mindmap" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "mindmap") + '" data-tab="mindmap" type="button">🧠 Mapa Mental</button>' +
        '<button class="tab-btn ' + (activeTab === "quiz" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "quiz") + '" data-tab="quiz" type="button">📝 Questões (' + topicQuestions.length + ")</button>" +
        '<button class="tab-btn ' + (activeTab === "videos" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "videos") + '" data-tab="videos" type="button">🎬 Videoaulas (<span id="tab-vid-count">' + topicVideos.length + "</span>)</button>" +
        "</div>" +
        '<div id="topic-tab-panel" role="tabpanel"></div>';

      var panel = container.querySelector("#topic-tab-panel");

      function drawSummaryView() {
        var override = window.CadernoState.getSummaryOverride(topicMeta.id);
        var activeSummary = override ? cloneSummary(override) : cloneSummary(content.summary);
        panel.innerHTML = renderSummaryHTML(activeSummary, Boolean(override));

        var editBtn = panel.querySelector("#btn-edit-summary");
        if (editBtn) {
          editBtn.addEventListener("click", function () {
            renderSummaryEditor(panel, topicMeta.id, content.summary, cloneSummary(activeSummary), drawSummaryView);
          });
        }

        var resetBtn = panel.querySelector("#btn-reset-summary");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            window.CadernoState.resetSummaryOverride(topicMeta.id);
            drawSummaryView();
          });
        }
      }

      if (activeTab === "summary") {
        drawSummaryView();
      } else if (activeTab === "mindmap") {
        panel.innerHTML = renderMindMapHTML(content.mindmap);
        var printBtn = panel.querySelector("#btn-print-mindmap");
        if (printBtn) {
          printBtn.addEventListener("click", function () {
            window.print();
          });
        }
      } else if (activeTab === "quiz" && window.RenderQuiz) {
        window.RenderQuiz.renderTopicQuestions(panel, topicMeta.id, callbacks.onStateChanged);
      } else if (activeTab === "videos") {
        renderVideosTab(panel, topicMeta.id, function () {
          var countEl = container.querySelector("#tab-vid-count");
          if (countEl) countEl.textContent = String(window.CadernoState.getTopicVideos(topicMeta.id).length);
        });
      }

      var backBtn = container.querySelector("#btn-back-notebook");
      if (backBtn && callbacks && callbacks.onBackToNotebook) {
        backBtn.addEventListener("click", callbacks.onBackToNotebook);
      }

      var studiedBtn = container.querySelector("#btn-toggle-studied");
      if (studiedBtn) {
        studiedBtn.addEventListener("click", function () {
          window.CadernoState.toggleTopicStudied(topicMeta.id);
          if (callbacks.onStateChanged) callbacks.onStateChanged();
        });
      }

      var tabButtons = container.querySelectorAll(".tab-btn");
      tabButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (callbacks.onTabChange) callbacks.onTabChange(btn.getAttribute("data-tab"));
        });
      });
    },

    renderEmptyTopic: function (container, subject, topicMeta, callbacks) {
      var studied = window.CadernoState.isTopicStudied(topicMeta.id);
      var topicQuestions = window.CadernoState.getAllQuestions().filter(function (q) {
        return q.topicId === topicMeta.id;
      });

      container.innerHTML =
        '<button id="btn-back-notebook" class="nb-back-btn" type="button">← Voltar para Meu Caderno</button>' +
        '<div class="empty-state">' +
        '<div class="empty-state-icon" aria-hidden="true">🗂️</div>' +
        '<div class="topic-eyebrow" style="justify-content:center">' + esc(subject.name) + " • " + esc(topicMeta.group) + "</div>" +
        "<h2>" + esc(topicMeta.title) + "</h2>" +
        "<p>O <strong>Resumo Rápido</strong> e o <strong>Mapa Mental</strong> deste tópico ainda serão preenchidos — mas você já pode marcar como estudado" +
        (topicQuestions.length > 0 ? " e resolver as <strong>" + topicQuestions.length + " questão(ões)</strong> disponíveis abaixo!" : ".") +
        "</p>" +
        '<button id="btn-toggle-studied" class="studied-toggle ' + (studied ? "is-studied" : "") + '" type="button">' +
        (studied ? "✓ Estudado fora do app" : "○ Marcar como estudado") +
        "</button>" +
        "</div>" +
        (topicQuestions.length > 0 ? '<div id="draft-topic-questions" style="margin-top:24px"></div>' : "");

      var backBtn = container.querySelector("#btn-back-notebook");
      if (backBtn && callbacks && callbacks.onBackToNotebook) {
        backBtn.addEventListener("click", callbacks.onBackToNotebook);
      }

      var studiedBtn = container.querySelector("#btn-toggle-studied");
      if (studiedBtn) {
        studiedBtn.addEventListener("click", function () {
          window.CadernoState.toggleTopicStudied(topicMeta.id);
          if (callbacks.onStateChanged) callbacks.onStateChanged();
        });
      }

      var qBox = container.querySelector("#draft-topic-questions");
      if (qBox && window.RenderQuiz) {
        window.RenderQuiz.renderTopicQuestions(qBox, topicMeta.id, callbacks.onStateChanged);
      }
    }
  };
})();
