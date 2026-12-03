(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [] };

  var T = window.CADERNO_DATA.topics;

  T["pt-interpretacao"] = {
    id: "pt-interpretacao",
    subjectId: "portugues",
    title: "Interpretação de Texto",
    subtitle: "Compreensão literal vs. inferência — o carro-chefe da FGV e da VUNESP",
    summary: {
      goldenKey: "Compreensão está ESCRITA no texto; Interpretação é DEDUZIDA a partir do texto, sem inventar nada fora dele.",
      bancaFocus: {
        vunesp: "Costuma cobrar compreensão direta, retomada de pronomes (coesão) e reescrita mantendo o sentido original.",
        fgv: "Pesada em inferência, ironia, tese do autor, pressupostos/subentendidos e identificação de extrapolação."
      },
      sections: [
        {
          heading: "1. Compreensão vs. Interpretação",
          items: [
            { label: "Compreensão (no texto)", text: "O comando diz 'Segundo o texto...', 'O autor afirma que...'. A resposta está explícita, apenas parafraseada." },
            { label: "Interpretação (além do texto, com base nele)", text: "O comando diz 'Infere-se que...', 'Depreende-se que...'. Exige conclusão lógica sustentada pelas pistas do texto." }
          ]
        },
        {
          heading: "2. Os 3 Erros Clássicos que Eliminam Alternativas",
          items: [
            { label: "Extrapolação", text: "Vai além do que o texto autoriza (traz conhecimento de fora ou exagera com 'sempre', 'nunca', 'exclusivamente')." },
            { label: "Redução", text: "Pega apenas um detalhe secundário e trata como se fosse a ideia central do texto." },
            { label: "Contradição", text: "Afirma o oposto do texto ou inverte relação de causa e consequência." }
          ]
        },
        {
          heading: "3. Pistas de Ouro na Leitura de Prova",
          items: [
            { label: "Leia o comando antes do texto", text: "Saber o que a questão pede direciona seus olhos para o parágrafo certo." },
            { label: "Atenção a conectivos argumentativos", text: "Mas, porém, contudo, embora e entretanto introduzem a tese principal ou a virada de raciocínio do autor." },
            { label: "Pressupostos vs. Subentendidos", text: "Pressuposto tem marca linguística ('Ele PAROU de fumar' → antes fumava). Subentendido depende do contexto/tom." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • INTERPRETAÇÃO",
      subtitle: "COMPREENSÃO, INFERÊNCIA E PEGADINHAS",
      goldenKey: "CHAVE DE OURO: A alternativa certa respeita o texto sem exagerar (extrapolar), sem diminuir (reduzir) e sem inverter (contradizer).",
      blocks: [
        {
          section: "BLOCO 1 • COMO LER E DECIDIR",
          cards: [
            { color: "green", badge: "1. COMPREENSÃO", heading: "Está escrito no texto (paráfrase):", bullets: ["✓ Comandos: 'Segundo o texto', 'O autor afirma'.", "✓ Volte ao parágrafo citado e confira linha a linha."] },
            { color: "blue", badge: "2. INTERPRETAÇÃO", heading: "Dedução lógica com base no texto:", bullets: ["✓ Comandos: 'Infere-se', 'Depreende-se', 'Conclui-se'.", "✓ Precisa ter lastro nas pistas do texto, nunca achismo."] },
            { color: "purple", badge: "3. CONECTIVOS-CHAVE", heading: "Onde o autor esconde a tese:", bullets: ["✓ Oposição: mas, porém, contudo, entretanto (o que vem DEPOIS pesa mais).", "✓ Concessão: embora, conquanto, ainda que (quebra de expectativa)."] }
          ]
        },
        {
          section: "BLOCO 2 • OS 3 ERROS DA BANCA",
          cards: [
            { color: "red", badge: "4. EXTRAPOLAÇÃO", heading: "Diz mais do que o texto permite:", bullets: ["✗ Desconfie de absolutos: 'sempre', 'nunca', 'apenas', 'todos'.", "✗ Verdade no mundo real ≠ verdade no texto."] },
            { color: "amber", badge: "5. REDUÇÃO & CONTRADIÇÃO", heading: "Distorção de foco ou sentido:", bullets: ["✗ Redução: trata exemplo isolado como tese geral.", "✗ Contradição: troca causa por consequência."] },
            { color: "teal", badge: "6. PRESSUPOSTO", heading: "Informação implícita garantida:", bullets: ["✓ 'Ainda estuda' → pressupõe que já estudava antes.", "✓ 'Deixou de patrulhar' → pressupõe que patrulhava."] }
          ]
        }
      ]
    }
  };

  T["pt-sinonimos"] = {
    id: "pt-sinonimos",
    subjectId: "portugues",
    title: "Sinônimos e Antônimos",
    subtitle: "Semântica contextual, vocabulário erudito, parônimos e homônimos",
    summary: {
      goldenKey: "A banca nunca cobra dicionário isolado: o sinônimo certo precisa manter o sentido E a classe gramatical DENTRO da frase.",
      bancaFocus: {
        vunesp: "Ama substituir uma palavra destacada por um sinônimo/antônimo mantendo o sentido no contexto.",
        fgv: "Explora parônimos (ratificar/retificar), nuance de intensidade e palavras eruditas (inexorável, frugal, efêmero)."
      },
      sections: [
        {
          heading: "1. Sinônimos (Relação de Semelhança)",
          items: [
            { label: "Perfeitos", text: "Significado idêntico em qualquer contexto. Ex.: léxico / vocabulário; morrer / falecer." },
            { label: "Imperfeitos", text: "Significado próximo, mas depende do contexto ou intensidade. Ex.: feliz / alegre; extinguir / apagar." },
            { label: "Eruditas campeãs de prova", text: "Inexorável = implacável, inevitável | Frugal = simples, sóbrio, moderado | Efêmero = passageiro, transitório." }
          ]
        },
        {
          heading: "2. Antônimos (Relação de Oposição)",
          items: [
            { label: "Por palavra diferente ou prefixo", text: "Bom ↔ mau; feliz ↔ infeliz; fazer ↔ desfazer; normal ↔ anormal." },
            { label: "Pares eruditos frequentes", text: "Altruísmo ↔ Egoísmo | Protelar (adiar) ↔ Adiantar | Supérfluo ↔ Essencial | Insípido ↔ Saboroso." }
          ]
        },
        {
          heading: "3. Onde a Banca Engana: Parônimos e Homônimos",
          items: [
            { label: "Parônimos (parecidos na escrita/som)", text: "Emergir (vir à tona) ≠ Imergir (afundar) | Emigrar (sair) ≠ Imigrar (entrar) | Retificar (corrigir) ≠ Ratificar (confirmar) | Tráfego (trânsito) ≠ Tráfico (ilegal) | Deferir (conceder) ≠ Diferir (divergir)." },
            { label: "Homônimos (mesmo som, sentido diferente)", text: "Sessão (reunião/tempo) ≠ Cessão (ato de ceder) ≠ Seção/Secção (divisão) | Cassar (anular) ≠ Caçar (perseguir) | Conserto (reparo) ≠ Concerto (música)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • SINÔNIMOS & ANTÔNIMOS",
      subtitle: "CONTEXTO, ERUDITAS E PARÔNIMOS",
      goldenKey: "CHAVE DE OURO: Leia a frase inteira trocando a palavra. Sinônimo certo preserva sentido + classe gramatical no contexto!",
      blocks: [
        {
          section: "BLOCO 1 • SEMÂNTICA & VOCABULÁRIO",
          cards: [
            { color: "green", badge: "1. SINÔNIMOS", heading: "Semelhança de sentido:", bullets: ["✓ Perfeitos: léxico = vocabulário.", "✓ Imperfeitos: dependem do contexto (extinguir / apagar)."] },
            { color: "blue", badge: "2. ERUDITAS DE PROVA", heading: "Decore o trio clássico:", bullets: ["✓ Inexorável = implacável, inevitável.", "✓ Frugal = simples, moderado.", "✓ Efêmero = passageiro, transitório."] },
            { color: "purple", badge: "3. ANTÔNIMOS", heading: "Oposição direta ou por prefixo:", bullets: ["✓ Altruísmo ↔ Egoísmo | Supérfluo ↔ Essencial.", "✓ Protelar (adiar) ↔ Adiantar (antecipar)."] }
          ]
        },
        {
          section: "BLOCO 2 • PEGADINHAS DE ESCRITA",
          cards: [
            { color: "amber", badge: "4. PARÔNIMOS", heading: "Parecidos na forma, sentidos opostos:", bullets: ["✓ Retificar (corrigir) ≠ Ratificar (confirmar).", "✓ Deferir (conceder) ≠ Diferir (divergir).", "✓ Tráfego (trânsito) ≠ Tráfico (crime)."] },
            { color: "red", badge: "5. HOMÔNIMOS", heading: "Mesmo som, grafia/sentido diferente:", bullets: ["✓ Sessão (reunião) ≠ Cessão (ceder) ≠ Seção (setor).", "✓ Cassar (revogar) ≠ Caçar (animais).", "✓ Conserto (reparo) ≠ Concerto (musical)."] },
            { color: "teal", badge: "6. EMERGIR vs IMERGIR", heading: "Dica de prefixo (E = fora / I = dentro):", bullets: ["✓ Emergir = vir à tona / Emigrar = sair do país.", "✓ Imergir = afundar / Imigrar = entrar no país."] }
          ]
        }
      ]
    }
  };

  T["pt-sentido"] = {
    id: "pt-sentido",
    subjectId: "portugues",
    title: "Sentido Próprio e Figurado",
    subtitle: "Denotação, Conotação e as 4 Figuras de Linguagem mais cobradas",
    summary: {
      goldenKey: "Denotação (D) = Dicionário (literal, objetivo). Conotação (C) = Criativo / Coração (figurado, simbólico).",
      bancaFocus: {
        vunesp: "Pede para identificar qual alternativa traz palavra em sentido próprio (denotativo) ou figurado (conotativo).",
        fgv: "Mistura conotação com figuras de linguagem (metáfora, metonímia, personificação e ironia)."
      },
      sections: [
        {
          heading: "1. Sentido Próprio (Denotação)",
          items: [
            { label: "Definição", text: "Uso real, literal, objetivo e unívoco da palavra — típico de manuais, leis, BOs e notícias." },
            { label: "Exemplos", text: "'O leão caçou sua presa na savana.' (animal real) | 'A faxineira varreu o lixo da sala.' (resíduo físico)." }
          ]
        },
        {
          heading: "2. Sentido Figurado (Conotação)",
          items: [
            { label: "Definição", text: "Uso amplo, subjetivo, expressivo ou emocional — depende do contexto (polissêmica)." },
            { label: "Exemplos", text: "'Aquele policial é um leão em serviço.' (destemido) | 'Você só fala lixo!' (bobagens)." }
          ]
        },
        {
          heading: "3. As 4 Figuras de Linguagem que Mais Caem",
          items: [
            { label: "Metáfora", text: "Comparação implícita (SEM conectivo 'como'). Ex.: 'Seus olhos são faróis na noite.'" },
            { label: "Comparação", text: "Comparação explícita (COM conectivo: como, tal qual, feito). Ex.: 'Seus olhos são como faróis.'" },
            { label: "Metonímia", text: "Substituição por proximidade lógica (autor pela obra, continente pelo conteúdo). Ex.: 'Li Machado de Assis' / 'Comi dois pratos'." },
            { label: "Prosopopeia (Personificação)", text: "Atribuir ações ou sentimentos humanos a seres inanimados/irracionais. Ex.: 'O vento uivava de raiva' / 'As paredes testemunharam'." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • DENOTAÇÃO & CONOTAÇÃO",
      subtitle: "SENTIDO PRÓPRIO, FIGURADO E FIGURAS",
      goldenKey: "CHAVE DE OURO: D de Denotação = Dicionário (fato real). C de Conotação = Criativo/Coração (sentido figurado).",
      blocks: [
        {
          section: "BLOCO 1 • PRÓPRIO vs FIGURADO",
          cards: [
            { color: "green", badge: "1. DENOTAÇÃO (D)", heading: "Sentido literal, objetivo, de dicionário:", bullets: ["✓ 'Bebeu muita água durante o dia.'", "✓ Linguagem de leis, relatórios e notícias."] },
            { color: "purple", badge: "2. CONOTAÇÃO (C)", heading: "Sentido figurado, expressivo, contextual:", bullets: ["✓ 'A inflação devorou o salário.'", "✓ 'Ele tem um coração de pedra.'"] }
          ]
        },
        {
          section: "BLOCO 2 • 4 FIGURAS CAMPEÃS",
          cards: [
            { color: "blue", badge: "3. METÁFORA", heading: "Comparação IMPLÍCITA (sem 'como'):", bullets: ["✓ 'Seus olhos são faróis na noite.'", "✗ Não confunda com Comparação ('são COMO faróis')."] },
            { color: "teal", badge: "4. COMPARAÇÃO", heading: "Comparação EXPLÍCITA (com conectivo):", bullets: ["✓ Usa: como, tal qual, feito, assim como.", "✓ 'Age feito um furacão.'"] },
            { color: "amber", badge: "5. METONÍMIA", heading: "Troca por proximidade de sentido:", bullets: ["✓ Autor pela obra: 'Li Machado de Assis.'", "✓ Continente pelo conteúdo: 'Tomou dois copos.'"] },
            { color: "red", badge: "6. PERSONIFICAÇÃO", heading: "Característica humana em ser inanimado:", bullets: ["✓ Também chamada de Prosopopeia.", "✓ 'As paredes testemunharam anos de solidão.'"] }
          ]
        }
      ]
    }
  };

  T["pt-pontuacao"] = {
    id: "pt-pontuacao",
    subjectId: "portugues",
    title: "Pontuação",
    subtitle: "Uso da vírgula: proibições absolutas, casos obrigatórios e facultativos",
    summary: {
      goldenKey: "Regra de Ouro (Proibição Absoluta): NUNCA separe com UMA única vírgula o Sujeito do Verbo, nem o Verbo do seu Complemento!",
      bancaFocus: {
        vunesp: "Cobra muito vírgula entre sujeito e verbo (errado), termo intercalado com vírgula dupla e adjunto adverbial deslocado.",
        fgv: "Explora mudança de sentido com a vírgula (ex.: oração adjetiva restritiva vs. explicativa) e vírgula marcando elipse."
      },
      sections: [
        {
          heading: "1. Quando NÃO Usar Vírgula (Proibidos)",
          items: [
            { label: "Entre Sujeito e Verbo", text: "✗ 'A aprovação no concurso, exige dedicação.' → ✓ 'A aprovação no concurso exige dedicação.'" },
            { label: "Entre Verbo e Complemento (OD/OI)", text: "✗ 'O policial salvou, a vítima.' → ✓ 'O policial salvou a vítima.'" },
            { label: "Entre Nome e Complemento/Adjunto", text: "✗ 'A leitura, de livros é essencial.' → ✓ 'A leitura de livros é essencial.'" }
          ]
        },
        {
          heading: "2. Quando a Vírgula é OBRIGATÓRIA",
          items: [
            { label: "Vocativo (chamamento)", text: "✓ 'Não se esqueça de revisar, candidato.' / 'Sargento, apresente o relatório.'" },
            { label: "Aposto Explicativo", text: "✓ 'Machado de Assis, grande escritor brasileiro, fundou a ABL.'" },
            { label: "Termo Intercalado (vírgula dupla)", text: "✓ 'Determinou-se, após a análise das imagens, a identificação.' (Se abre com vírgula, tem de fechar!)" },
            { label: "Adjunto Adverbial Deslocado LONGO (3+ palavras)", text: "✓ 'Na biblioteca do quartel, eu estudei muito.'" },
            { label: "Enumeração & Elipse (Zeugma)", text: "✓ 'Comprou canetas, lápis e cadernos.' | ✓ 'Eu prefiro Português; ela, Matemática.' (vírgula = 'prefere')." },
            { label: "Conjunções Adversativas / Conclusivas", text: "✓ 'Estudou muito, porém não revisou.' / 'Confessou, portanto será responsabilizado.'" }
          ]
        },
        {
          heading: "3. Caso Facultativo",
          items: [
            { label: "Adjunto Adverbial Deslocado CURTO (1 ou 2 palavras)", text: "✓ 'Ontem, eu estudei.' OU ✓ 'Ontem eu estudei.' (Ambas corretas)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • PONTUAÇÃO (VÍRGULA)",
      subtitle: "PROIBIÇÕES, OBRIGATÓRIAS E FACULTATIVAS",
      goldenKey: "CHAVE DE OURO: Ordem direta (Sujeito + Verbo + Complemento) NÃO tem vírgula no meio. Termo intercalado exige VÍRGULA DUPLA!",
      blocks: [
        {
          section: "BLOCO 1 • PROIBIÇÕES & INTERCALAÇÃO",
          cards: [
            { color: "red", badge: "1. PROIBIDO SEPARAR", heading: "Nunca use 1 vírgula entre:", bullets: ["✗ Sujeito e Verbo ('O prefeito, declarou...').", "✗ Verbo e Objeto ('Trouxeram, os documentos').", "✗ Nome e Complemento ('A leitura, de livros')."] },
            { color: "amber", badge: "2. VÍRGULA DUPLA", heading: "Termo intercalado abre E fecha:", bullets: ["✓ 'Os alunos, que estudaram muito, passaram.'", "✗ Nunca coloque só uma vírgula separando sujeito e verbo!"] },
            { color: "teal", badge: "3. FACULTATIVO", heading: "Adjunto adverbial deslocado CURTO:", bullets: ["✓ 1 ou 2 palavras: 'Ontem, estudei' ou 'Ontem estudei'.", "✓ Longo (3+ palavras) deslocado = OBRIGATÓRIA."] }
          ]
        },
        {
          section: "BLOCO 2 • USOS OBRIGATÓRIOS",
          cards: [
            { color: "green", badge: "4. VOCATIVO & APOSTO", heading: "Isolamento obrigatório:", bullets: ["✓ Vocativo (chamamento): 'Estude, candidato!'", "✓ Aposto explicativo: 'O policial, astuto e rápido, agiu.'"] },
            { color: "blue", badge: "5. ELIPSE & ENUMERAÇÃO", heading: "Substituição de verbo e listas:", bullets: ["✓ Elipse: 'Eu prefiro Direito; ele, Matemática.'", "✓ Enumeração: 'Caneta, lápis, borracha e caderno.'"] },
            { color: "purple", badge: "6. CONJUNÇÕES", heading: "Adversativas e Conclusivas:", bullets: ["✓ Antes de mas, porém, contudo, portanto, logo.", "✓ 'Estudou muito, porém faltou revisão.'"] }
          ]
        }
      ]
    }
  };

  T["pt-classes"] = {
    id: "pt-classes",
    subjectId: "portugues",
    title: "Classes de Palavras",
    subtitle: "Morfologia contextual: 6 variáveis, 4 invariáveis, substantivação e os 4 usos do 'A'",
    summary: {
      goldenKey: "A classe gramatical depende da FUNÇÃO da palavra na frase (contexto), não do rótulo isolado no dicionário.",
      bancaFocus: {
        vunesp: "Foca muito em conjunções (concessivas como 'conquanto', adversativas, causais), advérbio vs. adjetivo e substantivação.",
        fgv: "Cobra distinção fina entre os valores do 'A', do 'QUE' e do 'SE', além de mudança de classe pelo contexto."
      },
      sections: [
        {
          heading: "1. Grupo das 6 Variáveis (Flexionam em gênero/número/pessoa)",
          items: [
            { label: "Substantivo", text: "Nomeia seres, objetos, sentimentos, ações. É o núcleo. Ex.: 'O bombeiro realizou o salvamento.'" },
            { label: "Artigo", text: "Determina (o, a, os, as) ou indetermina (um, uma, uns, umas) o substantivo." },
            { label: "Adjetivo", text: "Caracteriza/qualifica o substantivo. Ex.: 'Profissional dedicado.'" },
            { label: "Numeral", text: "Quantidade exata, ordem, multiplicação ou fração. Ex.: 'Primeiro colocado.'" },
            { label: "Pronome", text: "Substitui ou acompanha o substantivo, indicando a pessoa do discurso." },
            { label: "Verbo", text: "Ação, estado, mudança de estado ou fenômeno da natureza (flexiona em tempo, modo, número e pessoa)." }
          ]
        },
        {
          heading: "2. Grupo das 4 Invariáveis (Nunca vão para o plural/feminino)",
          items: [
            { label: "Advérbio", text: "Modifica verbo, adjetivo ou outro advérbio (tempo, modo, intensidade...). Ex.: 'Estavam muito cansados.'" },
            { label: "Preposição", text: "Liga palavras subordinando-as (a, com, de, em, por, para, sob, sobre...)." },
            { label: "Conjunção", text: "Liga orações estabelecendo sentido (adição, oposição, causa, concessão). Ex.: Conquanto = embora / ainda que." },
            { label: "Interjeição", text: "Expressa emoções ou apelos súbitos. Ex.: 'Ufa!', 'Atenção!'." }
          ]
        },
        {
          heading: "3. Onde a Banca Engana: Mudança de Classe & Os 4 'As'",
          items: [
            { label: "Substantivação", text: "Qualquer palavra precedida de artigo/pronome vira SUBSTANTIVO. Ex.: 'O olhar da criança' | 'Um não como resposta'." },
            { label: "Advérbio vs. Pronome/Adjetivo ('muito')", text: "'Muitas pessoas' (acompanha substantivo → pronome indefinido, varia) vs. 'Muito cansados' (modifica adjetivo → advérbio, invariável)." },
            { label: "Os 4 usos do 'A'", text: "1) Artigo (antes de subst. fem.: 'a proposta'); 2) Preposição (invariável: 'favorável a mudanças'); 3) Pronome Oblíquo (= ela: 'não a vi'); 4) Pronome Demonstrativo (= aquela: 'igual à que tenho')." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CLASSES DE PALAVRAS",
      subtitle: "MORFOLOGIA NO CONTEXTO DA FRASE",
      goldenKey: "CHAVE DE OURO: 6 Variáveis (SANPPV) + 4 Invariáveis (APCI). Antes de classificar, veja QUEM a palavra modifica!",
      blocks: [
        {
          section: "BLOCO 1 • VARIÁVEIS vs INVARIÁVEIS",
          cards: [
            { color: "green", badge: "1. 6 VARIÁVEIS", heading: "Mudam de forma para concordar:", bullets: ["✓ Substantivo (núcleo), Artigo, Adjetivo.", "✓ Numeral, Pronome, Verbo."] },
            { color: "blue", badge: "2. 4 INVARIÁVEIS", heading: "Congeladas (sem plural/feminino):", bullets: ["✓ Advérbio (modifica verbo/adj/adv).", "✓ Preposição, Conjunção, Interjeição."] },
            { color: "purple", badge: "3. CONJUNÇÕES DE PROVA", heading: "As mais cobradas em VUNESP/FGV:", bullets: ["✓ Conquanto / Posto que / Embora = CONCESSÃO.", "✓ Todavia / Contudo / Entretanto = OPOSIÇÃO."] }
          ]
        },
        {
          section: "BLOCO 2 • PEGADINHAS CLÁSSICAS",
          cards: [
            { color: "amber", badge: "4. SUBSTANTIVAÇÃO", heading: "Artigo/pronome transforma em substantivo:", bullets: ["✓ 'O olhar dela' (olhar = substantivo, não verbo).", "✓ 'O muito com Deus é muito' (1º muito = substantivo)."] },
            { color: "red", badge: "5. OS 4 USOS DO 'A'", heading: "Diferencie na hora:", bullets: ["✓ Artigo: 'a proposta' | Preposição: 'a mudanças'.", "✓ Oblíquo (= ela): 'não a vi' | Demonstrativo (= aquela): 'igual à que'."] },
            { color: "teal", badge: "6. MUITO: ADJ vs ADV", heading: "Olhe a palavra seguinte:", bullets: ["✓ Antes de substantivo: varia ('muitas pessoas').", "✓ Antes de verbo/adjetivo: invariável ('muito cansados')."] }
          ]
        }
      ]
    }
  };

  T["pt-concordancia"] = {
    id: "pt-concordancia",
    subjectId: "portugues",
    title: "Concordância Verbal e Nominal",
    subtitle: "Verbos impessoais, partícula SE, palavras especiais e adjetivos compostos",
    summary: {
      goldenKey: "Verbal: o verbo concorda com o NÚCLEO do sujeito (exceto impessoais → sempre singular). Nominal: satélites concordam com o substantivo (advérbio nunca varia).",
      bancaFocus: {
        vunesp: "Ama HAVER/FAZER impessoais (incluindo locuções: 'Deve haver'), partícula SE ('Trata-se de' vs. 'Alugam-se') e anexo/meio/bastante.",
        fgv: "Cobra sujeito posposto, sujeito oracional (singular) e diferença entre 'haver' (impessoal) e 'existir' (pessoal, vai ao plural!)."
      },
      sections: [
        {
          heading: "1. Concordância Verbal — Verbos Impessoais (Sempre 3ª do Singular)",
          items: [
            { label: "HAVER (existir, ocorrer, tempo)", text: "✗ 'Houveram acidentes.' → ✓ 'Houve acidentes.' | Atenção: EXISTIR é pessoal → ✓ 'Podem existir soluções.'" },
            { label: "FAZER (tempo decorrido ou clima)", text: "✗ 'Fazem dois meses.' → ✓ 'Faz dois meses.'" },
            { label: "Locuções Verbais com Impessoal", text: "O auxiliar contamina-se e fica no singular! ✗ 'Devem haver vagas.' → ✓ 'Deve haver vagas.' / ✓ 'Deve fazer dez anos.'" }
          ]
        },
        {
          heading: "2. Concordância Verbal — Partícula SE e Casos Especiais",
          items: [
            { label: "SE = Partícula Apassivadora (VTD)", text: "Verbo concorda com o sujeito paciente! ✓ 'Reformaram-se as viaturas' (= As viaturas foram reformadas) | ✓ 'Vendem-se casas'." },
            { label: "SE = Índice de Indeterminação (VTI / VI / VL)", text: "Com preposição, verbo OBRIGATORIAMENTE no singular! ✓ 'Trata-se de assuntos urgentes' | ✓ 'Precisa-se de policiais'." },
            { label: "Sujeito Posposto & Expressões Partitivas", text: "Sujeito composto depois do verbo: plural ou mais próximo ('Chegaram/Chegou o diretor e o sargento'). 'A maioria dos candidatos aprovou / aprovaram' (ambos corretos)." }
          ]
        },
        {
          heading: "3. Concordância Nominal — Palavras Especiais",
          items: [
            { label: "ANEXO, INCLUSO, OBRIGADO, MESMO", text: "Concordam normalmente: 'As cópias seguem anexas' | 'Elas mesmas assinaram'. Cuidado: 'EM ANEXO' é invariável ('Seguem em anexo as vistorias')." },
            { label: "BASTANTE, MEIO, BARATO, CARO", text: "Como ADJETIVO (ref. a substantivo) → variam ('meia pizza', 'bastantes dificuldades'). Como ADVÉRBIO (ref. a verbo/adj.) → invariáveis ('meio apreensivas', 'custaram caro')." },
            { label: "MENOS e ALERTA", text: "SEMPRE invariáveis! ✓ 'Havia menos vagas' (nunca 'menas') | ✓ 'Os policiais mantiveram-se alerta'." },
            { label: "Adjetivos Compostos & Cores", text: "Em regra, só o último varia ('clínicas médico-cirúrgicas'). Cor com substantivo no 2º elemento é INVARIÁVEL ('camisas verde-abacate', 'ternos azul-marinho')." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CONCORDÂNCIA",
      subtitle: "VERBAL (IMPESSOAIS & SE) + NOMINAL",
      goldenKey: "CHAVE DE OURO: HAVER (existir) e FAZER (tempo) ficam no SINGULAR (e o auxiliar também!). EXISTIR vai ao PLURAL normalmente.",
      blocks: [
        {
          section: "BLOCO 1 • CONCORDÂNCIA VERBAL",
          cards: [
            { color: "red", badge: "1. IMPESSOAIS", heading: "Sempre 3ª pessoa do singular:", bullets: ["✓ Houve reclamações / Faz cinco anos.", "✓ Deve haver vagas / Deve fazer dez anos.", "✓ EXISTIR varia: 'Podem existir soluções.'"] },
            { color: "green", badge: "2. PARTÍCULA 'SE'", heading: "Olhe se tem preposição:", bullets: ["✓ VTD + SE (voz passiva → concorda): 'Reformaram-se as viaturas.'", "✓ VTI + SE (indeterminado → singular): 'Trata-se de questões.'"] },
            { color: "blue", badge: "3. PARTITIVAS & POSPOSTO", heading: "Dupla possibilidade aceita:", bullets: ["✓ 'A maioria dos alunos passou / passaram.'", "✓ 'Chegou / Chegaram o diretor e o coordenador.'"] }
          ]
        },
        {
          section: "BLOCO 2 • CONCORDÂNCIA NOMINAL",
          cards: [
            { color: "amber", badge: "4. ANEXO / MESMO", heading: "Variam, exceto 'em anexo':", bullets: ["✓ 'Seguem anexas as cópias' / 'Elas mesmas'.", "✓ 'EM ANEXO' não varia: 'Seguem em anexo as fotos.'"] },
            { color: "purple", badge: "5. MEIO / BASTANTE", heading: "Adjetivo varia; Advérbio congela:", bullets: ["✓ 'Bastantes (= muitas) dificuldades' / 'Meia pizza'.", "✓ 'Elas estavam meio (= um pouco) cansadas.'"] },
            { color: "teal", badge: "6. MENOS, ALERTA & CORES", heading: "Invariáveis clássicos:", bullets: ["✓ Sempre invariáveis: 'menos vagas', 'ficaram alerta'.", "✓ Cor + substantivo não varia: 'camisas verde-abacate', 'azul-marinho'."] }
          ]
        }
      ]
    }
  };

  T["pt-acentuacao"] = {
    id: "pt-acentuacao",
    subjectId: "portugues",
    title: "Acentuação Gráfica",
    subtitle: "Proparoxítonas, o jogo dos opostos (Oxítonas vs. Paroxítonas), Hiatos e Ditongos",
    summary: {
      goldenKey: "Oxítonas e Paroxítonas são OPOSTAS: decore as oxítonas (A, E, O, EM/ENS) — as paroxítonas acentuam-se quando terminam em QUALQUER outra coisa!",
      bancaFocus: {
        vunesp: "Adora pedir 'assinale a alternativa em que todas as palavras são acentuadas pela MESMA regra'.",
        fgv: "Mistura paroxítona terminada em ditongo crescente (história, água) com hiato (saúde, país) e ditongo aberto (herói vs. ideia)."
      },
      sections: [
        {
          heading: "1. A Regra Absoluta: Proparoxítonas",
          items: [
            { label: "Todas são acentuadas!", text: "Sílaba tônica na antepenúltima → acento obrigatório sem exceção. Ex.: mé-di-co, sí-la-ba, trá-fe-go, bús-so-la." }
          ]
        },
        {
          heading: "2. O Jogo dos Opostos (Monossílabos, Oxítonas e Paroxítonas)",
          items: [
            { label: "Monossílabos Tônicos", text: "Terminados em A, E, O (seguidos ou não de S). Ex.: pá, pé, pó, três, há." },
            { label: "Oxítonas (última tônica)", text: "Terminadas em A, E, O (s), EM, ENS. Ex.: ca-fé, ji-ló, al-guém, tam-bém, pa-ra-béns." },
            { label: "Paroxítonas (penúltima tônica)", text: "Terminadas em L, N, R, X, PS, US, I(s), UM/UNS, Ã(s), ÃO(s) e Ditongo. Ex.: fá-cil, pó-len, ca-rá-ter, tó-rax, bí-ceps, ví-rus, jú-ri, ál-bum, ór-fão, á-gua, his-tó-ria." }
          ]
        },
        {
          heading: "3. Regras Especiais Campeãs de Prova",
          items: [
            { label: "Regra do Hiato (I e U tônicos)", text: "Acentuam-se I e U tônicos sozinhos na sílaba ou seguidos de S. Ex.: sa-ú-de, sa-í-da, ba-ú, pa-í-s. Exceções: antes de NH (rainha) ou após ditongo em paroxítona (feiura)." },
            { label: "Ditongos Abertos (ÉI, ÓI, ÉU)", text: "Acentuam-se APENAS em oxítonas e monossílabos (pa-péis, her-ói, cha-péu, dói). Perderam acento nas paroxítonas (ideia, assembleia, heroico, apoio)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • ACENTUAÇÃO GRÁFICA",
      subtitle: "REGRA GERAL, HIATOS E DITONGOS ABERTOS",
      goldenKey: "CHAVE DE OURO: Proparoxítona = TODAS. Oxítona = A, E, O, EM/ENS. Paroxítona = o OPOSTO (L, N, R, X, PS, I/US, UM, ÃO, Ditongo).",
      blocks: [
        {
          section: "BLOCO 1 • POSIÇÃO DA SÍLABA TÔNICA",
          cards: [
            { color: "green", badge: "1. PROPAROXÍTONAS", heading: "Antepenúltima tônica — 100% acentuadas:", bullets: ["✓ mé-di-co, sí-la-ba, trá-fe-go, bús-so-la.", "✓ Sem exceção na língua portuguesa."] },
            { color: "blue", badge: "2. MONOSSÍLABOS & OXÍTONAS", heading: "A, E, O (s) — Oxítonas ganham EM/ENS:", bullets: ["✓ Monossílabos: pá, pé, pó, três, há.", "✓ Oxítonas: café, jiló, alguém, também, parabéns."] },
            { color: "purple", badge: "3. PAROXÍTONAS", heading: "Regra do oposto (mnemônico L-I-N-U-R-X-PS-UM-ÃO + Ditongo):", bullets: ["✓ fácil, pólen, caráter, tórax, bíceps, vírus, álbum.", "✓ Paroxítona em ditongo: história, água, dicionário."] }
          ]
        },
        {
          section: "BLOCO 2 • REGRAS ESPECIAIS",
          cards: [
            { color: "amber", badge: "4. REGRA DO HIATO", heading: "I e U tônicos sozinhos (ou + S):", bullets: ["✓ sa-ú-de, sa-í-da, ba-ú, pa-í-s.", "✗ Exceções: antes de NH (rainha) e pós-ditongo paroxítona (feiura)."] },
            { color: "red", badge: "5. DITONGOS ABERTOS", heading: "ÉI, ÓI, ÉU só em oxítonas/monossílabos:", bullets: ["✓ Mantêm: papéis, herói, chapéu, dói, réu.", "✗ Caíram em paroxítonas: ideia, assembleia, heroico, apoio."] },
            { color: "teal", badge: "6. PEGADINHA DE PROVA", heading: "Não confunda regras parecidas:", bullets: ["✗ 'café' (oxítona em E) ≠ 'herói' (ditongo aberto).", "✓ 'saúde, país, baú' = todas pela mesma regra (hiato)!"] }
          ]
        }
      ]
    }
  };

  T["pt-acordo"] = {
    id: "pt-acordo",
    subjectId: "portugues",
    title: "Novo Acordo Ortográfico",
    subtitle: "Queda do trema, acentos abolidos e a Lei da Atração e Repulsa no Hífen",
    summary: {
      goldenKey: "Hífen com prefixos: LETRAS IGUAIS se repelem (com hífen: anti-inflamatório). LETRAS DIFERENTES se atraem (junta: autoescola). Antes de H → sempre hífen (exceto prefixo CO-).",
      bancaFocus: {
        vunesp: "Cobra muito hífen (autoescola, infraestrutura, antissocial, micro-ondas) e queda do acento em assembleia/ideia/voo/enjoo.",
        fgv: "Explora exceções do hífen (prefixos CO-, SUB-, SUPER-) e acento diferencial mantido (pôde/pode, pôr/por)."
      },
      sections: [
        {
          heading: "1. O que Sumiu da Escrita",
          items: [
            { label: "Trema (¨)", text: "Abolido em português: linguística, tranquilo, equestre. Exceção: nomes próprios estrangeiros e derivados (Bündchen, mülleriano)." },
            { label: "Acento nos Hiatos OO e EE", text: "Perderam o circunflexo: voo, enjoo, eles leem, eles veem, eles creem." },
            { label: "Ditongos Abertos EI/OI em Paroxítonas", text: "Perderam o acento: ideia, geleia, heroico, assembleia, apoio. (Oxítonas mantêm: herói, papéis, troféu)." },
            { label: "I e U tônicos após ditongo em paroxítonas", text: "Perderam o acento: feiura, baiuca." }
          ]
        },
        {
          heading: "2. A Regra de Ouro do Hífen com Prefixos",
          items: [
            { label: "Opostos se atraem (SEM hífen)", text: "Prefixo termina em letra DIFERENTE da inicial seguinte → junta! Ex.: autoescola, autoestrada, infraestrutura, semicírculo, contraindicação." },
            { label: "Iguais se repelem (COM hífen)", text: "Mesma letra no encontro → usa hífen! Ex.: micro-ondas (o-o), anti-inflamatório (i-i), contra-ataque (a-a), sub-base (b-b)." },
            { label: "Regra do H (COM hífen — atenção ao CO-)", text: "Usa hífen antes de H: anti-higiênico, super-homem. EXCEÇÃO: o prefixo CO- junta tudo e derruba o H → coerdeiro, coabitar!" },
            { label: "Regra do R e S (duplica!)", text: "Prefixo terminado em VOGAL + palavra com R ou S → junta e dobra R/S! Ex.: antissocial, minissaia, ultrassom, contrarregra. Se o prefixo termina em CONSOANTE → hífen (super-resistente, sub-região)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • NOVO ACORDO",
      subtitle: "ACENTOS ABOLIDOS & LEI DO HÍFEN",
      goldenKey: "CHAVE DE OURO DO HÍFEN: Iguais separam (micro-ondas); diferentes juntam (autoescola); vogal + R/S dobra (antissocial).",
      blocks: [
        {
          section: "BLOCO 1 • O QUE SUMIU",
          cards: [
            { color: "red", badge: "1. TREMA & OO / EE", heading: "Abolidos no português:", bullets: ["✓ tranquilo, linguística, equestre (sem trema).", "✓ voo, enjoo, leem, veem, creem (sem ^)."] },
            { color: "amber", badge: "2. PAROXÍTONAS", heading: "Queda de acento:", bullets: ["✓ EI/OI paroxítonas: ideia, assembleia, heroico.", "✓ U pós-ditongo: feiura, baiuca."] }
          ]
        },
        {
          section: "BLOCO 2 • REGRAS DO HÍFEN",
          cards: [
            { color: "green", badge: "3. OPOSTOS JUNTAM", heading: "Letras diferentes = SEM hífen:", bullets: ["✓ autoescola, infraestrutura, contraindicação.", "✓ semicírculo, autoestrada, extraoficial."] },
            { color: "blue", badge: "4. IGUAIS SEPARAM", heading: "Letras iguais = COM hífen:", bullets: ["✓ micro-ondas, anti-inflamatório, contra-ataque.", "✓ sub-base, micro-ônibus (o + ô = mesma vogal!)."] },
            { color: "purple", badge: "5. REGRA DO R e S", heading: "Vogal + R/S = junta e dobra:", bullets: ["✓ antissocial, minissaia, ultrassom, autorretrato.", "✓ Consoante + R = mantém hífen (super-resistente)."] },
            { color: "teal", badge: "6. REGRA DO H & CO-", heading: "H exige hífen, exceto CO-:", bullets: ["✓ anti-higiênico, super-homem.", "✓ CO- sempre junta (e cai o H): coerdeiro, cooperar."] }
          ]
        }
      ]
    }
  };

  T["pt-crase"] = {
    id: "pt-crase",
    subjectId: "portugues",
    title: "Crase",
    subtitle: "Fusão A + A, proibições absolutas, obrigatórios, facultativos e casos especiais",
    summary: {
      goldenKey: "Só existe À quando o termo anterior pede preposição 'A' E o termo seguinte aceita artigo 'A'. Teste rápido: troque por palavra masculina — se virar 'AO', tem crase!",
      bancaFocus: {
        vunesp: "Cobra muito o trio: crase proibida (verbo, masculino, 'a' singular + plural), horas exatas/paralelismo e demonstrativo (àquela).",
        fgv: "Explora casos facultativos (possessivo feminino singular, 'até'), mudança de sentido com crase e Casa/Terra/Distância."
      },
      sections: [
        {
          heading: "1. Casos Proibidos (NUNCA ocorre crase)",
          items: [
            { label: "Antes de verbo no infinitivo", text: "✗ 'Começou à falar' / 'À partir das 8h' → ✓ 'Começou a falar' / 'A partir das 8h'." },
            { label: "Antes de palavra masculina", text: "✓ 'Andar a pé' / 'Comprar a prazo' (Exceção: 'à [moda de]' implícito → 'bife à Oswaldo Aranha')." },
            { label: "Antes de pronomes pessoais, indefinidos e tratamento", text: "✓ 'Referiu-se a ela' / 'Desejo a todos' / 'A Vossa Excelência'. Exceções: à senhora, à senhorita, à dona." },
            { label: "'A' no singular + palavra no plural", text: "✓ 'Referência a normas' / 'Não me refiro a pessoas estranhas' (sem artigo). Com artigo: 'às pessoas'." },
            { label: "Palavras repetidas", text: "✓ 'Frente a frente', 'gota a gota', 'cara a cara'." }
          ]
        },
        {
          heading: "2. Casos Obrigatórios",
          items: [
            { label: "Regência + Feminino", text: "✓ 'Fomos à farmácia' / 'Encaminhou à diretoria' / 'Submeteu à análise'." },
            { label: "Locuções adverbiais, conjuntivas e prepositivas femininas", text: "✓ À noite, à tarde, às vezes, às pressas, à deriva, à beira de, à medida que, à disposição." },
            { label: "Horas exatas & Paralelismo", text: "✓ 'Começará às 22h' | ✓ 'Das 9h às 18h' | ✓ 'De 8h a 17h'. Com preposição antes (desde, para, após) → sem crase ('desde as 14h')." },
            { label: "Pronomes Demonstrativos (aquele, aquela, aquilo)", text: "Se o verbo exigir 'a': 'Dedicou-se àquela tarefa' (a + aquela). Se VTD: 'Interrogou aquela' (sem crase)." }
          ]
        },
        {
          heading: "3. Casos Facultativos & Especiais (Casa, Terra, Distância)",
          items: [
            { label: "Facultativos (3 clássicos)", text: "1) Nome próprio feminino ('Enviei à/a Maria'); 2) Possessivo feminino singular ('Entregou à/a sua supervisora'); 3) Após 'até' ('Fomos até à/a praia')." },
            { label: "Casa, Terra e Distância", text: "SEM especificação → sem crase ('Voltei a casa', 'Voltaram a terra', 'Ficava a distância'). COM especificação → COM crase ('Voltei à casa dos meus pais', 'Retornou à terra natal', 'À distância de 100 metros')." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CRASE",
      subtitle: "SÍNTESE DIRETA NO PADRÃO MP1",
      goldenKey: "CHAVE DE OURO DA CRASE: Só existe À quando o termo anterior pede preposição 'A' E o seguinte aceita artigo 'A'. Troque por masculino → virou 'AO', use crase!",
      blocks: [
        {
          section: "BLOCO 1 • REGRAS CENTRAIS",
          cards: [
            { color: "green", badge: "1. REGÊNCIA + FEMININO", heading: "Verbo/nome pede 'a' + subst. feminino:", bullets: ["✓ Encaminhou à diretoria / Submeteu à análise.", "✓ Locuções: à noite, às vezes, à medida que, à disposição."] },
            { color: "red", badge: "2. PROIBIÇÕES CLÁSSICAS", heading: "Nunca antes de verbo, masculino ou pronome:", bullets: ["✗ Começaram a redigir | A partir de | Andar a pé | A prazo.", "✗ Referiu-se a ela | Frente a frente."] },
            { color: "amber", badge: "3. SINGULAR + PLURAL", heading: "'A' singular antes de plural = proibida:", bullets: ["✗ Referência a normas / a pessoas estranhas.", "✓ Com artigo no plural: Acesso às informações."] }
          ]
        },
        {
          section: "BLOCO 2 • HORÁRIOS, PRONOMES E ESPECIAIS",
          cards: [
            { color: "purple", badge: "4. HORÁRIOS & PARALELISMO", heading: "Hora exata leva crase; mantenha simetria:", bullets: ["✓ Começará às 22h | Das 9h às 18h | De 8h a 17h.", "✗ Com outra preposição: 'Desde as 14h' (sem crase)."] },
            { color: "teal", badge: "5. DEMONSTRATIVOS & FACULTATIVOS", heading: "Aquele/Aquilo + 3 casos opcionais:", bullets: ["✓ Dedicou-se àquela (a + aquela) | ✗ Interrogou aquela.", "✓ Facultativo: nome fem. (à/a Maria), possessivo sing. (à/a sua), após 'até'."] },
            { color: "blue", badge: "6. CASA, TERRA, DISTÂNCIA", heading: "Só leva crase se ESPECIFICADA:", bullets: ["✗ Voltei a casa / a terra / a distância.", "✓ Voltei à casa dos pais / à terra natal / à distância de 100m."] }
          ]
        }
      ]
    }
  };
})();
