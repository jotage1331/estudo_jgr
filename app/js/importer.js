(function () {
  var LETTERS = { A: 0, B: 1, C: 2, D: 3, E: 4 };

  function cleanMathText(text) {
    return String(text || "")
      .replace(/\$\$/g, "")
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
      .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
      .replace(/\\hat\{([^}]*)\}/g, "$1")
      .replace(/\\implies/g, "⇒")
      .replace(/\\to/g, "→")
      .replace(/\\times/g, "×")
      .replace(/\\cdot/g, "·")
      .replace(/\\div/g, "÷")
      .replace(/\\equiv/g, "≡")
      .replace(/\\neg/g, "¬")
      .replace(/\\wedge/g, "∧")
      .replace(/\\vee/g, "∨")
      .replace(/\\forall/g, "∀")
      .replace(/\\exists/g, "∃")
      .replace(/\\cup/g, "∪")
      .replace(/\\cap/g, "∩")
      .replace(/\\pi/g, "π")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\mid/g, "|")
      .replace(/\\\$/g, "$")
      .replace(/\\%/g, "%")
      .replace(/\^\\circ/g, "°")
      .replace(/\^2/g, "²")
      .replace(/\^3/g, "³")
      .replace(/(?<!R)\$/g, "")
      .trim();
  }

  function parseMarkdownQuestions(rawText, defaults) {
    var blocks = rawText.split(/^##\s+Quest[ãa]o\s+\d+.*$/im).slice(1);
    if (blocks.length === 0) return [];

    var results = [];
    blocks.forEach(function (block, idx) {
      var idM = block.match(/-\s*\*\*ID:\*\*\s*([^\n]+)/i);
      var gabM = block.match(/-\s*\*\*Gabarito:\*\*\s*([A-E])/i);
      var bancaM = block.match(/-\s*\*\*Banca:\*\*\s*([^\n]+)/i);
      var enuncM = block.match(/\*\*Enunciado:\*\*\s*([\s\S]*?)\s*\*\*Alternativas:\*\*/i);
      var altsM = block.match(/\*\*Alternativas:\*\*\s*([\s\S]*?)\s*\*\*Resolu[çc][ãa]o/i);
      var resM = block.match(/\*\*Resolu[çc][ãa]o[^*]*:\*\*\s*([\s\S]*?)(?:\*\*An[áa]lise das Incorretas:\*\*|\n---|\s*$)/i);
      var incM = block.match(/\*\*An[áa]lise das Incorretas:\*\*\s*([\s\S]*?)(?:\n---\s*$|\s*$)/i);

      if (!enuncM || !altsM || !gabM) return;

      var options = [];
      altsM[1].trim().split(/\r?\n/).forEach(function (line) {
        var m = line.match(/^\s*[-*]?\s*\*{0,2}[A-E]\)\*{0,2}\s*(.+)$/);
        if (m) options.push(cleanMathText(m[1]));
      });
      if (options.length < 2) return;

      var gab = gabM[1].toUpperCase();
      var explanation = "Correta: " + gab + ".";
      if (resM && resM[1].trim()) explanation += "\n" + cleanMathText(resM[1]);
      if (incM && incM[1].trim()) explanation += "\n\nAnálise das incorretas:\n" + cleanMathText(incM[1]);

      results.push({
        id: idM ? ("imp-" + idM[1].trim().toLowerCase()) : ("imp-" + Date.now() + "-" + idx),
        subjectId: defaults.subjectId,
        topicId: defaults.topicId,
        banca: bancaM ? bancaM[1].trim().toUpperCase() : (defaults.banca || "VUNESP"),
        statement: cleanMathText(enuncM[1]),
        options: options,
        correctIndex: LETTERS[gab] != null ? LETTERS[gab] : 0,
        explanation: explanation
      });
    });

    return results;
  }

  function parseQuestionsBatch(rawText, defaults) {
    var trimmed = String(rawText || "").trim();
    if (!trimmed) throw new Error("Cole um JSON ou Markdown estruturado antes de importar.");

    // Remove cercas ```json ou ```markdown se vierem coladas do Gemini
    var unwrapped = trimmed.replace(/^```(?:json|markdown|md)?\s*/i, "").replace(/\s*```$/i, "").trim();

    if (unwrapped.charAt(0) === "[" || unwrapped.charAt(0) === "{") {
      var parsed = JSON.parse(unwrapped);
      var arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.questions) ? parsed.questions : [parsed]);
      return arr.map(function (q, idx) {
        var cIdx = typeof q.correctIndex === "number"
          ? q.correctIndex
          : (LETTERS[String(q.gabarito || q.correct || "A").toUpperCase()] || 0);
        return {
          id: q.id || ("imp-" + Date.now() + "-" + idx),
          subjectId: q.subjectId || defaults.subjectId,
          topicId: q.topicId || defaults.topicId,
          banca: (q.banca || defaults.banca || "VUNESP").toUpperCase(),
          statement: cleanMathText(q.statement || q.enunciado || ""),
          options: (q.options || q.alternativas || []).map(cleanMathText),
          correctIndex: cIdx,
          explanation: cleanMathText(q.explanation || q.comentario || q.resolucao || "")
        };
      }).filter(function (q) { return q.statement && q.options.length >= 2; });
    }

    var mdList = parseMarkdownQuestions(unwrapped, defaults);
    if (mdList.length === 0) {
      throw new Error("Não foi possível reconhecer o formato. Use JSON ou Markdown com '## Questão 01', '**Enunciado:**', '**Alternativas:**' e '- **Gabarito:** A'.");
    }
    return mdList;
  }

  function parseFlashcardsBatch(rawText, defaults) {
    var trimmed = String(rawText || "").trim();
    if (!trimmed) throw new Error("Cole os flashcards antes de importar.");
    var unwrapped = trimmed.replace(/^```(?:json|txt|markdown|md)?\s*/i, "").replace(/\s*```$/i, "").trim();

    if (unwrapped.charAt(0) === "[" || unwrapped.charAt(0) === "{") {
      var parsed = JSON.parse(unwrapped);
      var arr = Array.isArray(parsed) ? parsed : [parsed];
      return arr.map(function (c) {
        return {
          subjectId: c.subjectId || defaults.subjectId,
          topicId: c.topicId || defaults.topicId,
          front: String(c.front || c.frente || c.pergunta || "").trim(),
          back: String(c.back || c.verso || c.resposta || "").trim(),
          source: String(c.source || c.fonte || "").trim(),
          sourceUrl: String(c.sourceUrl || c.link || c.url || "").trim()
        };
      }).filter(function (c) { return c.front && c.back; });
    }

    // Formato rápido: Frente | Verso | Fonte (opcional) | Link (opcional)
    var cards = [];
    unwrapped.split(/\r?\n/).forEach(function (line) {
      var parts = line.split("|").map(function (p) { return p.trim(); });
      if (parts.length >= 2 && parts[0] && parts[1]) {
        var source = parts[2] || "";
        var sourceUrl = parts[3] || "";
        // Se a 3ª coluna já for um link http(s), move para sourceUrl
        if (!sourceUrl && /^https?:\/\//i.test(source)) {
          sourceUrl = source;
          source = "";
        }
        cards.push({
          subjectId: defaults.subjectId,
          topicId: defaults.topicId,
          front: parts[0],
          back: parts[1],
          source: source,
          sourceUrl: sourceUrl
        });
      }
    });
    if (cards.length === 0) {
      throw new Error("Use JSON ou uma linha por card no formato: Pergunta / Artigo | Resposta direta");
    }
    return cards;
  }

  function buildGeminiQuestionPrompt(subjectName, topicTitle, banca) {
    return (
      "Gere 10 questões inéditas nível CFS PMESP (banca " + banca + ") sobre:\n" +
      "Matéria: " + subjectName + "\n" +
      "Assunto: " + topicTitle + "\n\n" +
      "Regras obrigatórias:\n" +
      "- 5 alternativas (A a E), com APENAS UMA resposta correta sem ambiguidade.\n" +
      "- Retorne EXCLUSIVAMENTE um array JSON válido no formato abaixo (sem texto fora do JSON):\n\n" +
      "[\n" +
      "  {\n" +
      '    "banca": "' + banca + '",\n' +
      '    "statement": "Enunciado completo da questão...",\n' +
      '    "options": ["Alt A", "Alt B", "Alt C", "Alt D", "Alt E"],\n' +
      '    "correctIndex": 0,\n' +
      '    "explanation": "Correta: A. Explicação direta e motivo do erro das demais."\n' +
      "  }\n" +
      "]"
    );
  }

  function buildGeminiFlashcardPrompt(subjectName, topicTitle) {
    return (
      "Crie 10 flashcards de revisão rápida (foco concurso CFS PMESP - VUNESP/FGV) sobre:\n" +
      "Matéria: " + subjectName + "\n" +
      "Assunto: " + topicTitle + "\n\n" +
      "Regras: perguntas curtas na frente (artigo, prazo, exceção ou pegadinha) e resposta objetiva no verso.\n" +
      "Retorne UMA linha por flashcard exatamente no formato:\n" +
      "Frente da pergunta | Resposta direta no verso"
    );
  }

  window.CadernoImporter = {
    parseQuestionsBatch: parseQuestionsBatch,
    parseFlashcardsBatch: parseFlashcardsBatch,
    buildGeminiQuestionPrompt: buildGeminiQuestionPrompt,
    buildGeminiFlashcardPrompt: buildGeminiFlashcardPrompt
  };
})();
