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

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function findSubjectName(subjectId) {
    var s = window.CADERNO_DATA.edital.find(function (item) { return item.id === subjectId; });
    return s ? s.name : subjectId;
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

  function buildSimuladoQuestions(config) {
    var all = window.CadernoState.getAllQuestions();
    if (config.subjectFilter !== "all") {
      all = all.filter(function (q) { return q.subjectId === config.subjectFilter; });
    }

    var sortPool = function (pool) {
      if (!config.prioritizeUnseen) return shuffle(pool);
      var unseenOrWrong = [];
      var correct = [];
      pool.forEach(function (q) {
        var ans = window.CadernoState.getAnswer(q.id);
        if (!ans || !ans.isCorrect) unseenOrWrong.push(q);
        else correct.push(q);
      });
      return shuffle(unseenOrWrong).concat(shuffle(correct));
    };

    var target = Math.min(config.count, all.length);
    if (config.mode === "random" || config.subjectFilter !== "all") {
      return sortPool(all).slice(0, target);
    }

    // Modo Equilibrado CFS: divide proporcionalmente entre 3 blocos:
    // Português (~1/3), Matemática + RL (~1/3), Direito + POP (~1/3)
    var b1 = sortPool(all.filter(function (q) { return q.subjectId === "portugues"; }));
    var b2 = sortPool(all.filter(function (q) { return q.subjectId === "matematica" || q.subjectId === "rl"; }));
    var b3 = sortPool(all.filter(function (q) { return q.subjectId === "direito" || q.subjectId === "pop"; }));

    var quota = Math.floor(target / 3);
    var picked = [];
    var used = {};

    function take(pool, n) {
      var taken = 0;
      for (var i = 0; i < pool.length && taken < n; i++) {
        if (!used[pool[i].id]) {
          used[pool[i].id] = true;
          picked.push(pool[i]);
          taken++;
        }
      }
    }

    take(b1, quota);
    take(b2, quota);
    take(b3, quota);

    // Completa eventual sobra com o restante embaralhado
    if (picked.length < target) {
      var rest = sortPool(all.filter(function (q) { return !used[q.id]; }));
      take(rest, target - picked.length);
    }

    // Ordena por bloco como na prova oficial (Português -> Matemática/RL -> Direito/POP)
    var order = { portugues: 1, matematica: 2, rl: 3, direito: 4, pop: 5 };
    picked.sort(function (a, b) {
      return (order[a.subjectId] || 9) - (order[b.subjectId] || 9);
    });
    return picked;
  }

  window.RenderSimulado = {
    renderView: function (container, onStateChanged) {
      var stage = "setup"; // "setup" | "running" | "results"
      var config = {
        count: 60,
        mode: "balanced",
        subjectFilter: "all",
        durationMin: 210, // 3h30 padrão CFS (0 = livre)
        prioritizeUnseen: true
      };

      var session = null;
      var timerId = null;
      var reviewFilter = "all"; // "all" | "wrong" | "correct" | "blank"

      function stopTimer() {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      }

      function startTimer() {
        stopTimer();
        timerId = setInterval(function () {
          if (!session || stage !== "running") { stopTimer(); return; }
          session.elapsedSec++;
          var disp = container.querySelector("#sim-timer-display");
          var box = container.querySelector("#sim-timer-box");
          if (config.durationMin > 0) {
            var remaining = Math.max(0, config.durationMin * 60 - session.elapsedSec);
            if (disp) disp.textContent = formatTime(remaining);
            if (box) box.classList.toggle("sim-timer-warn", remaining <= 600);
            if (remaining === 0) {
              finishSimulado();
            }
          } else {
            if (disp) disp.textContent = formatTime(session.elapsedSec);
          }
        }, 1000);
      }

      function finishSimulado() {
        stopTimer();
        if (!session) return;
        var correct = 0;
        var bySubject = {};

        session.questions.forEach(function (q, idx) {
          var sId = q.subjectId;
          if (!bySubject[sId]) bySubject[sId] = { correct: 0, total: 0 };
          bySubject[sId].total++;
          var chosen = session.answers[idx];
          if (chosen === q.correctIndex) {
            correct++;
            bySubject[sId].correct++;
          }
        });

        var total = session.questions.length;
        var accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

        session.result = {
          id: "sim-" + Date.now(),
          createdAt: new Date().toISOString(),
          total: total,
          correct: correct,
          wrong: Object.keys(session.answers).length - correct,
          blank: total - Object.keys(session.answers).length,
          accuracy: accuracy,
          elapsedSec: session.elapsedSec,
          mode: config.mode === "balanced" ? "Equilibrado CFS" : "Aleatório",
          bySubject: bySubject
        };

        window.CadernoState.addSimuladoResult(session.result);
        stage = "results";
        reviewFilter = "all";
        render();
        if (onStateChanged) onStateChanged();
      }

      function renderSetup() {
        stopTimer();
        var allQ = window.CadernoState.getAllQuestions();
        var history = window.CadernoState.getSimuladoHistory();

        var subjectOpts = '<option value="all">Todas as matérias (Prova Completa)</option>' +
          window.CADERNO_DATA.edital.map(function (s) {
            var cnt = allQ.filter(function (q) { return q.subjectId === s.id; }).length;
            return '<option value="' + esc(s.id) + '"' + (config.subjectFilter === s.id ? " selected" : "") + ">" + esc(s.name) + " (" + cnt + " q.)</option>";
          }).join("");

        var historyHtml = "";
        if (history.length > 0) {
          historyHtml =
            '<div class="sim-breakdown">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
            '<h3 style="margin:0">Histórico de Simulados (' + history.length + ")</h3>" +
            '<button id="btn-clear-sim-hist" class="btn-outline" type="button" style="font-size:0.78rem">🗑️ Limpar histórico</button>' +
            "</div>" +
            '<div class="sim-history-list">' +
            history.map(function (h) {
              var dt = new Date(h.createdAt);
              var dateStr = isNaN(dt.getTime()) ? "" : dt.toLocaleDateString("pt-BR") + " " + dt.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
              return (
                '<div class="sim-history-item">' +
                "<div><strong>" + esc(h.mode) + "</strong> • " + h.total + " questões <span style=\"color:var(--text-subtle)\">(" + esc(dateStr) + ")</span></div>" +
                '<div><strong>' + h.correct + "/" + h.total + " (" + h.accuracy + "%)</strong> • ⏱️ " + formatTime(h.elapsedSec) + "</div>" +
                "</div>"
              );
            }).join("") +
            "</div>" +
            "</div>";
        }

        container.innerHTML =
          '<div class="q-header">' +
          "<div>" +
          '<div class="topic-eyebrow">Treino de Prova Real • Sem Spoiler</div>' +
          '<h2 class="topic-heading">Modo Simulado CFS PMESP</h2>' +
          '<p class="topic-subtitle">Gere simulados cronometrados com cartão-resposta clicável e correção completa por matéria ao final. Banco atual: <strong>' + allQ.length + " questões</strong>.</p>" +
          "</div>" +
          "</div>" +
          '<div class="sim-setup-card">' +
          '<div class="sim-setup-grid">' +
          '<div class="q-filter-field"><label for="sim-count">Quantidade de questões</label><select id="sim-count" class="q-select">' +
          '<option value="60"' + (config.count === 60 ? " selected" : "") + ">60 questões (Prova Completa CFS)</option>" +
          '<option value="40"' + (config.count === 40 ? " selected" : "") + ">40 questões</option>" +
          '<option value="30"' + (config.count === 30 ? " selected" : "") + ">30 questões</option>" +
          '<option value="20"' + (config.count === 20 ? " selected" : "") + ">20 questões (Treino Rápido)</option>" +
          "</select></div>" +
          '<div class="q-filter-field"><label for="sim-mode">Distribuição</label><select id="sim-mode" class="q-select">' +
          '<option value="balanced"' + (config.mode === "balanced" ? " selected" : "") + ">Equilibrado CFS (Port. / Mat+RL / Dir+POP)</option>" +
          '<option value="random"' + (config.mode === "random" ? " selected" : "") + ">100% Aleatório</option>" +
          "</select></div>" +
          '<div class="q-filter-field"><label for="sim-subj">Matéria</label><select id="sim-subj" class="q-select">' + subjectOpts + "</select></div>" +
          '<div class="q-filter-field"><label for="sim-time">Tempo de Prova</label><select id="sim-time" class="q-select">' +
          '<option value="210"' + (config.durationMin === 210 ? " selected" : "") + ">3h30 (Regressivo)</option>" +
          '<option value="240"' + (config.durationMin === 240 ? " selected" : "") + ">4h00 (Regressivo)</option>" +
          '<option value="180"' + (config.durationMin === 180 ? " selected" : "") + ">3h00 (Regressivo)</option>" +
          '<option value="0"' + (config.durationMin === 0 ? " selected" : "") + ">Cronômetro Livre</option>" +
          "</select></div>" +
          "</div>" +
          '<label class="sim-check-row"><input id="sim-prioritize" type="checkbox"' + (config.prioritizeUnseen ? " checked" : "") + "> Priorizar questões ainda não resolvidas ou erradas anteriormente</label>" +
          '<div><button id="btn-start-simulado" class="btn-primary" type="button">🚀 Iniciar Simulado Agora</button></div>' +
          "</div>" +
          historyHtml;

        container.querySelector("#sim-count").addEventListener("change", function (e) { config.count = Number(e.target.value); });
        container.querySelector("#sim-mode").addEventListener("change", function (e) { config.mode = e.target.value; });
        container.querySelector("#sim-subj").addEventListener("change", function (e) { config.subjectFilter = e.target.value; });
        container.querySelector("#sim-time").addEventListener("change", function (e) { config.durationMin = Number(e.target.value); });
        container.querySelector("#sim-prioritize").addEventListener("change", function (e) { config.prioritizeUnseen = e.target.checked; });

        container.querySelector("#btn-start-simulado").addEventListener("click", function () {
          var qs = buildSimuladoQuestions(config);
          if (qs.length === 0) return;
          session = {
            questions: qs,
            answers: {},
            struck: {},
            flagged: {},
            currentIndex: 0,
            elapsedSec: 0,
            result: null
          };
          stage = "running";
          render();
          startTimer();
        });

        var clearHist = container.querySelector("#btn-clear-sim-hist");
        if (clearHist) {
          clearHist.addEventListener("click", function () {
            window.CadernoState.clearSimuladoHistory();
            renderSetup();
          });
        }
      }

      function renderRunning() {
        var qs = session.questions;
        var idx = session.currentIndex;
        var q = qs[idx];
        var chosen = session.answers[idx];
        var struckMap = session.struck[idx] || {};
        var isFlagged = Boolean(session.flagged[idx]);
        var answeredCount = Object.keys(session.answers).length;
        var displayTime = config.durationMin > 0
          ? formatTime(Math.max(0, config.durationMin * 60 - session.elapsedSec))
          : formatTime(session.elapsedSec);

        var optionsHtml = q.options.map(function (opt, oIdx) {
          var classes = ["q-option-btn"];
          if (struckMap[oIdx]) classes.push("struck");
          if (chosen === oIdx) classes.push("selected");
          return (
            '<div class="q-option-row">' +
            '<button class="q-strike-btn" type="button" data-sim-strike="' + oIdx + '" title="Riscar alternativa">✂</button>' +
            '<button class="' + classes.join(" ") + '" type="button" data-sim-opt="' + oIdx + '">' +
            '<span class="q-option-letter">' + LETTERS[oIdx] + "</span>" +
            "<span>" + formatRich(opt) + "</span>" +
            "</button>" +
            "</div>"
          );
        }).join("");

        var gridHtml = qs.map(function (_item, i) {
          var cls = ["sim-cell"];
          if (i === idx) cls.push("current");
          if (session.answers[i] !== undefined) cls.push("answered");
          if (session.flagged[i]) cls.push("flagged");
          return '<button type="button" class="' + cls.join(" ") + '" data-sim-jump="' + i + '">' + (i + 1) + "</button>";
        }).join("");

        container.innerHTML =
          '<div class="exam-toolbar">' +
          '<div class="exam-toolbar-group">' +
          "<strong>🎯 Simulado em Andamento</strong>" +
          '<span class="q-topic-pill">Questão ' + (idx + 1) + " de " + qs.length + "</span>" +
          '<span class="q-topic-pill">Respondidas: ' + answeredCount + "/" + qs.length + "</span>" +
          "</div>" +
          '<div class="exam-toolbar-group">' +
          '<div id="sim-timer-box" class="exam-timer-box">⏱️ <span id="sim-timer-display">' + displayTime + "</span></div>" +
          '<button id="btn-finish-sim" class="btn-primary" type="button">✓ Finalizar e Corrigir</button>' +
          "</div>" +
          "</div>" +
          '<div class="sim-workspace">' +
          '<article class="q-card">' +
          '<div class="q-card-meta">' +
          '<span class="q-code">QUESTÃO ' + String(idx + 1).padStart(2, "0") + "</span>" +
          '<span class="q-topic-pill">' + esc(findSubjectName(q.subjectId)) + " • " + esc(findTopicTitle(q.topicId)) + "</span>" +
          "</div>" +
          '<p class="q-statement">' + formatRich(q.statement) + "</p>" +
          '<div class="q-options">' + optionsHtml + "</div>" +
          '<div class="sim-q-footer">' +
          '<div style="display:flex;gap:8px">' +
          '<button id="btn-sim-prev" class="btn-outline" type="button"' + (idx === 0 ? " disabled" : "") + ">← Anterior</button>" +
          '<button id="btn-sim-next" class="btn-outline" type="button"' + (idx >= qs.length - 1 ? " disabled" : "") + ">Próxima →</button>" +
          "</div>" +
          '<button id="btn-sim-flag" class="btn-flag ' + (isFlagged ? "active" : "") + '" type="button">' + (isFlagged ? "🚩 Marcada p/ revisar" : "⚑ Marcar p/ revisar") + "</button>" +
          "</div>" +
          "</article>" +
          '<aside class="sim-nav-pane">' +
          "<h3>Cartão-Resposta</h3>" +
          '<div class="sim-grid">' + gridHtml + "</div>" +
          '<div class="sim-legend">' +
          '<span><i class="sim-legend-dot" style="background:var(--primary)"></i>Respondida</span>' +
          '<span><i class="sim-legend-dot" style="background:var(--warning)"></i>Revisar</span>' +
          '<span><i class="sim-legend-dot" style="background:var(--border-strong)"></i>Em branco</span>' +
          "</div>" +
          '<button id="btn-abort-sim" class="btn-outline" type="button" style="font-size:0.78rem;justify-content:center">✕ Cancelar simulado</button>' +
          "</aside>" +
          "</div>";

        container.querySelectorAll("[data-sim-opt]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var oIdx = Number(btn.getAttribute("data-sim-opt"));
            session.answers[idx] = oIdx;
            if (session.struck[idx]) delete session.struck[idx][oIdx];
            renderRunning();
          });
        });

        container.querySelectorAll("[data-sim-strike]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var oIdx = Number(btn.getAttribute("data-sim-strike"));
            session.struck[idx] = session.struck[idx] || {};
            session.struck[idx][oIdx] = !session.struck[idx][oIdx];
            if (session.struck[idx][oIdx] && session.answers[idx] === oIdx) delete session.answers[idx];
            renderRunning();
          });
        });

        container.querySelectorAll("[data-sim-jump]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            session.currentIndex = Number(btn.getAttribute("data-sim-jump"));
            renderRunning();
          });
        });

        container.querySelector("#btn-sim-prev").addEventListener("click", function () {
          if (session.currentIndex > 0) { session.currentIndex--; renderRunning(); }
        });
        container.querySelector("#btn-sim-next").addEventListener("click", function () {
          if (session.currentIndex < qs.length - 1) { session.currentIndex++; renderRunning(); }
        });
        container.querySelector("#btn-sim-flag").addEventListener("click", function () {
          session.flagged[idx] = !session.flagged[idx];
          renderRunning();
        });
        container.querySelector("#btn-finish-sim").addEventListener("click", finishSimulado);
        container.querySelector("#btn-abort-sim").addEventListener("click", function () {
          stopTimer();
          stage = "setup";
          render();
        });
      }

      function renderResults() {
        var r = session.result;
        var subjRowsHtml = Object.keys(r.bySubject).map(function (sId) {
          var item = r.bySubject[sId];
          var pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
          return (
            '<div class="sim-subj-row">' +
            '<div class="sim-subj-top"><span>' + esc(findSubjectName(sId)) + "</span><span>" + item.correct + "/" + item.total + " (" + pct + "%)</span></div>" +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            "</div>"
          );
        }).join("");

        var reviewListHtml = session.questions.map(function (q, idx) {
          var chosen = session.answers[idx];
          var isBlank = chosen === undefined;
          var isCorrect = chosen === q.correctIndex;

          if (reviewFilter === "wrong" && (isCorrect || isBlank)) return "";
          if (reviewFilter === "correct" && !isCorrect) return "";
          if (reviewFilter === "blank" && !isBlank) return "";

          var pill = isBlank
            ? '<span class="fc-status-tag new">Em branco</span>'
            : (isCorrect ? '<span class="q-status-pill correct">✓ Acertou</span>' : '<span class="q-status-pill wrong">✗ Errou</span>');

          var optsHtml = q.options.map(function (opt, oIdx) {
            var cls = ["q-option-btn"];
            if (oIdx === q.correctIndex) cls.push("is-correct");
            else if (oIdx === chosen && !isCorrect) cls.push("is-wrong");
            return (
              '<div class="q-option-row">' +
              '<button class="' + cls.join(" ") + '" type="button" disabled>' +
              '<span class="q-option-letter">' + LETTERS[oIdx] + "</span>" +
              "<span>" + formatRich(opt) + "</span>" +
              "</button>" +
              "</div>"
            );
          }).join("");

          var fbClass = isCorrect ? "correct" : "wrong";
          var fbTitle = isBlank
            ? "Deixada em branco — Gabarito oficial: " + LETTERS[q.correctIndex]
            : (isCorrect
                ? "Acertou! Gabarito: " + LETTERS[q.correctIndex]
                : "Você marcou " + LETTERS[chosen] + " — Gabarito oficial: " + LETTERS[q.correctIndex]);

          return (
            '<article class="q-card">' +
            '<div class="q-card-meta">' +
            '<span class="q-code">QUESTÃO ' + String(idx + 1).padStart(2, "0") + "</span>" +
            '<span class="q-topic-pill">' + esc(findSubjectName(q.subjectId)) + " • " + esc(findTopicTitle(q.topicId)) + "</span>" +
            pill +
            "</div>" +
            '<p class="q-statement">' + formatRich(q.statement) + "</p>" +
            '<div class="q-options">' + optsHtml + "</div>" +
            '<div class="q-feedback ' + fbClass + '"><span class="q-feedback-title">' + esc(fbTitle) + "</span>" + formatRich(q.explanation) + "</div>" +
            "</article>"
          );
        }).join("");

        container.innerHTML =
          '<div class="q-header">' +
          "<div>" +
          '<div class="topic-eyebrow">Resultado do Simulado • ' + esc(r.mode) + "</div>" +
          '<h2 class="topic-heading">Nota Final: ' + r.correct + "/" + r.total + " (" + r.accuracy + "%)</h2>" +
          '<p class="topic-subtitle">Tempo total: ' + formatTime(r.elapsedSec) + "</p>" +
          "</div>" +
          '<button id="btn-new-sim" class="btn-primary" type="button">↻ Novo Simulado</button>' +
          "</div>" +
          '<div class="q-stats-grid">' +
          '<div class="q-stat-card"><div class="q-stat-label">Acertos</div><div class="q-stat-value ok">' + r.correct + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Erros</div><div class="q-stat-value err">' + r.wrong + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Em Branco</div><div class="q-stat-value">' + r.blank + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Aproveitamento</div><div class="q-stat-value acc">' + r.accuracy + "%</div></div>" +
          "</div>" +
          '<div class="sim-breakdown"><h3>Desempenho por Matéria</h3><div class="sim-subj-rows">' + subjRowsHtml + "</div></div>" +
          '<div class="imp-tabs" style="margin-bottom:16px">' +
          '<button type="button" class="imp-tab ' + (reviewFilter === "all" ? "active" : "") + '" data-rev-flt="all">Todas (' + r.total + ")</button>" +
          '<button type="button" class="imp-tab ' + (reviewFilter === "wrong" ? "active" : "") + '" data-rev-flt="wrong">Erradas (' + r.wrong + ")</button>" +
          '<button type="button" class="imp-tab ' + (reviewFilter === "blank" ? "active" : "") + '" data-rev-flt="blank">Em branco (' + r.blank + ")</button>" +
          '<button type="button" class="imp-tab ' + (reviewFilter === "correct" ? "active" : "") + '" data-rev-flt="correct">Certas (' + r.correct + ")</button>" +
          "</div>" +
          '<div class="q-list">' + (reviewListHtml || '<div class="empty-state"><h2>Nenhuma questão neste filtro</h2></div>') + "</div>";

        container.querySelector("#btn-new-sim").addEventListener("click", function () {
          stage = "setup";
          render();
        });
        container.querySelectorAll("[data-rev-flt]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            reviewFilter = btn.getAttribute("data-rev-flt");
            renderResults();
          });
        });
      }

      function render() {
        if (stage === "setup") renderSetup();
        else if (stage === "running") renderRunning();
        else renderResults();
      }

      render();
    }
  };
})();
