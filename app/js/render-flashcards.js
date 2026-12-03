(function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(raw) {
    var u = String(raw || "").trim();
    if (!u) return "";
    if (/^https?:\/\//i.test(u)) return u;
    return "https://" + u;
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

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  window.RenderFlashcards = {
    renderView: function (container, onStateChanged) {
      var filters = { subjectId: "all", status: "all" };
      var showCreator = false;
      var creatorMode = "single"; // "single" | "batch"
      var editingCardId = null;
      var formState = {
        subjectId: "direito",
        topicId: "dir-cf88",
        front: "",
        back: "",
        source: "",
        sourceUrl: ""
      };
      var creatorMsg = "";
      var creatorMsgKind = "";
      var currentIndex = 0;
      var isFlipped = false;
      var shuffledIds = null;

      function resetForm() {
        editingCardId = null;
        formState.front = "";
        formState.back = "";
        formState.source = "";
        formState.sourceUrl = "";
      }

      function getFilteredCards() {
        var all = window.CadernoState.getAllFlashcards();
        var filtered = all.filter(function (c) {
          if (filters.subjectId !== "all" && c.subjectId !== filters.subjectId) return false;
          var st = window.CadernoState.getFlashcardStatus(c.id);
          if (filters.status === "pending" && st === "mastered") return false;
          if (filters.status === "review" && st !== "review") return false;
          if (filters.status === "mastered" && st !== "mastered") return false;
          return true;
        });

        if (shuffledIds) {
          var orderMap = {};
          shuffledIds.forEach(function (id, idx) { orderMap[id] = idx; });
          filtered.sort(function (a, b) {
            return (orderMap[a.id] != null ? orderMap[a.id] : 9999) - (orderMap[b.id] != null ? orderMap[b.id] : 9999);
          });
        }
        return filtered;
      }

      function renderSourceHTML(card) {
        var src = String(card.source || "").trim();
        var url = safeUrl(card.sourceUrl);
        if (!src && !url) return "";
        var inner = "";
        if (url) {
          inner = '<a class="fc-source-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(src || "Abrir fonte / referência") + "</a>";
        } else {
          inner = "<span>📚 Fonte: " + esc(src) + "</span>";
        }
        return '<div class="fc-source-bar">' + inner + "</div>";
      }

      function renderCreatorHTML() {
        var subjOpts = window.CADERNO_DATA.edital.map(function (s) {
          return '<option value="' + esc(s.id) + '"' + (formState.subjectId === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>";
        }).join("");

        var topics = getTopicsForSubject(formState.subjectId);
        if (!topics.some(function (t) { return t.id === formState.topicId; }) && topics.length > 0) {
          formState.topicId = topics[0].id;
        }
        var topicOpts = topics.map(function (t) {
          return '<option value="' + esc(t.id) + '"' + (formState.topicId === t.id ? " selected" : "") + ">" + esc(t.title) + "</option>";
        }).join("");

        var msgHtml = creatorMsg ? '<div class="imp-alert ' + creatorMsgKind + '">' + esc(creatorMsg) + "</div>" : "";
        var isEditing = Boolean(editingCardId);

        var bodyHtml = creatorMode === "single" || isEditing
          ? '<div class="q-filter-field"><label>Frente (Pergunta / Artigo / Conceito)</label><textarea id="fc-front-in" class="imp-textarea" rows="2" placeholder="Ex.: Prazo da autoridade policial para remeter medidas protetivas na Lei Maria da Penha?">' + esc(formState.front) + "</textarea></div>" +
            '<div class="q-filter-field"><label>Verso (Resposta direta / Bizu)</label><textarea id="fc-back-in" class="imp-textarea" rows="3" placeholder="Ex.: 48 horas (art. 12, III, Lei 11.340/06).">' + esc(formState.back) + "</textarea></div>" +
            '<div class="imp-row-3">' +
            '<div class="q-filter-field"><label>Fonte / Artigo (opcional)</label><input id="fc-source-in" class="search-input" value="' + esc(formState.source) + '" placeholder="Ex.: Lei 11.340/06, Art. 12, III"></div>' +
            '<div class="q-filter-field"><label>Link de referência (opcional)</label><input id="fc-url-in" class="search-input" type="url" value="' + esc(formState.sourceUrl) + '" placeholder="https://www.planalto.gov.br/..."></div>' +
            "</div>" +
            '<div class="imp-actions">' +
            '<button id="btn-save-fc" class="btn-primary" type="button">' + (isEditing ? "💾 Salvar Alterações" : "✓ Salvar Flashcard") + "</button>" +
            (isEditing ? '<button id="btn-cancel-edit-fc" class="btn-outline" type="button">Cancelar</button>' : "") +
            "</div>"
          : '<div class="imp-prompt-bar">' +
            '<span>Cole 1 card por linha: <code>Frente | Verso | Fonte (opcional) | Link (opcional)</code> ou <strong>JSON</strong>.</span>' +
            '<button id="btn-copy-fc-prompt" class="btn-outline" type="button">📋 Copiar Prompt p/ Gemini</button>' +
            "</div>" +
            '<textarea id="fc-batch-in" class="imp-textarea" rows="6" placeholder="Art. 244 CPP — Busca pessoal sem mandado? | Prisão, fundada suspeita ou busca domiciliar. | CPP Art. 244 | https://www.planalto.gov.br/..."></textarea>' +
            '<div class="imp-actions"><button id="btn-import-fc-batch" class="btn-primary" type="button">⚡ Importar Flashcards</button></div>';

        var tabsHtml = isEditing
          ? '<div class="imp-tabs"><span class="imp-tab active">✏️ Editando Flashcard</span></div>'
          : '<div class="imp-tabs">' +
            '<button type="button" class="imp-tab ' + (creatorMode === "single" ? "active" : "") + '" data-fc-mode="single">➕ Novo Flashcard</button>' +
            '<button type="button" class="imp-tab ' + (creatorMode === "batch" ? "active" : "") + '" data-fc-mode="batch">⚡ Importar em Lote (Gemini)</button>' +
            "</div>";

        return (
          '<div class="imp-box">' +
          tabsHtml +
          msgHtml +
          '<div class="imp-row-3">' +
          '<div class="q-filter-field"><label>Matéria</label><select id="fc-subj" class="q-select">' + subjOpts + "</select></div>" +
          '<div class="q-filter-field"><label>Assunto</label><select id="fc-topic" class="q-select">' + topicOpts + "</select></div>" +
          "</div>" +
          bodyHtml +
          "</div>"
        );
      }

      function renderAll() {
        var all = window.CadernoState.getAllFlashcards();
        var masteredCount = 0;
        var reviewCount = 0;
        all.forEach(function (c) {
          var st = window.CadernoState.getFlashcardStatus(c.id);
          if (st === "mastered") masteredCount++;
          else if (st === "review") reviewCount++;
        });

        var cards = getFilteredCards();
        if (currentIndex >= cards.length) currentIndex = Math.max(0, cards.length - 1);

        var subjectOptions = '<option value="all">Todas as matérias</option>' +
          window.CADERNO_DATA.edital.map(function (s) {
            return '<option value="' + esc(s.id) + '"' + (filters.subjectId === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>";
          }).join("");

        var stageHtml = "";
        if (cards.length === 0) {
          stageHtml =
            '<div class="empty-state">' +
            '<div class="empty-state-icon" aria-hidden="true">🃏</div>' +
            "<h2>Nenhum flashcard neste filtro</h2>" +
            "<p>Altere os filtros acima ou clique em <strong>+ Novo / Importar</strong> para criar cards desta matéria.</p>" +
            '<button id="btn-fc-clear" class="btn-primary" type="button">Mostrar todos</button>' +
            "</div>";
        } else {
          var card = cards[currentIndex];
          var status = window.CadernoState.getFlashcardStatus(card.id);
          var statusLabel = status === "mastered" ? "✓ Dominado" : (status === "review" ? "🔁 Para revisar" : "Novo");
          var cardActions =
            '<span class="fc-face-actions">' +
            '<button class="q-delete-btn" type="button" data-edit-fc="1" title="Editar flashcard">✏️</button>' +
            (card.isCustom ? '<button class="q-delete-btn" type="button" data-del-fc="1" title="Excluir flashcard">🗑️</button>' : "") +
            "</span>";

          stageHtml =
            '<div class="fc-stage">' +
            '<div class="fc-progress-bar-row">' +
            "<span>Card " + (currentIndex + 1) + " de " + cards.length + " • " + esc(findTopicTitle(card.topicId)) + "</span>" +
            '<span class="fc-status-tag ' + status + '">' + statusLabel + "</span>" +
            "</div>" +
            '<div id="fc-flip-card" class="fc-card-wrapper ' + (isFlipped ? "flipped" : "") + '" role="button" tabindex="0" aria-label="Virar flashcard">' +
            '<div class="fc-card-inner">' +
            '<div class="fc-face fc-face-front">' +
            '<div class="fc-face-top"><span>FRENTE • ' + esc(findSubjectName(card.subjectId)) + "</span>" + cardActions + "</div>" +
            '<div class="fc-face-content">' + esc(card.front) + "</div>" +
            '<div class="fc-face-hint">Clique no card para ver a resposta ↻</div>' +
            "</div>" +
            '<div class="fc-face fc-face-back">' +
            '<div class="fc-face-top"><span>VERSO • RESPOSTA &amp; BIZU</span>' + cardActions + "</div>" +
            '<div class="fc-face-content">' + esc(card.back) + "</div>" +
            "<div>" + renderSourceHTML(card) + '<div class="fc-face-hint" style="margin-top:6px">Avalie abaixo se já dominou ou quer rever</div></div>' +
            "</div>" +
            "</div>" +
            "</div>" +
            '<div class="fc-controls">' +
            '<div style="display:flex;gap:8px">' +
            '<button id="btn-fc-prev" class="btn-outline" type="button"' + (currentIndex === 0 ? " disabled" : "") + ">← Anterior</button>" +
            '<button id="btn-fc-next" class="btn-outline" type="button"' + (currentIndex >= cards.length - 1 ? " disabled" : "") + ">Próximo →</button>" +
            "</div>" +
            '<div class="fc-eval-group">' +
            '<button id="btn-fc-review" class="btn-review" type="button">🔁 Rever depois</button>' +
            '<button id="btn-fc-mastered" class="btn-mastered" type="button">✓ Dominei</button>' +
            "</div>" +
            "</div>" +
            "</div>";
        }

        container.innerHTML =
          '<div class="q-header">' +
          '<div>' +
          '<div class="topic-eyebrow">Memorização Ativa • Leis, Prazos &amp; Regras</div>' +
          '<h2 class="topic-heading">Flashcards</h2>' +
          '<p class="topic-subtitle">Ideal para artigos de Direito, prazos, exceções de Português e Regulamentos PMESP.</p>' +
          "</div>" +
          '<div class="q-header-btns">' +
          '<button id="btn-toggle-fc-creator" class="btn-primary" type="button">' + (showCreator ? "✕ Fechar" : "➕ Novo / Importar") + "</button>" +
          '<button id="btn-fc-shuffle" class="btn-outline" type="button">🔀 Embaralhar</button>' +
          "</div>" +
          "</div>" +
          (showCreator ? renderCreatorHTML() : "") +
          '<div class="q-stats-grid">' +
          '<div class="q-stat-card"><div class="q-stat-label">Total de Cards</div><div class="q-stat-value">' + all.length + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Dominados</div><div class="q-stat-value ok">' + masteredCount + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Para Revisar</div><div class="q-stat-value err">' + reviewCount + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Novos</div><div class="q-stat-value acc">' + (all.length - masteredCount - reviewCount) + "</div></div>" +
          "</div>" +
          '<div class="q-filters">' +
          '<div class="q-filter-field"><label for="fc-flt-subj">Matéria</label><select id="fc-flt-subj" class="q-select">' + subjectOptions + "</select></div>" +
          '<div class="q-filter-field"><label for="fc-flt-status">Status</label><select id="fc-flt-status" class="q-select">' +
          '<option value="all"' + (filters.status === "all" ? " selected" : "") + ">Todos</option>" +
          '<option value="pending"' + (filters.status === "pending" ? " selected" : "") + ">Ainda não dominados</option>" +
          '<option value="review"' + (filters.status === "review" ? " selected" : "") + ">Marcados para revisar</option>" +
          '<option value="mastered"' + (filters.status === "mastered" ? " selected" : "") + ">Dominados</option>" +
          "</select></div>" +
          "</div>" +
          stageHtml;

        // Bindings gerais
        container.querySelector("#btn-toggle-fc-creator").addEventListener("click", function () {
          showCreator = !showCreator;
          if (!showCreator) resetForm();
          creatorMsg = "";
          renderAll();
        });

        container.querySelector("#btn-fc-shuffle").addEventListener("click", function () {
          shuffledIds = shuffleArray(window.CadernoState.getAllFlashcards().map(function (c) { return c.id; }));
          currentIndex = 0;
          isFlipped = false;
          renderAll();
        });

        container.querySelector("#fc-flt-subj").addEventListener("change", function (e) {
          filters.subjectId = e.target.value;
          currentIndex = 0;
          isFlipped = false;
          renderAll();
        });

        container.querySelector("#fc-flt-status").addEventListener("change", function (e) {
          filters.status = e.target.value;
          currentIndex = 0;
          isFlipped = false;
          renderAll();
        });

        var clearBtn = container.querySelector("#btn-fc-clear");
        if (clearBtn) {
          clearBtn.addEventListener("click", function () {
            filters = { subjectId: "all", status: "all" };
            currentIndex = 0;
            isFlipped = false;
            renderAll();
          });
        }

        // Bindings do card ativo
        var flipEl = container.querySelector("#fc-flip-card");
        if (flipEl && cards.length > 0) {
          var activeCard = cards[currentIndex];

          flipEl.addEventListener("click", function (e) {
            if (e.target.closest("[data-del-fc]") || e.target.closest("[data-edit-fc]") || e.target.closest("a")) return;
            isFlipped = !isFlipped;
            flipEl.classList.toggle("flipped", isFlipped);
          });
          flipEl.addEventListener("keydown", function (e) {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              isFlipped = !isFlipped;
              flipEl.classList.toggle("flipped", isFlipped);
            }
          });

          flipEl.querySelectorAll("[data-edit-fc]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
              e.stopPropagation();
              editingCardId = activeCard.id;
              creatorMode = "single";
              showCreator = true;
              creatorMsg = "";
              formState = {
                subjectId: activeCard.subjectId,
                topicId: activeCard.topicId,
                front: activeCard.front || "",
                back: activeCard.back || "",
                source: activeCard.source || "",
                sourceUrl: activeCard.sourceUrl || ""
              };
              renderAll();
              window.scrollTo({ top: 0, behavior: "smooth" });
            });
          });

          flipEl.querySelectorAll("[data-del-fc]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
              e.stopPropagation();
              window.CadernoState.deleteCustomFlashcard(activeCard.id);
              isFlipped = false;
              renderAll();
              if (onStateChanged) onStateChanged();
            });
          });

          container.querySelector("#btn-fc-prev").addEventListener("click", function () {
            if (currentIndex > 0) { currentIndex--; isFlipped = false; renderAll(); }
          });

          container.querySelector("#btn-fc-next").addEventListener("click", function () {
            if (currentIndex < cards.length - 1) { currentIndex++; isFlipped = false; renderAll(); }
          });

          container.querySelector("#btn-fc-review").addEventListener("click", function () {
            window.CadernoState.setFlashcardStatus(activeCard.id, "review");
            if (currentIndex < cards.length - 1) currentIndex++;
            isFlipped = false;
            renderAll();
            if (onStateChanged) onStateChanged();
          });

          container.querySelector("#btn-fc-mastered").addEventListener("click", function () {
            window.CadernoState.setFlashcardStatus(activeCard.id, "mastered");
            if (currentIndex < cards.length - 1) currentIndex++;
            isFlipped = false;
            renderAll();
            if (onStateChanged) onStateChanged();
          });
        }

        // Bindings do criador / editor
        if (showCreator) {
          container.querySelectorAll("[data-fc-mode]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              creatorMode = btn.getAttribute("data-fc-mode");
              creatorMsg = "";
              renderAll();
            });
          });

          var captureInputs = function () {
            var f = container.querySelector("#fc-front-in");
            var b = container.querySelector("#fc-back-in");
            var s = container.querySelector("#fc-source-in");
            var u = container.querySelector("#fc-url-in");
            if (f) formState.front = f.value;
            if (b) formState.back = b.value;
            if (s) formState.source = s.value;
            if (u) formState.sourceUrl = u.value;
          };

          container.querySelector("#fc-subj").addEventListener("change", function (e) {
            captureInputs();
            formState.subjectId = e.target.value;
            var list = getTopicsForSubject(formState.subjectId);
            formState.topicId = list[0] ? list[0].id : "";
            renderAll();
          });
          container.querySelector("#fc-topic").addEventListener("change", function (e) {
            formState.topicId = e.target.value;
          });

          var cancelEditBtn = container.querySelector("#btn-cancel-edit-fc");
          if (cancelEditBtn) {
            cancelEditBtn.addEventListener("click", function () {
              resetForm();
              showCreator = false;
              creatorMsg = "";
              renderAll();
            });
          }

          var saveFc = container.querySelector("#btn-save-fc");
          if (saveFc) {
            saveFc.addEventListener("click", function () {
              captureInputs();
              if (!formState.front.trim() || !formState.back.trim()) {
                creatorMsg = "Preencha a frente e o verso do flashcard.";
                creatorMsgKind = "err";
                renderAll();
                return;
              }
              if (editingCardId) {
                window.CadernoState.updateFlashcard(editingCardId, formState);
                creatorMsg = "Flashcard atualizado com sucesso!";
                creatorMsgKind = "ok";
                resetForm();
              } else {
                window.CadernoState.addCustomFlashcards([formState]);
                creatorMsg = "Flashcard salvo com sucesso!";
                creatorMsgKind = "ok";
                resetForm();
              }
              renderAll();
              if (onStateChanged) onStateChanged();
            });
          }

          var copyFcPrompt = container.querySelector("#btn-copy-fc-prompt");
          if (copyFcPrompt) {
            copyFcPrompt.addEventListener("click", function () {
              var prompt = window.CadernoImporter.buildGeminiFlashcardPrompt(findSubjectName(formState.subjectId), findTopicTitle(formState.topicId));
              var showInBox = function () {
                creatorMsg = "Prompt colocado na caixa abaixo para você copiar e colar no Gemini.";
                creatorMsgKind = "ok";
                renderAll();
                var taAfter = container.querySelector("#fc-batch-in");
                if (taAfter) { taAfter.value = prompt; taAfter.select(); }
              };
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(prompt).then(function () {
                  creatorMsg = "Prompt copiado! Cole no Gemini e depois cole as linhas 'Frente | Verso' abaixo.";
                  creatorMsgKind = "ok";
                  renderAll();
                }).catch(showInBox);
              } else {
                showInBox();
              }
            });
          }

          var importFcBatch = container.querySelector("#btn-import-fc-batch");
          if (importFcBatch) {
            importFcBatch.addEventListener("click", function () {
              var raw = ((container.querySelector("#fc-batch-in") || {}).value || "").trim();
              try {
                var parsed = window.CadernoImporter.parseFlashcardsBatch(raw, { subjectId: formState.subjectId, topicId: formState.topicId });
                var count = window.CadernoState.addCustomFlashcards(parsed);
                creatorMsg = count + " flashcard(s) importado(s) com sucesso!";
                creatorMsgKind = "ok";
                renderAll();
                if (onStateChanged) onStateChanged();
              } catch (err) {
                creatorMsg = err.message || "Erro ao importar flashcards.";
                creatorMsgKind = "err";
                renderAll();
              }
            });
          }
        }
      }

      renderAll();
    }
  };
})();
