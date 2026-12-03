# Design — Caderno Interativo de Estudos CFS PMESP

## 1. Intenção e Objetivo
Criar um **Caderno Web Interativo Local** para preparação ao concurso de **Sargentos da PMESP (CFS)**, com foco nas bancas **VUNESP** e **FGV**.

O caderno resolve dois problemas práticos:
1. Centralizar todo o edital em um único lugar organizado por matéria e tópico, priorizando **resumos rápidos** e **mapas mentais visuais** (no padrão de cards de [mp1.png](file:///home/jgruys/Documentos/estudo_jgr/Portugues/mp1.png)).
2. Oferecer uma **ferramenta de resolução de questões estilo QConcursos**, reaproveitando e corrigindo o material já coletado em [Portugues/Tópicos.pdf](file:///home/jgruys/Documentos/estudo_jgr/Portugues/Tópicos.pdf) sem dar spoiler do gabarito.

## 2. Escopo da Fase 1 (Português + Base do Caderno)
### Objetivos (In-Scope)
- Estrutura completa do app web local (HTML/CSS/JS puro, sem servidor nem instalação — abre com duplo-clique em `index.html`).
- Navegação lateral já estruturada com as **5 frentes do edital**:
  1. **Português** (9 tópicos completos nesta Fase 1)
  2. **Matemática & Geometria** (índice do edital pronto para receber conteúdo)
  3. **Raciocínio Lógico** (índice do edital pronto para receber conteúdo)
  4. **Direito & Leis Especiais** (índice do edital pronto para receber conteúdo)
  5. **POP PMESP** (seção pronta para receber os procedimentos operacionais padrão)
- **Conteúdo completo de Português (Fase 1)**:
  - Reaproveitar os 8 tópicos já presentes em `Portugues/Tópicos.pdf`: *Sinônimos e Antônimos*, *Sentido Próprio e Figurado*, *Pontuação*, *Classes de Palavras*, *Crase*, *Concordância Verbal*, *Concordância Nominal*, *Acentuação* e *Novo Acordo Ortográfico* (agrupando Concordância Verbal e Nominal sob Concordância ou como subtópicos claros).
  - Adicionar **Interpretação de Texto** (presente no edital da planilha e ausente no PDF).
  - Revisar e corrigir imprecisões técnicas do PDF (ex.: `coerdeiro` sem hífen, `bússola`, `alguém`) e ajustar questões com gabarito ambíguo para o padrão de **5 alternativas (A–E)** típico de VUNESP/FGV.
- **3 visualizações por tópico**:
  1. **Resumo Rápido:** teoria enxuta, quadros de "Chave de Ouro", "Onde a banca engana (VUNESP/FGV)" e exemplos certos/errados.
  2. **Mapa Mental Visual:** layout em cards coloridos de alta densidade inspirado no `mp1.png`, com botão para imprimir/exportar em PDF limpo.
  3. **Questões do Tópico:** resolução interativa com feedback imediato e comentário por alternativa.
- **Modo Caderno de Questões (Estilo QConcursos):**
  - Filtros por **Matéria**, **Tópico**, **Banca** (VUNESP / FGV / Outras) e **Status** (Todas, Não resolvidas, Erradas, Certas).
  - Recurso de **riscar/eliminar alternativas** (ícone de tesoura ou botão de descarte por alternativa).
  - Botão **Responder** revelando acerto/erro e **comentário completo** somente após a resposta.
  - Persistência local (`localStorage`) de progresso de estudo (tópicos marcados como estudados) e histórico de questões (acertos, erros e % de aproveitamento), com opção de resetar estatísticas.

### Não-Objetivos (Out-of-Scope nesta fase)
- Backend, banco de dados remoto ou login/autenticação.
- Preenchimento do conteúdo detalhado de Matemática, RL, Direito e POP (serão adicionados nas próximas fases, um bloco por vez, usando exatamente a mesma estrutura de dados).

### Anti-Objetivos (O que evitaremos)
- Não exigir `npm install` ou servidor HTTP para abrir o caderno (abrir via `file://` precisa funcionar sem erros de CORS).
- Não misturar gabarito aberto junto ao enunciado da questão.
- Não criar paredes de texto longas: todo resumo deve ser escaneável em 2–3 minutos.

## 3. Abordagens Consideradas
1. **Caderno Web Interativo Local (HTML/CSS/JS puro)** *(Escolhida)*: abre direto no navegador, entrega experiência estilo QConcursos + mapas mentais padronizados em cards + resumo limpo.
2. **Arquivos Markdown + Mapas em HTML/PNG**: mais simples para editar em Obsidian, mas sem resolução interativa de questões nem filtros/estatísticas.
3. **Híbrido (Markdown + Gerador/Visualizador)**: adiciona etapa extra de build/sincronização sem ganho imediato.

## 4. Arquitetura e Decisões Técnicas (Minhas Propostas)
- **Compatibilidade `file://` (sem CORS):** os dados de cada matéria ficam em arquivos JS modulares (`app/data/portugues.js`, `app/data/edital.js`, etc.) que registram seu conteúdo em um objeto global `window.CADERNO_DATA`, carregados via `<script>` no `index.html`.
- **Estrutura de pastas sugerida:**
  ```text
  estudo_jgr/
  ├── index.html                  # Entrada principal (abre direto no navegador)
  ├── app/
  │   ├── css/
  │   │   ├── style.css           # Layout principal, tema claro/escuro, cards
  │   │   ├── mindmap.css         # Estilo visual dos mapas mentais (inspirado no mp1.png) + @media print
  │   │   └── quiz.css            # Interface estilo QConcursos (filtros, riscar alternativa, estatísticas)
  │   ├── js/
  │   │   ├── state.js            # Persistência em localStorage (progresso + histórico de questões)
  │   │   ├── render-study.js     # Renderização do Resumo Rápido e Mapa Mental
  │   │   ├── render-quiz.js      # Motor de questões estilo QConcursos
  │   │   └── main.js             # Navegação, busca rápida, tema e inicialização
  │   └── data/
  │       ├── edital.js           # Estrutura das 5 matérias e todos os tópicos da planilha
  │       └── portugues.js        # Conteúdo completo, mapas mentais e banco de questões de Português
  ├── Portugues/                  # Arquivos de referência originais (mp1.png, Tópicos.pdf) preservados
  ├── Matematica/
  ├── RL/
  ├── Direito/
  └── Pop/
  ```
- **Tema visual:** modo claro limpo (ideal para leitura longa e impressão dos mapas mentais, similar ao `mp1.png`) com alternância opcional para **modo escuro** (confortável para estudo noturno, similar ao seu PDF do Notion).
- **Foco imediato:** entregar o motor completo do caderno + **Português 100% populado** (resumos revisados, mapas mentais em cards para cada tópico e ~30–40 questões comentadas padrão VUNESP/FGV, aproveitando e corrigindo as do PDF).
