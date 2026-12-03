(function () {
  var LETTERS = ["A", "B", "C", "D", "E"];

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRich(str) {
    return esc(str)
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="q-hl">$1</strong>')
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function findTopicTitle(topicId) {
    var edital = window.CADERNO_DATA.edital;
    for (var i = 0; i < edital.length; i++) {
      for (var j = 0; j < edital[i].topics.length; j++) {
        if (edital[i].topics[j].id === topicId) return edital[i].topics[j].title;
      }
    }
    return topicId;
  }

  function findSubjectName(subjectId) {
    var s = window.CADERNO_DATA.edital.find(function (item) { return item.id === subjectId; });
    return s ? s.name : subjectId;
  }

  function getTopicsForSubject(subjectId) {
    var s = window.CADERNO_DATA.edital.find(function (item) { return item.id === subjectId; });
    return s ? s.topics : [];
  }

  function renderQuestionCard(q, onAnswered, onDeleted) {
    var card = document.createElement("article");
    card.className = "q-card";
    card.setAttribute("data-qid", q.id);

    var saved = window.CadernoState.getAnswer(q.id);
    var selectedIndex = saved ? saved.selectedIndex : null;
    var struckMap = {};
    var noteOpen = false;
    var noteJustSaved = false;

    function draw() {
      var answered = window.CadernoState.getAnswer(q.id);
      var existingNote = window.CadernoState.getQuestionNote(q.id);
      var bancaLower = String(q.banca || "").toLowerCase();
      var bancaClass = bancaLower === "fgv" ? "fgv" : (bancaLower === "simulado" || bancaLower === "custom" ? "simulado" : "vunesp");

      var statusHtml = "";
      if (answered) {
        statusHtml = answered.isCorrect
          ? '<span class="q-status-pill correct">✓ Acertou</span>'
          : '<span class="q-status-pill wrong">✗ Errou</span>';
      }

      var deleteHtml = q.isCustom
        ? '<button class="q-delete-btn" type="button" data-delete-q="1" title="Remover questão adicionada">🗑️</button>'
        : "";

      var optionsHtml = q.options.map(function (opt, idx) {
        var classes = ["q-option-btn"];
        if (struckMap[idx] && !answered) classes.push("struck");
        if (!answered && selectedIndex === idx) classes.push("selected");
        if (answered) {
          if (idx === q.correctIndex) classes.push("is-correct");
          else if (idx === answered.selectedIndex && !answered.isCorrect) classes.push("is-wrong");
        }
        return (
          '<div class="q-option-row">' +
          '<button class="q-strike-btn" type="button" data-strike="' + idx + '" title="Riscar / eliminar alternativa" aria-label="Riscar alternativa ' + LETTERS[idx] + '"' + (answered ? " disabled" : "") + ">✂</button>" +
          '<button class="' + classes.join(" ") + '" type="button" data-opt="' + idx + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="q-option-letter">' + LETTERS[idx] + "</span>" +
          "<span>" + formatRich(opt) + "</span>" +
          "</button>" +
          "</div>"
        );
      }).join("");

      var noteBtnHtml =
        '<button class="q-note-btn ' + (existingNote ? "has-note" : "") + '" type="button" data-toggle-note="1" title="' + (existingNote ? "Ver / editar minha anotação" : "Adicionar anotação (post-it)") + '" aria-label="Anotação da questão">' +
        '🗒️' + (existingNote ? '<span class="q-note-dot" aria-hidden="true"></span>' : "") +
        "</button>";

      var actionsHtml = (answered
        ? '<button class="btn-outline" type="button" data-retry="1">↻ Refazer esta questão</button>'
        : '<button class="btn-primary" type="button" data-submit="1"' + (selectedIndex === null ? " disabled" : "") + ">Responder</button>") +
        noteBtnHtml;

      var noteBoxHtml = noteOpen
        ? '<div class="q-note-box">' +
          '<div class="q-note-box-head"><span>📝 Minha Anotação nesta questão</span>' + (noteJustSaved ? '<span class="q-note-saved-hint">✓ Salvo!</span>' : "") + "</div>" +
          '<textarea class="imp-textarea" rows="3" data-note-input="1" placeholder="Ex.: Vocativo = chamamento (falar direto com alguém), sempre isolado por vírgula!">' + esc(existingNote) + "</textarea>" +
          '<div style="display:flex;gap:8px;justify-content:flex-end">' +
          (existingNote ? '<button class="btn-outline" type="button" data-clear-note="1" style="font-size:0.78rem;padding:5px 10px">🗑️ Apagar</button>' : "") +
          '<button class="btn-primary" type="button" data-save-note="1" style="font-size:0.78rem;padding:5px 12px">💾 Salvar nota</button>' +
          "</div>" +
          "</div>"
        : "";

      var feedbackHtml = "";
      if (answered) {
        var fbClass = answered.isCorrect ? "correct" : "wrong";
        var fbTitle = answered.isCorrect
          ? "Parabéns! Gabarito: " + LETTERS[q.correctIndex]
          : "Você marcou " + LETTERS[answered.selectedIndex] + " — Gabarito oficial: " + LETTERS[q.correctIndex];
        feedbackHtml =
          '<div class="q-feedback ' + fbClass + '">' +
          '<span class="q-feedback-title">' + esc(fbTitle) + "</span>" +
          formatRich(q.explanation) +
          "</div>";
      }

      card.innerHTML =
        '<div class="q-card-meta">' +
        '<span class="q-code">#' + esc(q.id.toUpperCase()) + "</span>" +
        '<span class="banca-tag ' + bancaClass + '" style="margin:0">' + esc(q.banca) + "</span>" +
        '<span class="q-topic-pill">' + esc(findTopicTitle(q.topicId)) + "</span>" +
        statusHtml +
        deleteHtml +
        "</div>" +
        '<p class="q-statement">' + formatRich(q.statement) + "</p>" +
        '<div class="q-options">' + optionsHtml + "</div>" +
        '<div class="q-actions">' + actionsHtml + "</div>" +
        noteBoxHtml +
        feedbackHtml;

      card.querySelectorAll("[data-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectedIndex = Number(btn.getAttribute("data-opt"));
          delete struckMap[selectedIndex];
          draw();
        });
      });

      card.querySelectorAll("[data-strike]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-strike"));
          struckMap[idx] = !struckMap[idx];
          if (struckMap[idx] && selectedIndex === idx) selectedIndex = null;
          draw();
        });
      });

      var submitBtn = card.querySelector("[data-submit]");
      if (submitBtn) {
        submitBtn.addEventListener("click", function () {
          if (selectedIndex === null) return;
          var isCorrect = selectedIndex === q.correctIndex;
          window.CadernoState.recordAnswer(q.id, selectedIndex, isCorrect);
          draw();
          if (onAnswered) onAnswered();
        });
      }

      var retryBtn = card.querySelector("[data-retry]");
      if (retryBtn) {
        retryBtn.addEventListener("click", function () {
          window.CadernoState.clearAnswer(q.id);
          selectedIndex = null;
          struckMap = {};
          draw();
          if (onAnswered) onAnswered();
        });
      }

      var delBtn = card.querySelector("[data-delete-q]");
      if (delBtn) {
        delBtn.addEventListener("click", function () {
          window.CadernoState.deleteCustomQuestion(q.id);
          if (onDeleted) onDeleted();
        });
      }

      var toggleNoteBtn = card.querySelector("[data-toggle-note]");
      if (toggleNoteBtn) {
        toggleNoteBtn.addEventListener("click", function () {
          noteOpen = !noteOpen;
          noteJustSaved = false;
          draw();
        });
      }

      var saveNoteBtn = card.querySelector("[data-save-note]");
      if (saveNoteBtn) {
        saveNoteBtn.addEventListener("click", function () {
          var ta = card.querySelector("[data-note-input]");
          window.CadernoState.saveQuestionNote(q.id, ta ? ta.value : "");
          noteJustSaved = false;
          noteOpen = false;
          draw();
        });
      }

      var clearNoteBtn = card.querySelector("[data-clear-note]");
      if (clearNoteBtn) {
        clearNoteBtn.addEventListener("click", function () {
          window.CadernoState.saveQuestionNote(q.id, "");
          noteJustSaved = false;
          noteOpen = false;
          draw();
        });
      }
    }

    draw();
    return card;
  }

  function renderStatsHTML(questions) {
    var ids = questions.map(function (q) { return q.id; });
    var stats = window.CadernoState.getStats(ids);
    return (
      '<div class="q-stats-grid">' +
      '<div class="q-stat-card"><div class="q-stat-label">Questões</div><div class="q-stat-value">' + questions.length + "</div></div>" +
      '<div class="q-stat-card"><div class="q-stat-label">Resolvidas</div><div class="q-stat-value">' + stats.answered + "</div></div>" +
      '<div class="q-stat-card"><div class="q-stat-label">Acertos</div><div class="q-stat-value ok">' + stats.correct + "</div></div>" +
      '<div class="q-stat-card"><div class="q-stat-label">Erros</div><div class="q-stat-value err">' + stats.wrong + "</div></div>" +
      '<div class="q-stat-card"><div class="q-stat-label">Aproveitamento</div><div class="q-stat-value acc">' + stats.accuracy + "%</div></div>" +
      "</div>"
    );
  }

  function renderImportPanel(panelEl, onUpdated) {
    var activeMode = "batch"; // "single" | "batch" | "backup"
    var selectedSubject = window.CADERNO_DATA.edital[0].id;
    var selectedTopic = window.CADERNO_DATA.edital[0].topics[0].id;
    var selectedBanca = "VUNESP";
    var statusMsg = "";
    var statusKind = "";

    function drawPanel() {
      var subjectOpts = window.CADERNO_DATA.edital.map(function (s) {
        return '<option value="' + esc(s.id) + '"' + (selectedSubject === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>";
      }).join("");

      var topics = getTopicsForSubject(selectedSubject);
      if (!topics.some(function (t) { return t.id === selectedTopic; }) && topics.length > 0) {
        selectedTopic = topics[0].id;
      }
      var topicOpts = topics.map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (selectedTopic === t.id ? " selected" : "") + ">" + esc(t.title) + "</option>";
      }).join("");

      var metaSelectors =
        '<div class="imp-row-3">' +
        '<div class="q-filter-field"><label>Matéria</label><select id="imp-subject" class="q-select">' + subjectOpts + "</select></div>" +
        '<div class="q-filter-field"><label>Assunto</label><select id="imp-topic" class="q-select">' + topicOpts + "</select></div>" +
        '<div class="q-filter-field"><label>Banca</label><select id="imp-banca" class="q-select">' +
        '<option value="VUNESP"' + (selectedBanca === "VUNESP" ? " selected" : "") + ">VUNESP</option>" +
        '<option value="FGV"' + (selectedBanca === "FGV" ? " selected" : "") + ">FGV</option>" +
        '<option value="SIMULADO"' + (selectedBanca === "SIMULADO" ? " selected" : "") + ">SIMULADO</option>" +
        '<option value="CUSTOM"' + (selectedBanca === "CUSTOM" ? " selected" : "") + ">PRÓPRIA</option>" +
        "</select></div>" +
        "</div>";

      var bodyHtml = "";
      if (activeMode === "single") {
        bodyHtml =
          metaSelectors +
          '<div class="q-filter-field"><label>Enunciado</label><textarea id="sq-statement" class="imp-textarea" rows="3" placeholder="Cole aqui o enunciado da questão..."></textarea></div>' +
          '<div class="imp-alts-grid">' +
          '<input id="sq-opt-0" class="search-input" placeholder="Alternativa A">' +
          '<input id="sq-opt-1" class="search-input" placeholder="Alternativa B">' +
          '<input id="sq-opt-2" class="search-input" placeholder="Alternativa C">' +
          '<input id="sq-opt-3" class="search-input" placeholder="Alternativa D">' +
          '<input id="sq-opt-4" class="search-input" placeholder="Alternativa E (opcional)">' +
          '<div class="q-filter-field"><label>Gabarito</label><select id="sq-correct" class="q-select">' +
          '<option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option><option value="4">E</option>' +
          "</select></div>" +
          "</div>" +
          '<div class="q-filter-field"><label>Comentário / Resolução</label><textarea id="sq-explanation" class="imp-textarea" rows="2" placeholder="Por que a correta está certa e as demais erradas..."></textarea></div>' +
          '<div class="imp-actions"><button id="btn-save-single-q" class="btn-primary" type="button">✓ Salvar Questão</button></div>';
      } else if (activeMode === "batch") {
        bodyHtml =
          metaSelectors +
          '<div class="imp-prompt-bar">' +
          '<span>Aceita <strong>JSON</strong> ou <strong>Markdown estruturado do Gemini</strong> (mesmo formato do seu arquivo de 60 questões).</span>' +
          '<button id="btn-copy-prompt" class="btn-outline" type="button">📋 Copiar Prompt p/ Gemini</button>' +
          "</div>" +
          '<textarea id="batch-q-input" class="imp-textarea" rows="7" placeholder="Cole aqui o JSON ou Markdown retornado pelo Gemini..."></textarea>' +
          '<div class="imp-actions"><button id="btn-import-batch-q" class="btn-primary" type="button">⚡ Importar Questões em Lote</button></div>';
      } else {
        bodyHtml =
          '<p class="imp-backup-desc">Exporte todas as suas questões adicionadas, flashcards personalizados, tópicos estudados e histórico de acertos em um único arquivo <code>.json</code> para backup ou uso em outro dispositivo.</p>' +
          '<div class="imp-actions">' +
          '<button id="btn-export-backup" class="btn-primary" type="button">⬇️ Baixar Backup (.json)</button>' +
          '<label class="btn-outline" style="cursor:pointer">⬆️ Restaurar Backup (.json)<input id="file-import-backup" type="file" accept=".json,application/json" hidden></label>' +
          "</div>";
      }

      var msgHtml = statusMsg
        ? '<div class="imp-alert ' + statusKind + '">' + esc(statusMsg) + "</div>"
        : "";

      panelEl.innerHTML =
        '<div class="imp-box">' +
        '<div class="imp-tabs">' +
        '<button type="button" class="imp-tab ' + (activeMode === "batch" ? "active" : "") + '" data-imp-mode="batch">⚡ Importar em Lote (Gemini/JSON)</button>' +
        '<button type="button" class="imp-tab ' + (activeMode === "single" ? "active" : "") + '" data-imp-mode="single">➕ Nova Questão</button>' +
        '<button type="button" class="imp-tab ' + (activeMode === "backup" ? "active" : "") + '" data-imp-mode="backup">💾 Backup</button>' +
        "</div>" +
        msgHtml +
        bodyHtml +
        "</div>";

      panelEl.querySelectorAll("[data-imp-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeMode = btn.getAttribute("data-imp-mode");
          statusMsg = "";
          drawPanel();
        });
      });

      var subjSel = panelEl.querySelector("#imp-subject");
      var topicSel = panelEl.querySelector("#imp-topic");
      var bancaSel = panelEl.querySelector("#imp-banca");
      if (subjSel) {
        subjSel.addEventListener("change", function (e) {
          selectedSubject = e.target.value;
          var list = getTopicsForSubject(selectedSubject);
          selectedTopic = list[0] ? list[0].id : "";
          drawPanel();
        });
      }
      if (topicSel) {
        topicSel.addEventListener("change", function (e) { selectedTopic = e.target.value; });
      }
      if (bancaSel) {
        bancaSel.addEventListener("change", function (e) { selectedBanca = e.target.value; });
      }

      var copyBtn = panelEl.querySelector("#btn-copy-prompt");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var prompt = window.CadernoImporter.buildGeminiQuestionPrompt(
            findSubjectName(selectedSubject),
            findTopicTitle(selectedTopic),
            selectedBanca
          );
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(prompt).then(function () {
              statusMsg = "Prompt copiado! Cole no Gemini, copie o JSON gerado e cole abaixo.";
              statusKind = "ok";
              drawPanel();
            });
          } else {
            var ta = panelEl.querySelector("#batch-q-input");
            if (ta) ta.value = prompt;
            statusMsg = "Prompt colocado na caixa abaixo para você copiar.";
            statusKind = "ok";
          }
        });
      }

      var batchBtn = panelEl.querySelector("#btn-import-batch-q");
      if (batchBtn) {
        batchBtn.addEventListener("click", function () {
          var raw = (panelEl.querySelector("#batch-q-input") || {}).value || "";
          try {
            var parsed = window.CadernoImporter.parseQuestionsBatch(raw, {
              subjectId: selectedSubject,
              topicId: selectedTopic,
              banca: selectedBanca
            });
            var count = window.CadernoState.addCustomQuestions(parsed);
            statusMsg = count + " questão(ões) importada(s) com sucesso para o seu banco!";
            statusKind = "ok";
            drawPanel();
            if (onUpdated) onUpdated();
          } catch (err) {
            statusMsg = err.message || "Erro ao importar questões.";
            statusKind = "err";
            drawPanel();
          }
        });
      }

      var saveSingleBtn = panelEl.querySelector("#btn-save-single-q");
      if (saveSingleBtn) {
        saveSingleBtn.addEventListener("click", function () {
          var stmt = (panelEl.querySelector("#sq-statement") || {}).value.trim();
          var opts = [0, 1, 2, 3, 4]
            .map(function (i) { return ((panelEl.querySelector("#sq-opt-" + i) || {}).value || "").trim(); })
            .filter(Boolean);
          var cIdx = Number((panelEl.querySelector("#sq-correct") || {}).value || 0);
          var expl = ((panelEl.querySelector("#sq-explanation") || {}).value || "").trim();

          if (!stmt || opts.length < 2 || cIdx >= opts.length) {
            statusMsg = "Preencha o enunciado, pelo menos 2 alternativas e selecione um gabarito válido.";
            statusKind = "err";
            drawPanel();
            return;
          }
          window.CadernoState.addCustomQuestions([{
            subjectId: selectedSubject,
            topicId: selectedTopic,
            banca: selectedBanca,
            statement: stmt,
            options: opts,
            correctIndex: cIdx,
            explanation: expl || "Questão cadastrada manualmente."
          }]);
          statusMsg = "Questão adicionada com sucesso!";
          statusKind = "ok";
          drawPanel();
          if (onUpdated) onUpdated();
        });
      }

      var exportBtn = panelEl.querySelector("#btn-export-backup");
      if (exportBtn) {
        exportBtn.addEventListener("click", function () {
          var blob = new Blob([window.CadernoState.exportBackup()], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "caderno-cfs-pmesp-backup.json";
          a.click();
          URL.revokeObjectURL(url);
        });
      }

      var fileInput = panelEl.querySelector("#file-import-backup");
      if (fileInput) {
        fileInput.addEventListener("change", function (e) {
          var file = e.target.files && e.target.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function () {
            try {
              window.CadernoState.importBackup(String(reader.result || ""));
              statusMsg = "Backup restaurado com sucesso!";
              statusKind = "ok";
              drawPanel();
              if (onUpdated) onUpdated();
            } catch (err) {
              statusMsg = "Erro ao restaurar backup: " + err.message;
              statusKind = "err";
              drawPanel();
            }
          };
          reader.readAsText(file);
        });
      }
    }

    drawPanel();
  }

  window.RenderQuiz = {
    renderTopicQuestions: function (container, topicId, onStateChanged) {
      function renderAll() {
        var questions = window.CadernoState.getAllQuestions().filter(function (q) {
          return q.topicId === topicId;
        });

        container.innerHTML =
          '<div id="topic-q-stats">' + renderStatsHTML(questions) + "</div>" +
          '<div id="topic-q-list" class="q-list"></div>';

        var list = container.querySelector("#topic-q-list");
        questions.forEach(function (q) {
          list.appendChild(renderQuestionCard(q, function () {
            var statsBox = container.querySelector("#topic-q-stats");
            if (statsBox) statsBox.innerHTML = renderStatsHTML(questions);
            if (onStateChanged) onStateChanged();
          }, function () {
            renderAll();
            if (onStateChanged) onStateChanged();
          }));
        });
      }

      renderAll();
    },

    renderQuizView: function (container, onStateChanged) {
      var filters = { subjectId: "all", topicId: "all", banca: "all", status: "all" };
      var showImporter = false;
      var shuffledIds = null;

      function shuffleIds(list) {
        var copy = list.slice();
        for (var i = copy.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      function getFiltered(allQ) {
        var filtered = allQ.filter(function (q) {
          if (filters.subjectId !== "all" && q.subjectId !== filters.subjectId) return false;
          if (filters.topicId !== "all" && q.topicId !== filters.topicId) return false;
          if (filters.banca !== "all" && q.banca !== filters.banca) return false;
          var ans = window.CadernoState.getAnswer(q.id);
          if (filters.status === "unanswered" && ans) return false;
          if (filters.status === "correct" && (!ans || !ans.isCorrect)) return false;
          if (filters.status === "wrong" && (!ans || ans.isCorrect)) return false;
          return true;
        });

        if (shuffledIds) {
          var orderMap = {};
          shuffledIds.forEach(function (id, idx) { orderMap[id] = idx; });
          filtered.sort(function (a, b) {
            return (orderMap[a.id] != null ? orderMap[a.id] : 99999) - (orderMap[b.id] != null ? orderMap[b.id] : 99999);
          });
        }
        return filtered;
      }

      function renderAll() {
        var allQ = window.CadernoState.getAllQuestions();
        var filtered = getFiltered(allQ);

        var subjectOptions = '<option value="all">Todas as matérias</option>' +
          window.CADERNO_DATA.edital.map(function (s) {
            return '<option value="' + esc(s.id) + '"' + (filters.subjectId === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>";
          }).join("");

        var availableTopics = [];
        window.CADERNO_DATA.edital.forEach(function (s) {
          if (filters.subjectId === "all" || filters.subjectId === s.id) {
            s.topics.forEach(function (t) { availableTopics.push(t); });
          }
        });

        var topicOptions = '<option value="all">Todos os assuntos</option>' +
          availableTopics.map(function (t) {
            return '<option value="' + esc(t.id) + '"' + (filters.topicId === t.id ? " selected" : "") + ">" + esc(t.title) + "</option>";
          }).join("");

        container.innerHTML =
          '<div class="q-header">' +
          '<div>' +
          '<div class="topic-eyebrow">Treino Ativo • Padrão CFS PMESP</div>' +
          '<h2 class="topic-heading">Caderno de Questões</h2>' +
          '<p class="topic-subtitle">Filtre por matéria, assunto, banca ou status. Use ✂ para riscar alternativas eliminadas.</p>' +
          "</div>" +
          '<div class="q-header-btns">' +
          '<button id="btn-toggle-importer" class="btn-primary" type="button">' + (showImporter ? "✕ Fechar Importador" : "➕ Adicionar / Importar") + "</button>" +
          '<button id="btn-shuffle-q" class="btn-outline" type="button">🔀 Embaralhar</button>' +
          '<button id="btn-reset-stats" class="btn-outline" type="button">🗑️ Limpar histórico</button>' +
          "</div>" +
          "</div>" +
          '<div id="q-importer-host"></div>' +
          '<div id="global-q-stats">' + renderStatsHTML(allQ) + "</div>" +
          '<div class="q-filters">' +
          '<div class="q-filter-field"><label for="flt-subject">Matéria</label><select id="flt-subject" class="q-select">' + subjectOptions + "</select></div>" +
          '<div class="q-filter-field"><label for="flt-topic">Assunto</label><select id="flt-topic" class="q-select">' + topicOptions + "</select></div>" +
          '<div class="q-filter-field"><label for="flt-banca">Banca</label><select id="flt-banca" class="q-select">' +
          '<option value="all"' + (filters.banca === "all" ? " selected" : "") + ">Todas</option>" +
          '<option value="VUNESP"' + (filters.banca === "VUNESP" ? " selected" : "") + ">VUNESP</option>" +
          '<option value="FGV"' + (filters.banca === "FGV" ? " selected" : "") + ">FGV</option>" +
          '<option value="SIMULADO"' + (filters.banca === "SIMULADO" ? " selected" : "") + ">SIMULADO (Edital)</option>" +
          '<option value="CUSTOM"' + (filters.banca === "CUSTOM" ? " selected" : "") + ">PRÓPRIAS</option>" +
          "</select></div>" +
          '<div class="q-filter-field"><label for="flt-status">Status</label><select id="flt-status" class="q-select">' +
          '<option value="all"' + (filters.status === "all" ? " selected" : "") + ">Todas</option>" +
          '<option value="unanswered"' + (filters.status === "unanswered" ? " selected" : "") + ">Não resolvidas</option>" +
          '<option value="wrong"' + (filters.status === "wrong" ? " selected" : "") + ">Erradas (revisar)</option>" +
          '<option value="correct"' + (filters.status === "correct" ? " selected" : "") + ">Certas</option>" +
          "</select></div>" +
          "</div>" +
          '<div id="global-q-list" class="q-list"></div>';

        if (showImporter) {
          renderImportPanel(container.querySelector("#q-importer-host"), function () {
            renderAll();
            if (onStateChanged) onStateChanged();
          });
        }

        var list = container.querySelector("#global-q-list");
        if (filtered.length === 0) {
          list.innerHTML =
            '<div class="empty-state">' +
            '<div class="empty-state-icon" aria-hidden="true">🔍</div>' +
            "<h2>Nenhuma questão encontrada</h2>" +
            "<p>Nenhuma questão corresponde aos filtros selecionados no momento.</p>" +
            '<button id="btn-clear-filters" class="btn-primary" type="button">Limpar filtros</button>' +
            "</div>";
          var clearBtn = list.querySelector("#btn-clear-filters");
          if (clearBtn) {
            clearBtn.addEventListener("click", function () {
              filters = { subjectId: "all", topicId: "all", banca: "all", status: "all" };
              renderAll();
            });
          }
        } else {
          filtered.forEach(function (q) {
            list.appendChild(renderQuestionCard(q, function () {
              var statsBox = container.querySelector("#global-q-stats");
              if (statsBox) statsBox.innerHTML = renderStatsHTML(window.CadernoState.getAllQuestions());
              if (onStateChanged) onStateChanged();
            }, function () {
              renderAll();
              if (onStateChanged) onStateChanged();
            }));
          });
        }

        container.querySelector("#btn-toggle-importer").addEventListener("click", function () {
          showImporter = !showImporter;
          renderAll();
        });
        container.querySelector("#btn-shuffle-q").addEventListener("click", function () {
          shuffledIds = shuffleIds(window.CadernoState.getAllQuestions().map(function (q) { return q.id; }));
          renderAll();
        });
        container.querySelector("#flt-subject").addEventListener("change", function (e) {
          filters.subjectId = e.target.value;
          filters.topicId = "all";
          renderAll();
        });
        container.querySelector("#flt-topic").addEventListener("change", function (e) {
          filters.topicId = e.target.value;
          renderAll();
        });
        container.querySelector("#flt-banca").addEventListener("change", function (e) {
          filters.banca = e.target.value;
          renderAll();
        });
        container.querySelector("#flt-status").addEventListener("change", function (e) {
          filters.status = e.target.value;
          renderAll();
        });
        container.querySelector("#btn-reset-stats").addEventListener("click", function () {
          window.CadernoState.resetQuizStats();
          renderAll();
          if (onStateChanged) onStateChanged();
        });
      }

      renderAll();
    }
  };
})();
