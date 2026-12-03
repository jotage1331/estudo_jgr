(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || {
    edital: [],
    topics: {},
    questions: []
  };

  window.CADERNO_DATA.edital = [
    {
      id: "portugues",
      name: "Português",
      shortName: "Português",
      icon: "book",
      accent: "#2563eb",
      description: "Base gramatical, semântica e interpretação no padrão VUNESP e FGV.",
      topics: [
        { id: "pt-interpretacao", title: "Interpretação de Texto", group: "Compreensão & Semântica" },
        { id: "pt-sinonimos", title: "Sinônimos e Antônimos", group: "Compreensão & Semântica" },
        { id: "pt-sentido", title: "Sentido Próprio e Figurado", group: "Compreensão & Semântica" },
        { id: "pt-pontuacao", title: "Pontuação", group: "Sintaxe & Norma" },
        { id: "pt-classes", title: "Classes de Palavras", group: "Morfologia" },
        { id: "pt-concordancia", title: "Concordância Verbal e Nominal", group: "Sintaxe & Norma" },
        { id: "pt-acentuacao", title: "Acentuação Gráfica", group: "Ortografia" },
        { id: "pt-acordo", title: "Novo Acordo Ortográfico", group: "Ortografia" },
        { id: "pt-crase", title: "Crase", group: "Sintaxe & Norma" }
      ]
    },
    {
      id: "matematica",
      name: "Matemática & Geometria",
      shortName: "Matemática",
      icon: "calc",
      accent: "#16a34a",
      description: "Aritmética, álgebra, grandezas e noções de geometria.",
      topics: [
        { id: "mat-reais", title: "Operações com Números Reais", group: "Aritmética" },
        { id: "mat-mmc-mdc", title: "MMC e MDC", group: "Aritmética" },
        { id: "mat-razao", title: "Razão e Proporção", group: "Proporcionalidade" },
        { id: "mat-porcentagem", title: "Porcentagem", group: "Proporcionalidade" },
        { id: "mat-regra-tres", title: "Regra de Três Simples e Composta", group: "Proporcionalidade" },
        { id: "mat-media", title: "Média Aritmética Simples e Ponderada", group: "Proporcionalidade" },
        { id: "mat-juros", title: "Juros Simples", group: "Álgebra & Finanças" },
        { id: "mat-equacoes", title: "Equação de 1º e 2º Grau", group: "Álgebra & Finanças" },
        { id: "mat-sistemas", title: "Sistema de Equações de 1º Grau", group: "Álgebra & Finanças" },
        { id: "mat-graficos", title: "Relação entre Grandezas: Tabelas e Gráficos", group: "Grandezas" },
        { id: "mat-medidas", title: "Sistemas de Medidas Usuais", group: "Grandezas" },
        { id: "mat-geometria", title: "Noções de Geometria (Forma, Perímetro, Área, Volume, Ângulo e Pitágoras)", group: "Geometria" }
      ]
    },
    {
      id: "rl",
      name: "Raciocínio Lógico",
      shortName: "Raciocínio Lógico",
      icon: "brain",
      accent: "#0d9488",
      description: "Estruturas lógicas, proposições, tabelas-verdade, contagem e conjuntos.",
      topics: [
        { id: "rl-estruturas", title: "Estruturas Lógicas", group: "Lógica" },
        { id: "rl-argumentacao", title: "Lógica de Argumentação (Analogias, Inferências, Deduções e Conclusões)", group: "Lógica" },
        { id: "rl-proposicional", title: "Lógica Sentencial (Proposições, Tabelas-Verdade, Equivalências e De Morgan)", group: "Lógica" },
        { id: "rl-diagramas", title: "Diagramas Lógicos", group: "Lógica" },
        { id: "rl-primeira-ordem", title: "Lógica de Primeira Ordem", group: "Lógica" },
        { id: "rl-contagem", title: "Princípios de Contagem e Probabilidade", group: "Combinatória" },
        { id: "rl-conjuntos", title: "Operações com Conjuntos e Problemas Aritméticos/Geométricos", group: "Conjuntos" }
      ]
    },
    {
      id: "direito",
      name: "Direito & Leis Especiais",
      shortName: "Direito",
      icon: "scale",
      accent: "#ea580c",
      description: "Direitos Humanos, Penal, Processo Penal, Leis Especiais e CPM/CPPM.",
      topics: [
        { id: "dir-cf88", title: "Constituição Federal de 1988", group: "Ciências Jurídicas & DH" },
        { id: "dir-dudh", title: "DUDH (Declaração Universal dos Direitos Humanos)", group: "Ciências Jurídicas & DH" },
        { id: "dir-cadh", title: "CADH (Pacto de São José da Costa Rica)", group: "Ciências Jurídicas & DH" },
        { id: "dir-cp", title: "Direito Penal — Decreto-Lei 2.848/40", group: "Penal & Processual" },
        { id: "dir-cpp", title: "Direito Processual Penal — Decreto-Lei 3.689/41", group: "Penal & Processual" },
        { id: "dir-racismo", title: "Lei nº 7.716/89 — Crimes de Preconceito de Raça ou Cor", group: "Leis Especiais" },
        { id: "dir-eca", title: "Lei nº 8.069/90 — ECA (Art. 103 a 129 e 225 a 258-C)", group: "Leis Especiais" },
        { id: "dir-jecrim", title: "Lei nº 9.099/95 — Juizados Especiais (Art. 60 a 92)", group: "Leis Especiais" },
        { id: "dir-tortura", title: "Lei nº 9.455/97 — Crimes de Tortura", group: "Leis Especiais" },
        { id: "dir-ctb", title: "Lei nº 9.503/97 — CTB (Cap. XV, XVI, XVII e XIX)", group: "Leis Especiais" },
        { id: "dir-armas", title: "Lei nº 10.826/03 — Estatuto do Desarmamento", group: "Leis Especiais" },
        { id: "dir-maria-penha", title: "Lei nº 11.340/06 — Lei Maria da Penha", group: "Leis Especiais" },
        { id: "dir-drogas", title: "Lei nº 11.343/06 — Lei de Drogas (Sisnad)", group: "Leis Especiais" },
        { id: "dir-abuso", title: "Lei nº 13.869/19 — Crimes de Abuso de Autoridade", group: "Leis Especiais" },
        { id: "dir-cpm", title: "Decreto-Lei nº 1.001/69 — CPM (Art. 9º, 149-156, 187-196, 202, 203, 298)", group: "Direito Militar" },
        { id: "dir-cppm", title: "Decreto-Lei nº 1.002/69 — CPPM (Art. 9º, 29, 220-224, 243 e 244)", group: "Direito Militar" }
      ]
    },
    {
      id: "pop",
      name: "POP & Regulamentos PMESP",
      shortName: "POP & Regul.",
      icon: "shield",
      accent: "#7c3aed",
      description: "POPs, RDPM (LC 893/01), I-21-PM, I-36-PM, R-5-PM, PD, DH e NORSOP.",
      topics: [
        { id: "pop-geral", title: "Fundamentos e Estrutura dos POPs PMESP", group: "Procedimentos Operacionais" },
        { id: "pop-rdpm", title: "LC nº 893/01 — Regulamento Disciplinar (RDPM)", group: "Regulamentos PMESP" },
        { id: "pop-i21-i36", title: "I-21-PM (Continências) e I-36-PM (Afastamentos)", group: "Regulamentos PMESP" },
        { id: "pop-pd", title: "Portaria CORREGPM-1/360/13 — Procedimento Disciplinar (PD)", group: "Regulamentos PMESP" },
        { id: "pop-r5", title: "R-5-PM — Regulamento de Uniformes", group: "Regulamentos PMESP" },
        { id: "pop-dh", title: "Manual de Direitos Humanos e Cidadania da PMESP", group: "Doutrina PMESP" },
        { id: "pop-norsop", title: "Diretriz Atividade Delegada e NORSOP (PM3-001/02/20)", group: "Policiamento Ostensivo" }
      ]
    }
  ];
})();
