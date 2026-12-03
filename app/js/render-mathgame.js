(function () {
  var OPS_META = [
    { id: "add", label: "➕ Adição", short: "+" },
    { id: "sub", label: "➖ Subtração", short: "−" },
    { id: "mul", label: "✖️ Multiplicação", short: "×" },
    { id: "div", label: "➗ Divisão", short: "÷" },
    { id: "sqrt", label: "√ Raiz Quadrada", short: "√" }
  ];

  var DIFF_LABELS = {
    easy: "Fácil",
    medium: "Médio",
    hard: "Difícil"
  };

  var config = {
    ops: { add: true, sub: true, mul: true, div: true, sqrt: true },
    difficulty: "easy",   // "easy" | "medium" | "hard"
    mode: "timed",        // "timed" (60s) | "free"
    inputMode: "type"     // "type" | "choices"
  };

  var session = null; // null | { active, finished, timeLeft, totalTime, score, correct, wrong, streak, maxStreak, current, choices, lastExpr, feedback, mistakes, isNewRecord }
  var timerId = null;

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getEnabledOps() {
    return OPS_META.filter(function (o) { return Boolean(config.ops[o.id]); }).map(function (o) { return o.id; });
  }

  function generateQuestion(diff, enabledOps, lastExpr) {
    var ops = enabledOps.length > 0 ? enabledOps : ["mul"];
    var attempt = 0;
    var q = null;

    while (attempt < 10) {
      attempt++;
      var op = ops[randInt(0, ops.length - 1)];
      var a, b, answer, expr, badge;

      if (op === "add") {
        badge = "Adição";
        if (diff === "easy") { a = randInt(3, 30); b = randInt(2, 25); }
        else if (diff === "medium") { a = randInt(15, 99); b = randInt(12, 89); }
        else { a = randInt(35, 250); b = randInt(25, 240); }
        answer = a + b;
        expr = a + " + " + b;
      } else if (op === "sub") {
        badge = "Subtração";
        if (diff === "easy") { a = randInt(10, 45); b = randInt(2, a - 1); }
        else if (diff === "medium") { a = randInt(25, 120); b = randInt(11, a - 5); }
        else { a = randInt(60, 320); b = randInt(25, a - 10); }
        answer = a - b;
        expr = a + " − " + b;
      } else if (op === "mul") {
        badge = "Multiplicação";
        if (diff === "easy") { a = randInt(2, 10); b = randInt(2, 10); }
        else if (diff === "medium") { a = randInt(3, 15); b = randInt(3, 12); }
        else { a = randInt(6, 25); b = randInt(4, 15); }
        answer = a * b;
        expr = a + " × " + b;
      } else if (op === "div") {
        badge = "Divisão Exata";
        if (diff === "easy") { b = randInt(2, 10); answer = randInt(2, 10); }
        else if (diff === "medium") { b = randInt(3, 12); answer = randInt(3, 15); }
        else { b = randInt(4, 16); answer = randInt(5, 22); }
        a = b * answer;
        expr = a + " ÷ " + b;
      } else {
        badge = "Raiz Quadrada";
        if (diff === "easy") { answer = randInt(2, 12); }
        else if (diff === "medium") { answer = randInt(3, 20); }
        else { answer = randInt(6, 30); }
        a = answer * answer;
        expr = "√" + a;
      }

      q = { op: op, badge: badge, expr: expr, answer: answer };
      if (expr !== lastExpr) break;
    }

    return q;
  }

  function buildChoices(answer, op) {
    var set = {};
    set[answer] = true;
    var list = [answer];
    var deltas = op === "sqrt"
      ? [-3, -2, -1, 1, 2, 3, 4, -4]
      : [-10, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 10, 12, -12];

    var guard = 0;
    while (list.length < 4 && guard < 40) {
      guard++;
      var d = deltas[randInt(0, deltas.length - 1)];
      var cand = answer + d;
      if (cand >= 0 && !set[cand]) {
        set[cand] = true;
        list.push(cand);
      }
    }
    while (list.length < 4) {
      var fallback = answer + list.length + 1;
      if (!set[fallback]) {
        set[fallback] = true;
        list.push(fallback);
      }
    }

    for (var i = list.length - 1; i > 0; i--) {
      var j = randInt(0, i);
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString("pt-BR") + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    } catch (_e) {
      return "";
    }
  }

  window.RenderMathGame = {
    renderView: function (container, onStateChanged) {
      clearTimer();

      function finishSession() {
        clearTimer();
        if (!session || session.finished) return;
        session.active = false;
        session.finished = true;

        var total = session.correct + session.wrong;
        var accuracy = total > 0 ? Math.round((session.correct / total) * 100) : 0;
        var prevStats = window.CadernoState.getMathGameStats();
        var isNewRecord = session.score > 0 && session.score > prevStats.bestScore;
        session.isNewRecord = isNewRecord;

        if (total > 0) {
          window.CadernoState.addMathGameRecord({
            mode: config.mode === "timed" ? "60s" : "Livre",
            difficulty: DIFF_LABELS[config.difficulty] || "Fácil",
            score: session.score,
            correct: session.correct,
            wrong: session.wrong,
            accuracy: accuracy,
            maxStreak: session.maxStreak
          });
          if (onStateChanged) onStateChanged();
        }
        draw();
      }

      function nextQuestion() {
        var q = generateQuestion(config.difficulty, getEnabledOps(), session.lastExpr);
        session.current = q;
        session.lastExpr = q.expr;
        session.choices = buildChoices(q.answer, q.op);
      }

      function startSession() {
        var enabled = getEnabledOps();
        if (enabled.length === 0) {
          config.ops.mul = true;
        }
        session = {
          active: true,
          finished: false,
          totalTime: 60,
          timeLeft: 60,
          score: 0,
          correct: 0,
          wrong: 0,
          streak: 0,
          maxStreak: 0,
          current: null,
          choices: [],
          lastExpr: "",
          feedback: null,
          mistakes: [],
          isNewRecord: false
        };
        nextQuestion();
        draw();

        if (config.mode === "timed") {
          clearTimer();
          timerId = setInterval(function () {
            if (!document.body.contains(container) || !session || !session.active) {
              clearTimer();
              return;
            }
            session.timeLeft--;
            if (session.timeLeft <= 0) {
              session.timeLeft = 0;
              finishSession();
              return;
            }
            var pill = container.querySelector("#mg-timer-pill");
            var fill = container.querySelector("#mg-timer-fill");
            if (pill) {
              pill.textContent = "⏱️ " + session.timeLeft + "s";
              pill.classList.toggle("warn", session.timeLeft <= 10);
            }
            if (fill) {
              fill.style.width = Math.round((session.timeLeft / session.totalTime) * 100) + "%";
              fill.classList.toggle("warn", session.timeLeft <= 10);
            }
          }, 1000);
        }
      }

      function submitAnswer(rawVal) {
        if (!session || !session.active || !session.current) return;
        var val = Number(String(rawVal).trim());
        if (String(rawVal).trim() === "" || isNaN(val)) return;

        var q = session.current;
        if (val === q.answer) {
          session.correct++;
          session.streak++;
          if (session.streak > session.maxStreak) session.maxStreak = session.streak;
          var bonus = session.streak >= 5 ? 2 : 1;
          session.score += 10 * bonus;
          session.feedback = {
            ok: true,
            text: "✅ " + q.expr + " = " + q.answer + (bonus > 1 ? " (+20 pts • Combo x2!)" : " (+10 pts)")
          };
        } else {
          session.wrong++;
          session.streak = 0;
          session.mistakes.unshift({
            expr: q.expr,
            given: val,
            expected: q.answer
          });
          if (session.mistakes.length > 15) session.mistakes.pop();
          session.feedback = {
            ok: false,
            text: "❌ " + q.expr + " = " + q.answer + " (você respondeu " + val + ")"
          };
        }

        nextQuestion();
        draw();
      }

      function draw() {
        var stats = window.CadernoState.getMathGameStats();

        var headerHtml =
          '<div class="q-header">' +
          "<div>" +
          '<div class="topic-eyebrow">Agilidade Mental • Sem Calculadora</div>' +
          '<h2 class="topic-heading">Jogo Rápido</h2>' +
          '<p class="topic-subtitle">Treine operações básicas, multiplicação, divisão exata e raiz quadrada para ganhar velocidade na prova.</p>' +
          "</div>" +
          "</div>" +
          '<div class="q-stats-grid">' +
          '<div class="q-stat-card"><div class="q-stat-label">Recorde</div><div class="q-stat-value acc">' + stats.bestScore + " pts</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Maior Combo</div><div class="q-stat-value ok">' + stats.bestStreak + "x</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Partidas</div><div class="q-stat-value">' + stats.gamesPlayed + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Acertos Totais</div><div class="q-stat-value ok">' + stats.totalCorrect + "</div></div>" +
          "</div>";

        // --- TELA DE JOGO ATIVO ---
        if (session && session.active) {
          var q = session.current;
          var pctTime = Math.round((session.timeLeft / session.totalTime) * 100);
          var warnCls = session.timeLeft <= 10 ? " warn" : "";

          var answerArea = config.inputMode === "choices"
            ? '<div class="mg-choices-grid">' +
              session.choices.map(function (c) {
                return '<button type="button" class="mg-choice-btn" data-mg-choice="' + c + '">' + c + "</button>";
              }).join("") +
              "</div>"
            : '<form id="mg-input-form" class="mg-input-form">' +
              '<input id="mg-answer-input" class="mg-answer-input" type="number" inputmode="numeric" autocomplete="off" placeholder="?" aria-label="Sua resposta">' +
              '<button type="submit" class="btn-primary" style="padding:12px 18px;font-size:0.95rem">Responder ↵</button>' +
              "</form>";

          var fbHtml = session.feedback
            ? '<div class="mg-feedback ' + (session.feedback.ok ? "ok" : "err") + '">' + esc(session.feedback.text) + "</div>"
            : '<div class="mg-feedback"></div>';

          container.innerHTML =
            headerHtml +
            '<section class="mg-arena-card">' +
            '<div class="mg-hud">' +
            '<div class="mg-hud-pills">' +
            (config.mode === "timed"
              ? '<span id="mg-timer-pill" class="mg-hud-pill timer' + warnCls + '">⏱️ ' + session.timeLeft + "s</span>"
              : '<span class="mg-hud-pill timer">🎯 Treino Livre</span>') +
            '<span class="mg-hud-pill">⭐ ' + session.score + " pts</span>" +
            '<span class="mg-hud-pill">✅ ' + session.correct + " • ❌ " + session.wrong + "</span>" +
            (session.streak >= 2 ? '<span class="mg-hud-pill combo">🔥 Combo ' + session.streak + "x</span>" : "") +
            "</div>" +
            '<button id="btn-mg-finish" type="button" class="btn-outline">Encerrar</button>' +
            "</div>" +
            (config.mode === "timed"
              ? '<div class="mg-timer-bar"><div id="mg-timer-fill" class="mg-timer-fill' + warnCls + '" style="width:' + pctTime + '%"></div></div>'
              : "") +
            '<div class="mg-prompt-box">' +
            '<div class="mg-op-badge">' + esc(q.badge) + " • " + esc(DIFF_LABELS[config.difficulty]) + "</div>" +
            '<div class="mg-expression">' + esc(q.expr) + " = ?</div>" +
            answerArea +
            fbHtml +
            "</div>" +
            "</section>";

          var finishBtn = container.querySelector("#btn-mg-finish");
          if (finishBtn) finishBtn.addEventListener("click", finishSession);

          var form = container.querySelector("#mg-input-form");
          var inputEl = container.querySelector("#mg-answer-input");
          if (inputEl) {
            inputEl.focus();
          }
          if (form) {
            form.addEventListener("submit", function (e) {
              e.preventDefault();
              if (inputEl) submitAnswer(inputEl.value);
            });
          }

          container.querySelectorAll("[data-mg-choice]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              submitAnswer(btn.getAttribute("data-mg-choice"));
            });
          });
          return;
        }

        // --- TELA DE RESULTADO ---
        if (session && session.finished) {
          var total = session.correct + session.wrong;
          var acc = total > 0 ? Math.round((session.correct / total) * 100) : 0;

          var mistakesHtml = session.mistakes.length > 0
            ? '<div class="mg-section-label">Contas para revisar (' + session.mistakes.length + ")</div>" +
              '<div class="mg-mistakes-list">' +
              session.mistakes.map(function (m) {
                return '<div class="mg-mistake-row">' +
                  "<strong>" + esc(m.expr) + " = " + m.expected + "</strong>" +
                  '<span style="color:var(--danger)">Você respondeu: ' + m.given + "</span>" +
                  "</div>";
              }).join("") +
              "</div>"
            : '<p style="text-align:center;color:var(--success);font-weight:700;margin:8px 0 16px">🎯 Nenhum erro nesta rodada!</p>';

          container.innerHTML =
            headerHtml +
            '<section class="mg-result-card">' +
            '<div class="mg-result-banner">' +
            "<h3>🏁 Rodada Concluída!</h3>" +
            '<p style="margin:0;color:var(--text-muted)">Modo ' + (config.mode === "timed" ? "Contra o Relógio (60s)" : "Treino Livre") + " • Nível " + esc(DIFF_LABELS[config.difficulty]) + "</p>" +
            (session.isNewRecord ? '<div class="mg-record-badge">🏆 Novo Recorde Pessoal!</div>' : "") +
            "</div>" +
            '<div class="q-stats-grid">' +
            '<div class="q-stat-card"><div class="q-stat-label">Pontuação</div><div class="q-stat-value acc">' + session.score + " pts</div></div>" +
            '<div class="q-stat-card"><div class="q-stat-label">Acertos</div><div class="q-stat-value ok">' + session.correct + "</div></div>" +
            '<div class="q-stat-card"><div class="q-stat-label">Erros</div><div class="q-stat-value err">' + session.wrong + "</div></div>" +
            '<div class="q-stat-card"><div class="q-stat-label">Aproveitamento</div><div class="q-stat-value">' + acc + "%</div></div>" +
            '<div class="q-stat-card"><div class="q-stat-label">Maior Combo</div><div class="q-stat-value ok">' + session.maxStreak + "x</div></div>" +
            "</div>" +
            mistakesHtml +
            '<div class="q-actions" style="justify-content:center">' +
            '<button id="btn-mg-again" type="button" class="btn-primary">🔄 Jogar Novamente</button>' +
            '<button id="btn-mg-back" type="button" class="btn-outline">⚙️ Mudar Configurações</button>' +
            "</div>" +
            "</section>";

          container.querySelector("#btn-mg-again").addEventListener("click", startSession);
          container.querySelector("#btn-mg-back").addEventListener("click", function () {
            session = null;
            draw();
          });
          return;
        }

        // --- TELA DE CONFIGURAÇÃO (SETUP) ---
        var opsHtml = OPS_META.map(function (op) {
          var active = Boolean(config.ops[op.id]);
          return '<label class="mg-chip' + (active ? " active" : "") + '">' +
            '<input type="checkbox" data-mg-op="' + op.id + '"' + (active ? " checked" : "") + ">" +
            "<span>" + esc(op.label) + "</span>" +
            "</label>";
        }).join("");

        var historyHtml = stats.history.length > 0
          ? '<section class="mg-history-card">' +
            '<div class="mg-section-label">Últimas Partidas</div>' +
            '<div class="mg-history-list">' +
            stats.history.slice(0, 8).map(function (h) {
              return '<div class="mg-history-row">' +
                "<div><strong>" + h.score + " pts</strong> • " + esc(h.mode) + " (" + esc(h.difficulty) + ")</div>" +
                '<div><span style="color:var(--success);font-weight:700">' + h.correct + "✓</span> / " +
                '<span style="color:var(--danger);font-weight:700">' + h.wrong + "✗</span> (" + h.accuracy + "%) • Combo " + h.maxStreak + "x</div>" +
                '<div style="color:var(--text-subtle);font-size:0.78rem">' + esc(formatDate(h.date)) + "</div>" +
                "</div>";
            }).join("") +
            "</div>" +
            "</section>"
          : "";

        container.innerHTML =
          headerHtml +
          '<section class="mg-setup-card">' +
          '<div class="mg-config-grid">' +
          '<div class="mg-config-block">' +
          '<div class="mg-section-label">1. Operações <span class="mg-section-hint">(marque uma ou mais)</span></div>' +
          '<div class="mg-ops-grid">' + opsHtml + "</div>" +
          "</div>" +
          '<div class="mg-config-block">' +
          '<div class="mg-section-label">2. Dificuldade</div>' +
          '<div class="mg-segmented">' +
          '<label class="mg-chip' + (config.difficulty === "easy" ? " active" : "") + '"><input type="radio" name="mg-diff" data-mg-diff="easy"' + (config.difficulty === "easy" ? " checked" : "") + "><span>Fácil</span></label>" +
          '<label class="mg-chip' + (config.difficulty === "medium" ? " active" : "") + '"><input type="radio" name="mg-diff" data-mg-diff="medium"' + (config.difficulty === "medium" ? " checked" : "") + "><span>Médio</span></label>" +
          '<label class="mg-chip' + (config.difficulty === "hard" ? " active" : "") + '"><input type="radio" name="mg-diff" data-mg-diff="hard"' + (config.difficulty === "hard" ? " checked" : "") + "><span>Difícil</span></label>" +
          "</div>" +
          "</div>" +
          '<div class="mg-config-block">' +
          '<div class="mg-section-label">3. Modo de Jogo</div>' +
          '<div class="mg-segmented">' +
          '<label class="mg-chip' + (config.mode === "timed" ? " active" : "") + '"><input type="radio" name="mg-mode" data-mg-mode="timed"' + (config.mode === "timed" ? " checked" : "") + "><span>⏱️ 60 segundos</span></label>" +
          '<label class="mg-chip' + (config.mode === "free" ? " active" : "") + '"><input type="radio" name="mg-mode" data-mg-mode="free"' + (config.mode === "free" ? " checked" : "") + "><span>🎯 Treino Livre</span></label>" +
          "</div>" +
          "</div>" +
          '<div class="mg-config-block">' +
          '<div class="mg-section-label">4. Forma de Responder</div>' +
          '<div class="mg-segmented">' +
          '<label class="mg-chip' + (config.inputMode === "type" ? " active" : "") + '"><input type="radio" name="mg-input" data-mg-input="type"' + (config.inputMode === "type" ? " checked" : "") + "><span>⌨️ Digitar</span></label>" +
          '<label class="mg-chip' + (config.inputMode === "choices" ? " active" : "") + '"><input type="radio" name="mg-input" data-mg-input="choices"' + (config.inputMode === "choices" ? " checked" : "") + "><span>🔘 4 Alternativas</span></label>" +
          "</div>" +
          "</div>" +
          "</div>" +
          '<div class="mg-start-row">' +
          '<span style="font-size:0.84rem;color:var(--text-muted)">Dica: acerte <strong>5 seguidas</strong> para ativar Combo x2 (+20 pts por acerto)!</span>' +
          '<button id="btn-mg-start" type="button" class="btn-primary" style="padding:10px 22px;font-size:0.95rem">▶ Começar Treino</button>' +
          "</div>" +
          "</section>" +
          historyHtml;

        container.querySelectorAll("input[data-mg-op]").forEach(function (inp) {
          inp.addEventListener("change", function () {
            var id = inp.getAttribute("data-mg-op");
            var enabledCount = getEnabledOps().length;
            if (!inp.checked && enabledCount <= 1) {
              inp.checked = true; // Mantém ao menos 1 operação marcada
              return;
            }
            config.ops[id] = inp.checked;
            draw();
          });
        });

        container.querySelectorAll("input[data-mg-diff]").forEach(function (inp) {
          inp.addEventListener("change", function () {
            config.difficulty = inp.getAttribute("data-mg-diff");
            draw();
          });
        });

        container.querySelectorAll("input[data-mg-mode]").forEach(function (inp) {
          inp.addEventListener("change", function () {
            config.mode = inp.getAttribute("data-mg-mode");
            draw();
          });
        });

        container.querySelectorAll("input[data-mg-input]").forEach(function (inp) {
          inp.addEventListener("change", function () {
            config.inputMode = inp.getAttribute("data-mg-input");
            draw();
          });
        });

        container.querySelector("#btn-mg-start").addEventListener("click", startSession);
      }

      draw();
    }
  };
})();
