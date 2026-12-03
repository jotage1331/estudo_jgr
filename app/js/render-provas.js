(function () {
  var LETTERS = ["A", "B", "C", "D", "E"];

  function esc(str) {
    return String(str)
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

  window.RenderProvas = {
    renderView: function (container, onStateChanged) {
      var activeExamId = null;
      var activeDoc = "prova"; // "prova" | "gabarito"
      var showSheet = true;
      var timerInterval = null;
      var timerRunning = false;

      function stopTimer() {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        timerRunning = false;
      }

      function getExams() {
        return (window.CADERNO_DATA && window.CADERNO_DATA.exams) || [];
      }

      function renderLibrary() {
        stopTimer();
        var exams = getExams();
        var doneCount = 0;
        var scoreSum = 0;
        var scoreCount = 0;

        exams.forEach(function (ex) {
          var rec = window.CadernoState.getExamRecord(ex.id);
          if (rec.done) doneCount++;
          if (typeof rec.score === "number" && rec.total > 0) {
            scoreSum += Math.round((rec.score / rec.total) * 100);
            scoreCount++;
          }
        });
        var avgPct = scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 0;

        var cardsHtml = exams.map(function (ex) {
          var rec = window.CadernoState.getExamRecord(ex.id);
          var marked = Object.keys(rec.answers).length;
          var statusPill = rec.done
            ? '<span class="fc-status-tag mastered">✓ Concluída</span>'
            : (marked > 0
                ? '<span class="fc-status-tag review">Em andamento (' + marked + "/" + rec.total + ")</span>"
                : '<span class="fc-status-tag new">Não iniciada</span>');

          var scoreText = typeof rec.score === "number"
            ? "Nota: <strong>" + rec.score + "/" + rec.total + " (" + Math.round((rec.score / rec.total) * 100) + "%)</strong>"
            : "Marcadas: <strong>" + marked + "/" + rec.total + "</strong>";

          var timeText = rec.elapsedSec > 0 ? "⏱️ " + formatTime(rec.elapsedSec) : "⏱️ 00:00:00";

          return (
            '<article class="exam-card">' +
            '<div class="exam-card-top">' +
            '<span class="exam-year-badge">CFS ' + ex.year + "</span>" +
            statusPill +
            "</div>" +
            "<div>" +
            "<h3>" + esc(ex.title) + "</h3>" +
            '<p class="exam-card-sub">' + esc(ex.subtitle) + "</p>" +
            "</div>" +
            '<div class="exam-meta-row">' +
            "<span>" + scoreText + "</span>" +
            "<span>" + timeText + "</span>" +
            "</div>" +
            (rec.notes ? '<p class="exam-card-sub" style="font-style:italic">📝 ' + esc(rec.notes) + "</p>" : "") +
            '<div class="exam-card-actions">' +
            '<button class="btn-primary" type="button" data-open-exam="' + esc(ex.id) + '" data-doc="prova">📄 Abrir Prova</button>' +
            '<button class="btn-outline" type="button" data-open-exam="' + esc(ex.id) + '" data-doc="gabarito">✅ Gabarito</button>' +
            "</div>" +
            "</article>"
          );
        }).join("");

        container.innerHTML =
          '<div class="q-header">' +
          "<div>" +
          '<div class="topic-eyebrow">Acervo Oficial • 2019 a 2026</div>' +
          '<h2 class="topic-heading">Provas Anteriores CFS PMESP</h2>' +
          '<p class="topic-subtitle">Consulte provas e gabaritos direto no app ou pratique com folha de respostas e cronômetro.</p>' +
          "</div>" +
          "</div>" +
          '<div class="q-stats-grid">' +
          '<div class="q-stat-card"><div class="q-stat-label">Provas no Acervo</div><div class="q-stat-value">' + exams.length + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Concluídas</div><div class="q-stat-value ok">' + doneCount + "</div></div>" +
          '<div class="q-stat-card"><div class="q-stat-label">Média de Acertos</div><div class="q-stat-value acc">' + avgPct + "%</div></div>" +
          "</div>" +
          '<div class="exams-grid">' + cardsHtml + "</div>";

        container.querySelectorAll("[data-open-exam]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeExamId = btn.getAttribute("data-open-exam");
            activeDoc = btn.getAttribute("data-doc") || "prova";
            showSheet = true;
            renderWorkspace();
          });
        });
      }

      function renderWorkspace() {
        var exam = getExams().find(function (e) { return e.id === activeExamId; });
        if (!exam) { renderLibrary(); return; }

        var rec = window.CadernoState.getExamRecord(exam.id);
        var pdfUrl = activeDoc === "gabarito" ? exam.gabaritoUrl : exam.provaUrl;
        var markedCount = Object.keys(rec.answers).length;

        var rowsHtml = "";
        for (var q = 1; q <= rec.total; q++) {
          var chosen = rec.answers[String(q)] || "";
          var bubbles = LETTERS.map(function (lt) {
            return '<button type="button" class="sheet-bubble ' + (chosen === lt ? "selected" : "") + '" data-q="' + q + '" data-lt="' + lt + '">' + lt + "</button>";
          }).join("");
          rowsHtml += '<div class="sheet-row"><span class="sheet-num">' + q + ".</span>" + bubbles + "</div>";
        }

        container.innerHTML =
          '<div class="exam-toolbar">' +
          '<div class="exam-toolbar-group">' +
          '<button id="btn-back-exams" class="btn-outline" type="button">← Provas</button>' +
          "<strong>" + esc(exam.title) + "</strong>" +
          '<div class="exam-doc-switch">' +
          '<button type="button" class="exam-doc-btn ' + (activeDoc === "prova" ? "active" : "") + '" data-switch-doc="prova">📄 Prova</button>' +
          '<button type="button" class="exam-doc-btn ' + (activeDoc === "gabarito" ? "active" : "") + '" data-switch-doc="gabarito">✅ Gabarito</button>' +
          "</div>" +
          '<a class="btn-outline" href="' + esc(pdfUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">↗ Nova aba</a>' +
          "</div>" +
          '<div class="exam-toolbar-group">' +
          '<div class="exam-timer-box">' +
          '<span id="exam-timer-display">' + formatTime(rec.elapsedSec) + "</span>" +
          '<button id="btn-timer-toggle" class="exam-timer-btn" type="button">' + (timerRunning ? "⏸" : "▶") + "</button>" +
          '<button id="btn-timer-reset" class="exam-timer-btn" type="button" title="Zerar cronômetro">↺</button>' +
          "</div>" +
          '<button id="btn-toggle-sheet" class="btn-outline" type="button">' + (showSheet ? "◧ Ocultar Folha" : "◨ Mostrar Folha") + "</button>" +
          "</div>" +
          "</div>" +
          '<div class="exam-workspace ' + (showSheet ? "" : "pdf-full") + '">' +
          '<div class="exam-pdf-pane">' +
          '<iframe class="exam-pdf-frame" src="' + esc(pdfUrl) + '" title="' + esc(exam.title) + '"></iframe>' +
          "</div>" +
          (showSheet
            ? '<aside class="exam-sheet-pane">' +
              '<div class="exam-sheet-header">' +
              '<h3>Folha de Respostas (<span id="sheet-marked-count">' + markedCount + "</span>/" + rec.total + ")</h3>" +
              '<select id="sheet-total-select" class="q-select" style="padding:3px 6px;font-size:0.78rem">' +
              '<option value="40"' + (rec.total === 40 ? " selected" : "") + ">40 q.</option>" +
              '<option value="50"' + (rec.total === 50 ? " selected" : "") + ">50 q.</option>" +
              '<option value="60"' + (rec.total === 60 ? " selected" : "") + ">60 q.</option>" +
              "</select>" +
              "</div>" +
              '<div class="exam-sheet-list">' + rowsHtml + "</div>" +
              '<div class="exam-score-box">' +
              '<div class="exam-score-row">' +
              '<label for="exam-score-in"><strong>Acertos:</strong></label>' +
              '<input id="exam-score-in" class="exam-score-input" type="number" min="0" max="' + rec.total + '" value="' + (rec.score !== null ? rec.score : "") + '" placeholder="0-' + rec.total + '">' +
              '<button id="btn-exam-done" class="studied-toggle ' + (rec.done ? "is-studied" : "") + '" type="button" style="padding:5px 10px;font-size:0.78rem;margin-left:auto">' + (rec.done ? "✓ Concluída" : "Marcar feita") + "</button>" +
              "</div>" +
              '<textarea id="exam-notes-in" class="imp-textarea" rows="2" placeholder="Anotações da prova (ex.: revisar CPM, crase...)">' + esc(rec.notes) + "</textarea>" +
              '<button id="btn-clear-sheet" class="btn-outline" type="button" style="font-size:0.78rem;justify-content:center">🗑️ Limpar marcações</button>' +
              "</div>" +
              "</aside>"
            : "") +
          "</div>";

        container.querySelector("#btn-back-exams").addEventListener("click", function () {
          activeExamId = null;
          renderLibrary();
        });

        container.querySelectorAll("[data-switch-doc]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeDoc = btn.getAttribute("data-switch-doc");
            renderWorkspace();
          });
        });

        container.querySelector("#btn-toggle-sheet").addEventListener("click", function () {
          showSheet = !showSheet;
          renderWorkspace();
        });

        // Cronômetro
        var timerBtn = container.querySelector("#btn-timer-toggle");
        var timerDisp = container.querySelector("#exam-timer-display");
        timerBtn.addEventListener("click", function () {
          if (timerRunning) {
            stopTimer();
            timerBtn.textContent = "▶";
          } else {
            timerRunning = true;
            timerBtn.textContent = "⏸";
            timerInterval = setInterval(function () {
              var cur = window.CadernoState.getExamRecord(exam.id);
              var nextSec = (cur.elapsedSec || 0) + 1;
              window.CadernoState.saveExamRecord(exam.id, { elapsedSec: nextSec });
              if (timerDisp) timerDisp.textContent = formatTime(nextSec);
            }, 1000);
          }
        });

        container.querySelector("#btn-timer-reset").addEventListener("click", function () {
          stopTimer();
          window.CadernoState.saveExamRecord(exam.id, { elapsedSec: 0 });
          if (timerDisp) timerDisp.textContent = "00:00:00";
          timerBtn.textContent = "▶";
        });

        if (showSheet) {
          container.querySelectorAll(".sheet-bubble").forEach(function (btn) {
            btn.addEventListener("click", function () {
              var qNum = btn.getAttribute("data-q");
              var lt = btn.getAttribute("data-lt");
              var cur = window.CadernoState.getExamRecord(exam.id);
              var ans = Object.assign({}, cur.answers);
              if (ans[qNum] === lt) delete ans[qNum];
              else ans[qNum] = lt;
              window.CadernoState.saveExamRecord(exam.id, { answers: ans });

              // Atualiza só a linha clicada para não recarregar o iframe do PDF!
              var row = btn.parentElement;
              row.querySelectorAll(".sheet-bubble").forEach(function (b) {
                b.classList.toggle("selected", ans[qNum] === b.getAttribute("data-lt"));
              });
              var countEl = container.querySelector("#sheet-marked-count");
              if (countEl) countEl.textContent = String(Object.keys(ans).length);
            });
          });

          container.querySelector("#sheet-total-select").addEventListener("change", function (e) {
            window.CadernoState.saveExamRecord(exam.id, { total: Number(e.target.value) });
            renderWorkspace();
          });

          container.querySelector("#exam-score-in").addEventListener("input", function (e) {
            var val = e.target.value.trim();
            window.CadernoState.saveExamRecord(exam.id, { score: val === "" ? null : Number(val) });
          });

          container.querySelector("#exam-notes-in").addEventListener("input", function (e) {
            window.CadernoState.saveExamRecord(exam.id, { notes: e.target.value });
          });

          container.querySelector("#btn-exam-done").addEventListener("click", function (e) {
            var cur = window.CadernoState.getExamRecord(exam.id);
            var nextDone = !cur.done;
            window.CadernoState.saveExamRecord(exam.id, { done: nextDone });
            e.currentTarget.classList.toggle("is-studied", nextDone);
            e.currentTarget.textContent = nextDone ? "✓ Concluída" : "Marcar feita";
            if (onStateChanged) onStateChanged();
          });

          container.querySelector("#btn-clear-sheet").addEventListener("click", function () {
            window.CadernoState.clearExamAnswers(exam.id);
            renderWorkspace();
            if (onStateChanged) onStateChanged();
          });
        }
      }

      renderLibrary();
    }
  };
})();
