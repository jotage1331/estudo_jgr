(function () {
  var currentView = "home"; // "home" | "notebook" | "topic" | "qconcursos" | "flashcards" | "provas" | "simulado" | "mathgame"
  var currentSubjectId = "portugues";
  var currentTopicId = "pt-interpretacao";
  var currentTab = "summary"; // "summary" | "mindmap" | "quiz" | "videos"

  var SECTION_BTN_MAP = {
    home: "btn-open-home",
    notebook: "btn-open-notebook",
    topic: "btn-open-notebook",
    flashcards: "btn-open-flashcards",
    qconcursos: "btn-open-qconcursos",
    provas: "btn-open-provas",
    simulado: "btn-open-simulado",
    mathgame: "btn-open-mathgame"
  };

  function getSubject(subjectId) {
    return window.CADERNO_DATA.edital.find(function (s) { return s.id === subjectId; }) || window.CADERNO_DATA.edital[0];
  }

  function getTopic(subject, topicId) {
    return subject.topics.find(function (t) { return t.id === topicId; }) || subject.topics[0];
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var icon = document.getElementById("theme-icon");
    var label = document.getElementById("theme-label");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    if (label) label.textContent = theme === "dark" ? "Claro" : "Escuro";
  }

  function applySectionTheme(viewName) {
    var sec = viewName === "topic" ? "notebook" : (viewName || "home");
    document.documentElement.setAttribute("data-section", sec);

    var topIcon = document.getElementById("topbar-section-icon");
    var btnId = SECTION_BTN_MAP[viewName] || "btn-open-home";
    var navBtn = document.getElementById(btnId);
    if (topIcon && navBtn) {
      var svg = navBtn.querySelector("svg");
      topIcon.innerHTML = svg ? svg.outerHTML : "";
    }
  }

  function closeMobileSidebar() {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.hidden = true;
  }

  function openMobileSidebar() {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (sidebar) sidebar.classList.add("open");
    if (backdrop) backdrop.hidden = false;
  }

  function renderSidebar() {
    var homeBtn = document.getElementById("btn-open-home");
    var nbBtn = document.getElementById("btn-open-notebook");
    var nbCountEl = document.getElementById("sidebar-nbcount");
    var qCountEl = document.getElementById("sidebar-qcount");
    var qBtn = document.getElementById("btn-open-qconcursos");
    var fcCountEl = document.getElementById("sidebar-fccount");
    var fcBtn = document.getElementById("btn-open-flashcards");
    var examCountEl = document.getElementById("sidebar-examcount");
    var examBtn = document.getElementById("btn-open-provas");
    var simBtn = document.getElementById("btn-open-simulado");
    var mathBtn = document.getElementById("btn-open-mathgame");

    var totalTopics = 0;
    var totalStudied = 0;
    (window.CADERNO_DATA.edital || []).forEach(function (subject) {
      subject.topics.forEach(function (t) {
        totalTopics++;
        if (window.CadernoState.isTopicStudied(t.id)) totalStudied++;
      });
    });

    if (homeBtn) homeBtn.classList.toggle("active", currentView === "home");
    if (nbBtn) nbBtn.classList.toggle("active", currentView === "notebook" || currentView === "topic");
    if (nbCountEl) nbCountEl.textContent = totalStudied + "/" + totalTopics;
    if (qCountEl) qCountEl.textContent = String(window.CadernoState.getAllQuestions().length);
    if (qBtn) qBtn.classList.toggle("active", currentView === "qconcursos");
    if (fcCountEl) fcCountEl.textContent = String(window.CadernoState.getAllFlashcards().length);
    if (fcBtn) fcBtn.classList.toggle("active", currentView === "flashcards");
    if (examCountEl) examCountEl.textContent = String(((window.CADERNO_DATA && window.CADERNO_DATA.exams) || []).length);
    if (examBtn) examBtn.classList.toggle("active", currentView === "provas");
    if (simBtn) simBtn.classList.toggle("active", currentView === "simulado");
    if (mathBtn) mathBtn.classList.toggle("active", currentView === "mathgame");

    document.querySelectorAll("#mobile-bottom-nav [data-bottom-nav]").forEach(function (btn) {
      var target = btn.getAttribute("data-bottom-nav");
      var isActive = false;
      if (target === "home") isActive = currentView === "home";
      else if (target === "notebook") isActive = currentView === "notebook" || currentView === "topic";
      else if (target === "qconcursos") isActive = currentView === "qconcursos";
      else if (target === "flashcards") isActive = currentView === "flashcards";
      else if (target === "more") isActive = currentView === "provas" || currentView === "simulado" || currentView === "mathgame";
      btn.classList.toggle("active", isActive);
    });

    var pct = totalTopics > 0 ? Math.round((totalStudied / totalTopics) * 100) : 0;
    var labelEl = document.getElementById("overall-progress-label");
    var fillEl = document.getElementById("overall-progress-fill");
    if (labelEl) labelEl.textContent = pct + "% (" + totalStudied + "/" + totalTopics + ")";
    if (fillEl) fillEl.style.width = pct + "%";
  }

  function renderMain() {
    var mainEl = document.getElementById("app-main");
    var breadcrumbEl = document.getElementById("breadcrumb");

    applySectionTheme(currentView);

    if (currentView === "home") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Início • Painel CFS PMESP";
      window.RenderHome.renderView(mainEl, {
        openView: function (viewName) {
          currentView = viewName;
          renderApp();
        },
        openTopic: function (subjectId, topicId) {
          currentView = "topic";
          currentSubjectId = subjectId;
          currentTopicId = topicId;
          renderApp();
        }
      });
      return;
    }

    if (currentView === "notebook") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Meu Caderno • Resumos & Mapas Mentais";
      window.RenderNotebook.renderView(mainEl, {
        openTopic: function (subjectId, topicId) {
          currentView = "topic";
          currentSubjectId = subjectId;
          currentTopicId = topicId;
          renderApp();
        }
      });
      return;
    }

    if (currentView === "qconcursos") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Caderno de Questões • Estilo QConcursos";
      window.RenderQuiz.renderQuizView(mainEl, function () {
        renderSidebar();
      });
      return;
    }

    if (currentView === "flashcards") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Flashcards • Revisão Ativa";
      window.RenderFlashcards.renderView(mainEl, function () {
        renderSidebar();
      });
      return;
    }

    if (currentView === "provas") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Provas Anteriores • CFS PMESP (2019–2026)";
      window.RenderProvas.renderView(mainEl, function () {
        renderSidebar();
      });
      return;
    }

    if (currentView === "simulado") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Modo Simulado • Prova Cronometrada CFS";
      window.RenderSimulado.renderView(mainEl, function () {
        renderSidebar();
      });
      return;
    }

    if (currentView === "mathgame") {
      if (breadcrumbEl) breadcrumbEl.textContent = "Jogo Rápido • Mini-Game de Matemática";
      window.RenderMathGame.renderView(mainEl, function () {
        renderSidebar();
      });
      return;
    }

    var subject = getSubject(currentSubjectId);
    var topic = getTopic(subject, currentTopicId);
    if (breadcrumbEl) breadcrumbEl.textContent = "Meu Caderno • " + subject.shortName + " / " + topic.title;

    window.RenderStudy.renderTopic(mainEl, subject, topic, currentTab, {
      onTabChange: function (nextTab) {
        currentTab = nextTab;
        renderMain();
      },
      onStateChanged: function () {
        renderSidebar();
        renderMain();
      },
      onBackToNotebook: function () {
        currentView = "notebook";
        renderApp();
      }
    });
  }

  function renderApp() {
    renderSidebar();
    renderMain();
  }

  function bindNav(id, viewName) {
    var btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", function () {
        currentView = viewName;
        closeMobileSidebar();
        renderApp();
      });
    }
  }

  function init() {
    applyTheme(window.CadernoState.getTheme());

    var themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = window.CadernoState.getTheme() === "dark" ? "light" : "dark";
        window.CadernoState.setTheme(next);
        applyTheme(next);
      });
    }

    bindNav("btn-open-home", "home");
    bindNav("btn-open-notebook", "notebook");
    bindNav("btn-open-qconcursos", "qconcursos");
    bindNav("btn-open-flashcards", "flashcards");
    bindNav("btn-open-provas", "provas");
    bindNav("btn-open-simulado", "simulado");
    bindNav("btn-open-mathgame", "mathgame");

    document.querySelectorAll("#mobile-bottom-nav [data-bottom-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-bottom-nav");
        if (target === "more") {
          openMobileSidebar();
          return;
        }
        currentView = target;
        closeMobileSidebar();
        renderApp();
        window.scrollTo(0, 0);
      });
    });

    var brandEl = document.querySelector(".sidebar-brand");
    if (brandEl) {
      brandEl.addEventListener("click", function (e) {
        if (e.target.closest("#btn-close-sidebar")) return;
        currentView = "home";
        closeMobileSidebar();
        renderApp();
      });
    }

    var openBtn = document.getElementById("btn-open-sidebar");
    var closeBtn = document.getElementById("btn-close-sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (openBtn) openBtn.addEventListener("click", openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeMobileSidebar);
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

    renderApp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
