(function () {
  var STORAGE_KEY = "cfs_pmesp_state_v1";

  function defaultState() {
    return {
      studiedTopics: {},
      answers: {},
      customQuestions: [],
      customFlashcards: [],
      flashcardOverrides: {},
      flashcardProgress: {},
      examRecords: {},
      simuladoHistory: [],
      mathGame: { bestScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, history: [] },
      summaryOverrides: {},
      topicVideos: {},
      questionNotes: {},
      theme: "light",
      bgTheme: "default",
      bgBrightness: 100
    };
  }

  function safeRead() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      return {
        studiedTopics: parsed.studiedTopics && typeof parsed.studiedTopics === "object" ? parsed.studiedTopics : {},
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        customFlashcards: Array.isArray(parsed.customFlashcards) ? parsed.customFlashcards : [],
        flashcardOverrides: parsed.flashcardOverrides && typeof parsed.flashcardOverrides === "object" ? parsed.flashcardOverrides : {},
        flashcardProgress: parsed.flashcardProgress && typeof parsed.flashcardProgress === "object" ? parsed.flashcardProgress : {},
        examRecords: parsed.examRecords && typeof parsed.examRecords === "object" ? parsed.examRecords : {},
        simuladoHistory: Array.isArray(parsed.simuladoHistory) ? parsed.simuladoHistory : [],
        mathGame: parsed.mathGame && typeof parsed.mathGame === "object" ? parsed.mathGame : { bestScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, history: [] },
        summaryOverrides: parsed.summaryOverrides && typeof parsed.summaryOverrides === "object" ? parsed.summaryOverrides : {},
        topicVideos: parsed.topicVideos && typeof parsed.topicVideos === "object" ? parsed.topicVideos : {},
        questionNotes: parsed.questionNotes && typeof parsed.questionNotes === "object" ? parsed.questionNotes : {},
        theme: parsed.theme === "dark" ? "dark" : "light",
        bgTheme: typeof parsed.bgTheme === "string" ? parsed.bgTheme : "default",
        bgBrightness: typeof parsed.bgBrightness === "number" ? parsed.bgBrightness : 100
      };
    } catch (_err) {
      return defaultState();
    }
  }

  function safeWrite(nextState) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (_err) {
      // Fallback silencioso caso localStorage esteja indisponível
    }
  }

  var state = safeRead();

  window.CadernoState = {
    load: function () {
      state = safeRead();
      return state;
    },

    toggleTopicStudied: function (topicId) {
      var next = !state.studiedTopics[topicId];
      if (next) state.studiedTopics[topicId] = true;
      else delete state.studiedTopics[topicId];
      safeWrite(state);
      return next;
    },

    isTopicStudied: function (topicId) {
      return Boolean(state.studiedTopics[topicId]);
    },

    recordAnswer: function (questionId, selectedIndex, isCorrect) {
      var record = {
        selectedIndex: selectedIndex,
        isCorrect: Boolean(isCorrect),
        answeredAt: new Date().toISOString()
      };
      state.answers[questionId] = record;
      safeWrite(state);
      return record;
    },

    clearAnswer: function (questionId) {
      delete state.answers[questionId];
      safeWrite(state);
    },

    getAnswer: function (questionId) {
      return state.answers[questionId] || null;
    },

    getStats: function (questionIds) {
      var ids = Array.isArray(questionIds) ? questionIds : Object.keys(state.answers);
      var answered = 0;
      var correct = 0;
      for (var i = 0; i < ids.length; i++) {
        var rec = state.answers[ids[i]];
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
        }
      }
      var wrong = answered - correct;
      var accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      return { answered: answered, correct: correct, wrong: wrong, accuracy: accuracy };
    },

    resetQuizStats: function () {
      state.answers = {};
      safeWrite(state);
    },

    // --- Questões customizadas ---
    getAllQuestions: function () {
      var base = (window.CADERNO_DATA && window.CADERNO_DATA.questions) || [];
      return base.concat(state.customQuestions || []);
    },

    addCustomQuestions: function (list) {
      if (!Array.isArray(list) || list.length === 0) return 0;
      var existingIds = {};
      this.getAllQuestions().forEach(function (q) { existingIds[q.id] = true; });
      var added = 0;
      list.forEach(function (q) {
        if (!q || !q.statement || !Array.isArray(q.options) || q.options.length < 2) return;
        var id = q.id || ("custom-" + Date.now() + "-" + Math.floor(Math.random() * 10000));
        while (existingIds[id]) {
          id = id + "-" + Math.floor(Math.random() * 1000);
        }
        existingIds[id] = true;
        state.customQuestions.push({
          id: id,
          subjectId: q.subjectId || "portugues",
          topicId: q.topicId || "pt-interpretacao",
          banca: q.banca || "CUSTOM",
          statement: String(q.statement).trim(),
          options: q.options.map(function (o) { return String(o).trim(); }),
          correctIndex: Number(q.correctIndex) || 0,
          explanation: String(q.explanation || "Sem comentário cadastrado.").trim(),
          isCustom: true
        });
        added++;
      });
      if (added > 0) safeWrite(state);
      return added;
    },

    deleteCustomQuestion: function (questionId) {
      state.customQuestions = state.customQuestions.filter(function (q) { return q.id !== questionId; });
      delete state.answers[questionId];
      safeWrite(state);
    },

    // --- Flashcards ---
    getAllFlashcards: function () {
      var base = (window.CADERNO_DATA && window.CADERNO_DATA.flashcards) || [];
      var overrides = state.flashcardOverrides || {};
      var mergedBase = base.map(function (c) {
        var ov = overrides[c.id];
        return ov ? Object.assign({}, c, ov, { id: c.id }) : c;
      });
      return mergedBase.concat(state.customFlashcards || []);
    },

    addCustomFlashcards: function (list) {
      if (!Array.isArray(list) || list.length === 0) return 0;
      var added = 0;
      list.forEach(function (fc) {
        if (!fc || !fc.front || !fc.back) return;
        state.customFlashcards.push({
          id: fc.id || ("fc-custom-" + Date.now() + "-" + Math.floor(Math.random() * 10000)),
          subjectId: fc.subjectId || "direito",
          topicId: fc.topicId || "dir-cf88",
          front: String(fc.front).trim(),
          back: String(fc.back).trim(),
          source: String(fc.source || "").trim(),
          sourceUrl: String(fc.sourceUrl || "").trim(),
          isCustom: true
        });
        added++;
      });
      if (added > 0) safeWrite(state);
      return added;
    },

    updateFlashcard: function (cardId, patch) {
      if (!cardId || !patch) return false;
      var cleanPatch = {
        subjectId: patch.subjectId,
        topicId: patch.topicId,
        front: String(patch.front || "").trim(),
        back: String(patch.back || "").trim(),
        source: String(patch.source || "").trim(),
        sourceUrl: String(patch.sourceUrl || "").trim()
      };
      if (!cleanPatch.front || !cleanPatch.back) return false;

      var idx = (state.customFlashcards || []).findIndex(function (c) { return c.id === cardId; });
      if (idx !== -1) {
        state.customFlashcards[idx] = Object.assign({}, state.customFlashcards[idx], cleanPatch);
      } else {
        state.flashcardOverrides[cardId] = cleanPatch;
      }
      safeWrite(state);
      return true;
    },

    deleteCustomFlashcard: function (cardId) {
      state.customFlashcards = state.customFlashcards.filter(function (c) { return c.id !== cardId; });
      delete state.flashcardOverrides[cardId];
      delete state.flashcardProgress[cardId];
      safeWrite(state);
    },

    setFlashcardStatus: function (cardId, status) {
      state.flashcardProgress[cardId] = status; // "review" | "mastered"
      safeWrite(state);
    },

    getFlashcardStatus: function (cardId) {
      return state.flashcardProgress[cardId] || "new";
    },

    // --- Provas Anteriores (Simulado / Gabarito / Notas) ---
    getExamRecord: function (examId) {
      var rec = (state.examRecords && state.examRecords[examId]) || {};
      return {
        answers: rec.answers && typeof rec.answers === "object" ? rec.answers : {},
        score: typeof rec.score === "number" ? rec.score : null,
        total: typeof rec.total === "number" ? rec.total : 60,
        notes: typeof rec.notes === "string" ? rec.notes : "",
        done: Boolean(rec.done),
        elapsedSec: typeof rec.elapsedSec === "number" ? rec.elapsedSec : 0,
        updatedAt: rec.updatedAt || null
      };
    },

    saveExamRecord: function (examId, patch) {
      var current = this.getExamRecord(examId);
      state.examRecords[examId] = Object.assign({}, current, patch, {
        updatedAt: new Date().toISOString()
      });
      safeWrite(state);
      return state.examRecords[examId];
    },

    clearExamAnswers: function (examId) {
      var current = this.getExamRecord(examId);
      current.answers = {};
      current.score = null;
      current.done = false;
      current.elapsedSec = 0;
      state.examRecords[examId] = current;
      safeWrite(state);
    },

    // --- Histórico de Simulados ---
    getSimuladoHistory: function () {
      return state.simuladoHistory || [];
    },

    addSimuladoResult: function (entry) {
      state.simuladoHistory = state.simuladoHistory || [];
      state.simuladoHistory.unshift(entry);
      if (state.simuladoHistory.length > 30) state.simuladoHistory.length = 30;
      safeWrite(state);
      return entry;
    },

    clearSimuladoHistory: function () {
      state.simuladoHistory = [];
      safeWrite(state);
    },

    // --- Edições personalizadas de Resumo Rápido ---
    getSummaryOverride: function (topicId) {
      return (state.summaryOverrides && state.summaryOverrides[topicId]) || null;
    },

    saveSummaryOverride: function (topicId, summaryObj) {
      state.summaryOverrides = state.summaryOverrides || {};
      state.summaryOverrides[topicId] = summaryObj;
      safeWrite(state);
      return summaryObj;
    },

    resetSummaryOverride: function (topicId) {
      if (state.summaryOverrides) {
        delete state.summaryOverrides[topicId];
        safeWrite(state);
      }
    },

    // --- Videoaulas (YouTube Embed) por tópico ---
    getTopicVideos: function (topicId) {
      return (state.topicVideos && Array.isArray(state.topicVideos[topicId])) ? state.topicVideos[topicId] : [];
    },

    addTopicVideo: function (topicId, video) {
      state.topicVideos = state.topicVideos || {};
      state.topicVideos[topicId] = state.topicVideos[topicId] || [];
      var item = {
        id: "vid-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
        title: String(video.title || "Videoaula").trim(),
        url: String(video.url || "").trim(),
        ytId: String(video.ytId || "").trim(),
        note: String(video.note || "").trim(),
        watched: false
      };
      state.topicVideos[topicId].push(item);
      safeWrite(state);
      return item;
    },

    toggleVideoWatched: function (topicId, itemId) {
      var list = this.getTopicVideos(topicId);
      list.forEach(function (v) {
        if (v.id === itemId) v.watched = !v.watched;
      });
      safeWrite(state);
    },

    deleteTopicVideo: function (topicId, itemId) {
      if (!state.topicVideos || !state.topicVideos[topicId]) return;
      state.topicVideos[topicId] = state.topicVideos[topicId].filter(function (v) { return v.id !== itemId; });
      safeWrite(state);
    },

    // --- Anotações pessoais por questão ---
    getQuestionNote: function (questionId) {
      return (state.questionNotes && state.questionNotes[questionId]) || "";
    },

    saveQuestionNote: function (questionId, text) {
      state.questionNotes = state.questionNotes || {};
      var clean = String(text || "").trim();
      if (clean) state.questionNotes[questionId] = clean;
      else delete state.questionNotes[questionId];
      safeWrite(state);
    },

    // --- Backup JSON completo ---
    exportBackup: function () {
      return JSON.stringify({
        version: 1,
        exportedAt: new Date().toISOString(),
        state: state
      }, null, 2);
    },

    importBackup: function (jsonText) {
      var parsed = JSON.parse(jsonText);
      var incoming = parsed && parsed.state ? parsed.state : parsed;
      if (!incoming || typeof incoming !== "object") {
        throw new Error("Formato de backup inválido.");
      }
      state = {
        studiedTopics: incoming.studiedTopics && typeof incoming.studiedTopics === "object" ? incoming.studiedTopics : state.studiedTopics,
        answers: incoming.answers && typeof incoming.answers === "object" ? incoming.answers : state.answers,
        customQuestions: Array.isArray(incoming.customQuestions) ? incoming.customQuestions : state.customQuestions,
        customFlashcards: Array.isArray(incoming.customFlashcards) ? incoming.customFlashcards : state.customFlashcards,
        flashcardOverrides: incoming.flashcardOverrides && typeof incoming.flashcardOverrides === "object" ? incoming.flashcardOverrides : state.flashcardOverrides,
        flashcardProgress: incoming.flashcardProgress && typeof incoming.flashcardProgress === "object" ? incoming.flashcardProgress : state.flashcardProgress,
        examRecords: incoming.examRecords && typeof incoming.examRecords === "object" ? incoming.examRecords : state.examRecords,
        simuladoHistory: Array.isArray(incoming.simuladoHistory) ? incoming.simuladoHistory : state.simuladoHistory,
        mathGame: incoming.mathGame && typeof incoming.mathGame === "object" ? incoming.mathGame : state.mathGame,
        summaryOverrides: incoming.summaryOverrides && typeof incoming.summaryOverrides === "object" ? incoming.summaryOverrides : state.summaryOverrides,
        topicVideos: incoming.topicVideos && typeof incoming.topicVideos === "object" ? incoming.topicVideos : state.topicVideos,
        questionNotes: incoming.questionNotes && typeof incoming.questionNotes === "object" ? incoming.questionNotes : state.questionNotes,
        theme: incoming.theme === "dark" ? "dark" : "light",
        bgTheme: typeof incoming.bgTheme === "string" ? incoming.bgTheme : state.bgTheme
      };
      safeWrite(state);
      return state;
    },

    getTheme: function () {
      return state.theme;
    },

    setTheme: function (theme) {
      state.theme = theme === "dark" ? "dark" : "light";
      safeWrite(state);
    },

    getBgTheme: function () {
      return state.bgTheme || "default";
    },

    setBgTheme: function (bgTheme) {
      state.bgTheme = bgTheme || "default";
      safeWrite(state);
    },

    getBgBrightness: function () {
      return typeof state.bgBrightness === "number" ? state.bgBrightness : 100;
    },

    setBgBrightness: function (val) {
      var num = Number(val);
      state.bgBrightness = isNaN(num) ? 100 : Math.min(115, Math.max(40, num));
      safeWrite(state);
    },

    getMathGameStats: function () {
      var mg = state.mathGame && typeof state.mathGame === "object"
        ? state.mathGame
        : { bestScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, history: [] };
      return {
        bestScore: Number(mg.bestScore) || 0,
        bestStreak: Number(mg.bestStreak) || 0,
        gamesPlayed: Number(mg.gamesPlayed) || 0,
        totalCorrect: Number(mg.totalCorrect) || 0,
        history: Array.isArray(mg.history) ? mg.history : []
      };
    },

    addMathGameRecord: function (rec) {
      var mg = this.getMathGameStats();
      var score = Number(rec.score) || 0;
      var correct = Number(rec.correct) || 0;
      var wrong = Number(rec.wrong) || 0;
      var maxStreak = Number(rec.maxStreak) || 0;

      if (score > mg.bestScore) mg.bestScore = score;
      if (maxStreak > mg.bestStreak) mg.bestStreak = maxStreak;
      mg.gamesPlayed++;
      mg.totalCorrect += correct;
      mg.history.unshift({
        mode: rec.mode || "60s",
        difficulty: rec.difficulty || "Fácil",
        score: score,
        correct: correct,
        wrong: wrong,
        accuracy: Number(rec.accuracy) || 0,
        maxStreak: maxStreak,
        date: new Date().toISOString()
      });
      if (mg.history.length > 20) mg.history = mg.history.slice(0, 20);
      state.mathGame = mg;
      safeWrite(state);
      return mg;
    }
  };
})();
