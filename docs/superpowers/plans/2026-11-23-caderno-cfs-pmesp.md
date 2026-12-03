# Caderno Interativo de Estudos CFS PMESP — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir um Caderno Web Interativo Local (offline via `file://`) para o concurso CFS PMESP (FGV/VUNESP) com Resumo Rápido, Mapas Mentais em cards imprimíveis e motor de Questões estilo QConcursos, já populado com os 9 tópicos completos de Português.

**Architecture:** Aplicação estática em HTML/CSS/JS puro, sem servidor nem dependências externas. Os dados ficam em arquivos JS modulares (`app/data/edital.js` e `app/data/portugues.js`) que registram em `window.CADERNO_DATA` (evitando bloqueio CORS em `file://`). O estado de estudo e histórico de questões é persistido em `localStorage` via `app/js/state.js`, enquanto `render-study.js`, `render-quiz.js` e `main.js` gerenciam respectivamente Resumo/Mapa Mental, Questões estilo QConcursos e navegação/busca/tema.

**Tech Stack:** HTML5 semântico, CSS3 (variáveis CSS, Grid/Flexbox, `light-dark()` / tema claro-escuro, `@media print` para mapas mentais), Vanilla JavaScript ES6+, Node.js para validação automatizada de integridade de dados e sintaxe.

**Spec:** `docs/superpowers/specs/2026-11-23-caderno-cfs-pmesp-design.md`

## Global Constraints
- Abrir diretamente via `file://` (`index.html`) sem exigir servidor local, `npm install` ou internet.
- Preservar integralmente os arquivos originais do usuário (`Portugues/mp1.png`, `Portugues/Tópicos.pdf`, `Tópicos.pdf`).
- Todas as questões devem seguir o padrão VUNESP/FGV de **5 alternativas (A–E)**, sem gabarito visível antes de responder e com comentário por alternativa.
- Todos os erros detectados no PDF original (`coerdeiro`, `bússola`, `alguém`, questões com dupla resposta) devem ser corrigidos na migração para `app/data/portugues.js`.
- Mapas mentais devem seguir o padrão visual de cards densos com "Chave de Ouro" e exemplos `✓`/`✗` de `Portugues/mp1.png` e imprimir limpos em PDF (`@media print`).

## Review Focus
1. **Abertura via `file://`:** nenhum `fetch()` local ou `<script type="module">` (que falha por CORS em `file://` no Chrome); usar `<script defer>` clássico populando `window.CADERNO_DATA`.
2. **Integridade do banco de questões:** nenhuma questão com `correctIndex` fora de `0..4`, menos de 5 alternativas, ou IDs duplicados.
3. **`localStorage` corrompido ou indisponível:** `state.js` deve envolver leitura/escrita em `try/catch` e fazer fallback seguro para estado vazio sem travar a UI.
4. **Filtros do QConcursos sem resultados:** quando a combinação de filtros (matéria + tópico + banca + status) retornar 0 questões, exibir estado vazio claro com botão "Limpar filtros".
5. **Tópicos ainda não preenchidos (Matemática, RL, Direito, POP):** clicar em qualquer tópico futuro do edital deve exibir uma tela amigável ("Conteúdo em construção — pronto para receber resumo, mapa mental e questões") sem erro de JS.

---

### Task 1: Estrutura do Edital e Camada de Estado (`edital.js` + `state.js`)

**Files:**
- Create: `app/data/edital.js`
- Create: `app/js/state.js`
- Create: `app/tests/validate.mjs`

**Interfaces:**
- Produces `window.CADERNO_DATA = { edital: Subject[], topics: Record<string, TopicContent>, questions: Question[] }`
- Produces `window.CadernoState` com:
  - `load() -> State`
  - `toggleTopicStudied(topicId: string) -> boolean`
  - `isTopicStudied(topicId: string) -> boolean`
  - `recordAnswer(questionId: string, selectedIndex: number, isCorrect: boolean) -> AnswerRecord`
  - `getAnswer(questionId: string) -> AnswerRecord | null`
  - `getStats(questionIds?: string[]) -> { answered: number, correct: number, wrong: number, accuracy: number }`
  - `resetQuizStats() -> void`
  - `getTheme() -> 'light' | 'dark'`
  - `setTheme(theme: 'light' | 'dark') -> void`

- [ ] **Step 1: Criar `app/data/edital.js` com as 5 matérias e todos os tópicos da planilha do edital**
  Mapear: Português (9 tópicos), Matemática & Geometria (12 tópicos), Raciocínio Lógico (7 tópicos), Direito & Leis Especiais (16 tópicos: CF/88, DUDH, CADH, CP, CPP e todas as 11 leis especiais/CPM/CPPM da imagem), e POP PMESP (espaço inicial).
- [ ] **Step 2: Criar `app/js/state.js` com persistência resiliente em `localStorage`**
  Chave `cfs_pmesp_state_v1`, com `try/catch` para JSON inválido ou `localStorage` bloqueado.
- [ ] **Step 3: Criar `app/tests/validate.mjs` e rodar `node app/tests/validate.mjs`**
  Validar que `edital.js` e `state.js` carregam sem erro, todos os `topic.id` são únicos e `state.js` sobrevive a `localStorage` corrompido.

---

### Task 2: Conteúdo Completo, Mapas Mentais e Questões de Português (`app/data/portugues.js`)

**Files:**
- Create: `app/data/portugues.js`
- Modify: `app/tests/validate.mjs`

**Interfaces:**
- Consumes: `window.CADERNO_DATA` (de `app/data/edital.js`)
- Produces: entradas em `window.CADERNO_DATA.topics[topicId]` para os 9 tópicos de Português (`pt-interpretacao`, `pt-sinonimos`, `pt-sentido`, `pt-pontuacao`, `pt-classes`, `pt-concordancia`, `pt-acentuacao`, `pt-acordo`, `pt-crase`) e ~36 questões padrão VUNESP/FGV (4 por tópico) em `window.CADERNO_DATA.questions`.

- [ ] **Step 1: Popular os 9 tópicos de Português em `app/data/portugues.js`**
  Reaproveitar e corrigir toda a teoria de `Portugues/Tópicos.pdf` (unindo Concordância Verbal + Nominal sob `pt-concordancia`, criando `pt-interpretacao` do zero para FGV/VUNESP). Cada tópico contém:
  - `summary`: `goldenKey`, `bancaFocus` (dicas específicas VUNESP vs FGV), `sections[]` (blocos curtos com exemplos `✓`/`✗`, alertas e tabelas).
  - `mindmap`: `title`, `subtitle`, `goldenKey`, `blocks[]` (cards coloridos `green | red | amber | purple | teal | blue` no padrão `mp1.png`).
- [ ] **Step 2: Popular o banco de questões de Português (4 questões por tópico = 36 questões)**
  Aproveitar e corrigir as questões do PDF + complementar com questões inéditas no estilo VUNESP/FGV, todas com 5 alternativas (A–E), `banca`, `topicId`, `subjectId`, `correctIndex` e `explanation` detalhando a correta e o erro das demais.
- [ ] **Step 3: Estender `app/tests/validate.mjs` e executar `node app/tests/validate.mjs`**
  Garantir 9/9 tópicos de Português com `summary` + `mindmap`, 36 questões válidas (5 alternativas, `correctIndex` em `0..4`, zero IDs duplicados, zero strings dos typos corrigidos como `co-herdeiro`, `bû-sso-la`, `al-gém`).

---

### Task 3: Interface Principal, Resumo Rápido e Mapas Mentais (`index.html`, `style.css`, `mindmap.css`, `render-study.js`)

**Files:**
- Create: `index.html`
- Create: `app/css/style.css`
- Create: `app/css/mindmap.css`
- Create: `app/js/render-study.js`

**Interfaces:**
- Consumes: `window.CADERNO_DATA`, `window.CadernoState`
- Produces: `window.RenderStudy = { renderTopic(container, subject, topic, activeTab, callbacks), renderEmptyTopic(container, subject, topic) }`

- [ ] **Step 1: Consultar `modern-web-guidance` para padrões atuais de dark mode, acessibilidade de abas/botões e layout responsivo**
- [ ] **Step 2: Criar `index.html` com shell semântico (sidebar colapsável, barra superior com busca + botão "Caderno de Questões" + alternador de tema, área principal `<main>`)**
- [ ] **Step 3: Criar `app/css/style.css` e `app/css/mindmap.css`**
  Incluir tema claro (padrão) e escuro (`[data-theme="dark"]`), layout responsivo para PC e celular, cards coloridos do mapa mental fiéis ao `mp1.png` e regras `@media print` que imprimem apenas o mapa mental limpo em paisagem/A4.
- [ ] **Step 4: Implementar `app/js/render-study.js`**
  Renderização do cabeçalho do tópico (com checkbox "Marcar como estudado"), abas (`Resumo Rápido`, `Mapa Mental`, `Questões do Tópico`), botão "Imprimir / Salvar PDF" no mapa mental e tela limpa para tópicos futuros ainda sem conteúdo.

---

### Task 4: Motor de Questões Estilo QConcursos e Orquestração (`quiz.css`, `render-quiz.js`, `main.js`)

**Files:**
- Create: `app/css/quiz.css`
- Create: `app/js/render-quiz.js`
- Create: `app/js/main.js`

**Interfaces:**
- Consumes: `window.CADERNO_DATA`, `window.CadernoState`, `window.RenderStudy`
- Produces: `window.RenderQuiz = { renderQuizView(container, initialFilters), renderTopicQuestions(container, topicId) }`

- [ ] **Step 1: Criar `app/css/quiz.css` com visual limpo estilo QConcursos**
  Barra de filtros, cartões de estatísticas (Total, Resolvidas, Acertos, Aproveitamento %), botões de alternativa com opção de riscar/eliminar (ícone tesoura + texto tachado), destaque verde/vermelho após responder e painel expansível de comentário.
- [ ] **Step 2: Implementar `app/js/render-quiz.js`**
  Suportar tanto o modo **Questões do Tópico** (dentro da aba do assunto) quanto o modo **Caderno de Questões Global** (filtros por Matéria, Tópico, Banca e Status + botão "Limpar filtros" quando vazio + botão "Refazer questões / Limpar histórico").
- [ ] **Step 3: Implementar `app/js/main.js`**
  Inicializar tema, renderizar sidebar com barra de progresso por matéria, busca rápida de tópicos, alternância entre visualização de Tópico e Caderno de Questões, e menu mobile.

---

### Task 5: Verificação End-to-End (Dados, Sintaxe e Visualização Real)

**Files:**
- Modify: `app/tests/validate.mjs`

- [ ] **Step 1: Rodar `node app/tests/validate.mjs` validando sintaxe (`node --check`) de todos os arquivos JS e integridade completa dos dados**
- [ ] **Step 2: Verificar visualmente e funcionalmente a aplicação no navegador (abrir `index.html`, checar ausência de erros no console, testar Resumo, Mapa Mental, Modo Escuro e resolução/riscar alternativas no QConcursos)**
