(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [], flashcards: [] };
  var T = window.CADERNO_DATA.topics;

  T["rl-estruturas"] = {
    id: "rl-estruturas",
    subjectId: "rl",
    title: "Estruturas Lógicas",
    subtitle: "Proposições, princípios fundamentais e identificação do que NÃO é proposição",
    summary: {
      goldenKey: "Proposição é uma oração DECLARATIVA com VERBO que pode ser classificada como VERDADEIRA (V) ou FALSA (F) — nunca os dois ao mesmo tempo.",
      bancaFocus: {
        vunesp: "Cobra identificação de frases que NÃO são proposições (perguntas, ordens, exclamações e sentenças abertas) e associação lógica em tabelas.",
        fgv: "Mistura estruturas lógicas com problemas de verdadeiros/mentirosos e ordenação de pessoas/objetos."
      },
      sections: [
        {
          heading: "1. O que É vs. O que NÃO É Proposição",
          items: [
            { label: "É proposição", text: "Oração declarativa com verbo e sentido completo: 'São Paulo é a capital do Estado.' (V) | '2 + 2 = 5.' (F)." },
            { label: "NÃO é proposição", text: "Interrogativas ('Você estudou?'), Imperativas/Ordens ('Apresente a arma!'), Exclamativas ('Que dia!'), Sem verbo ('O regulamento disciplinar') e Sentenças abertas ('x + 3 = 10' — falta definir x)." }
          ]
        },
        {
          heading: "2. Os 3 Princípios Clássicos da Lógica",
          items: [
            { label: "Identidade", text: "Uma proposição verdadeira é sempre verdadeira; uma falsa é sempre falsa." },
            { label: "Não Contradição", text: "Nenhuma proposição pode ser verdadeira e falsa ao mesmo tempo." },
            { label: "Terceiro Excluído", text: "Toda proposição é V ou F — não existe terceira opção." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • ESTRUTURAS LÓGICAS",
      subtitle: "PROPOSIÇÕES E PRINCÍPIOS FUNDAMENTAIS",
      goldenKey: "CHAVE DE OURO: Só é proposição se tiver VERBO + for DECLARATIVA + admitir V ou F!",
      blocks: [
        {
          section: "BLOCO 1 • RECONHECENDO PROPOSIÇÕES",
          cards: [
            { color: "green", badge: "1. É PROPOSIÇÃO", heading: "Oração declarativa com valor lógico:", bullets: ["✓ Tem verbo e sentido fechado.", "✓ Pode ser julgada como V ou F."] },
            { color: "red", badge: "2. NÃO É PROPOSIÇÃO", heading: "5 casos proibidos em prova:", bullets: ["✗ Pergunta (?) | Ordem/Imperativo (!) | Exclamação (!).", "✗ Sem verbo | Sentença aberta ('x > 5', 'Ele é PM')."] }
          ]
        },
        {
          section: "BLOCO 2 • OS 3 PRINCÍPIOS",
          cards: [
            { color: "blue", badge: "3. NÃO CONTRADIÇÃO", heading: "Nunca V e F ao mesmo tempo:", bullets: ["✓ Base para resolver questões de verdades e mentiras."] },
            { color: "purple", badge: "4. TERCEIRO EXCLUÍDO", heading: "Ou é V ou é F:", bullets: ["✓ Não existe 'meio verdadeiro' na lógica clássica."] }
          ]
        }
      ]
    }
  };

  T["rl-argumentacao"] = {
    id: "rl-argumentacao",
    subjectId: "rl",
    title: "Lógica de Argumentação",
    subtitle: "Premissas, conclusão, validade do argumento e método da suposição",
    summary: {
      goldenKey: "Um argumento é VÁLIDO quando, assumindo todas as premissas como VERDADEIRAS, a conclusão decorre OBRIGATORIAMENTE (nunca pode ser falsa).",
      bancaFocus: {
        vunesp: "Dá 3 ou 4 premissas ligadas por 'se... então' e 'ou' + uma proposição simples verdadeira no final para você ir destravando de trás para frente.",
        fgv: "Cobra falácias clássicas (afirmação do consequente: 'Se chove, molha; molhou → logo choveu' é INVÁLIDO!)."
      },
      sections: [
        {
          heading: "1. Técnica Rápida de Resolução (De Trás para Frente)",
          items: [
            { label: "Passo 1", text: "Encontre a premissa SIMPLES (sem conectivo) ou uma conjunção ('E') — nela, todas as partes são obrigatoriamente V." },
            { label: "Passo 2", text: "Substitua os valores nas condicionais ('Se P, então Q'): lembre que se Q for F, P TEM que ser F (para não cair em V → F = F!)." },
            { label: "Passo 3", text: "Cuidado com a falácia! Se Q for V em 'P → Q', NÃO dá para concluir nada sobre P (P pode ser V ou F)." }
          ]
        },
        {
          heading: "2. Regras de Inferência Mais Cobradas",
          items: [
            { label: "Modus Ponens", text: "P → Q e P é V ⇒ conclui-se Q é V." },
            { label: "Modus Tollens", text: "P → Q e ¬Q é V ⇒ conclui-se ¬P é V." },
            { label: "Silogismo Disjuntivo", text: "P ∨ Q e ¬P é V ⇒ conclui-se Q é V." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • ARGUMENTAÇÃO",
      subtitle: "VALIDADE, INFERÊNCIAS E FALÁCIAS",
      goldenKey: "CHAVE DE OURO: Comece pela proposição SIMPLES (V) e vá substituindo nas outras sem nunca deixar uma premissa ficar Falsa!",
      blocks: [
        {
          section: "BLOCO 1 • COMO DESTRAVAR",
          cards: [
            { color: "green", badge: "1. MODUS PONENS", heading: "P → Q (V) + P (V) ⇒ Q (V):", bullets: ["✓ 'Se estuda, passa. João estuda.' ⇒ João passa."] },
            { color: "blue", badge: "2. MODUS TOLLENS", heading: "P → Q (V) + ¬Q (V) ⇒ ¬P (V):", bullets: ["✓ 'Se estuda, passa. Não passou.' ⇒ Não estudou."] }
          ]
        },
        {
          section: "BLOCO 2 • ARMADILHAS",
          cards: [
            { color: "red", badge: "3. FALÁCIA CLÁSSICA", heading: "P → Q (V) + Q (V) ⇒ NADA se conclui!", bullets: ["✗ 'Se chove, a rua molha. A rua está molhada.' ≠ Choveu!"] },
            { color: "amber", badge: "4. ARGUMENTO VÁLIDO", heading: "Validade ≠ Verdade real:", bullets: ["✓ O que importa é a forma lógica: premissas V garantem conclusão V."] }
          ]
        }
      ]
    }
  };

  T["rl-proposicional"] = {
    id: "rl-proposicional",
    subjectId: "rl",
    title: "Lógica Sentencial (Proposicional)",
    subtitle: "Tabelas-verdade, equivalências da condicional e Leis de De Morgan",
    summary: {
      goldenKey: "Decore o ponto crítico de cada conectivo: E (só V se tudo V) | OU (só F se tudo F) | SE...ENTÃO (só F na Vera Fischer: V → F = F) | SE E SOMENTE SE (V se iguais).",
      bancaFocus: {
        vunesp: "A campeã absoluta de provas PMESP: negação do 'Se... então' (regra do MANÉ), contrapositiva e Leis de De Morgan.",
        fgv: "Cobra equivalência do 'Se... então' com 'OU' (regra do NEYMAR: ¬P ∨ Q) e tabelas com 3 proposições."
      },
      sections: [
        {
          heading: "1. Resumo das 5 Tabelas-Verdade",
          items: [
            { label: "Conjunção (P ∧ Q — 'e')", text: "Só é VERDADEIRA quando ambas são V." },
            { label: "Disjunção inclusiva (P ∨ Q — 'ou')", text: "Só é FALSA quando ambas são F." },
            { label: "Disjunção exclusiva (P ⊻ Q — 'ou... ou')", text: "Verdadeira quando os valores são DIFERENTES." },
            { label: "Condicional (P → Q — 'se... então')", text: "Único caso FALSO: V → F = F ('Vera Fischer é Falsa')." },
            { label: "Bicondicional (P ↔ Q — 'se e somente se')", text: "Verdadeira quando os valores são IGUAIS (V↔V ou F↔F)." }
          ]
        },
        {
          heading: "2. Equivalências & Negações Campeãs",
          items: [
            { label: "Contrapositiva (Equivalência 1 de P → Q)", text: "P → Q ≡ ¬Q → ¬P (inverte e nega ambos). Ex.: 'Se estudo, passo' ≡ 'Se não passo, não estudo'." },
            { label: "Regra do NEYMAR (Equivalência 2 de P → Q)", text: "P → Q ≡ ¬P ∨ Q (NEga a 1ª, troca por OU, Mantém a 2ª)." },
            { label: "Negação da Condicional (Regra do MANÉ)", text: "¬(P → Q) ≡ P ∧ ¬Q (MAntém a 1ª, troca por E, NEga a 2ª)." },
            { label: "Leis de De Morgan", text: "¬(P ∧ Q) ≡ ¬P ∨ ¬Q | ¬(P ∨ Q) ≡ ¬P ∧ ¬Q (nega tudo e troca E por OU / OU por E)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • LÓGICA PROPOSIÇÕES",
      subtitle: "TABELAS, EQUIVALÊNCIAS E DE MORGAN",
      goldenKey: "CHAVE DE OURO: P → Q só é F em V → F. Para NEGAR use MANÉ (P ∧ ¬Q). Para EQUIVALÊNCIA use Contrapositiva (¬Q → ¬P) ou NEYMAR (¬P ∨ Q).",
      blocks: [
        {
          section: "BLOCO 1 • TABELAS-VERDADE",
          cards: [
            { color: "green", badge: "1. E (∧) & OU (∨)", heading: "Casos extremos:", bullets: ["✓ E (∧): só V se tudo V.", "✓ OU (∨): só F se tudo F."] },
            { color: "red", badge: "2. CONDICIONAL (→)", heading: "Vera Fischer (V → F = F):", bullets: ["✗ Único caso Falso: antecedente V e consequente F.", "✓ Se o 1º for F ou o 2º for V, já é Verdadeira!"] },
            { color: "purple", badge: "3. BICONDICIONAL & OU..OU", heading: "Iguais vs. Diferentes:", bullets: ["✓ ↔ (se e somente se): V quando IGUAIS.", "✓ ⊻ (ou... ou): V quando DIFERENTES."] }
          ]
        },
        {
          section: "BLOCO 2 • NEGAÇÕES & EQUIVALÊNCIAS",
          cards: [
            { color: "blue", badge: "4. EQUIVALÊNCIAS DE →", heading: "2 formas obrigatórias:", bullets: ["✓ Contrapositiva: ¬Q → ¬P (inverte e nega).", "✓ NEYMAR: ¬P ∨ Q (nega 1ª, OU, mantém 2ª)."] },
            { color: "amber", badge: "5. NEGAÇÃO DE → (MANÉ)", heading: "Nunca negue → com outro →!", bullets: ["✓ ¬(P → Q) ≡ P ∧ ¬Q (Mantém 1ª E Nega 2ª)."] },
            { color: "teal", badge: "6. LEIS DE DE MORGAN", heading: "Nega ambos e inverte conectivo:", bullets: ["✓ ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.", "✓ ¬(P ∨ Q) ≡ ¬P ∧ ¬Q."] }
          ]
        }
      ]
    }
  };

  T["rl-diagramas"] = {
    id: "rl-diagramas",
    subjectId: "rl",
    title: "Diagramas Lógicos",
    subtitle: "Representação visual de Todo, Algum e Nenhum em círculos",
    summary: {
      goldenKey: "'Todo A é B' significa que o círculo A está DENTRO de B (nunca o contrário!). 'Nenhum A é B' são círculos separados.",
      bancaFocus: {
        vunesp: "Ama dar 2 frases categóricas ('Todo PM é disciplinado; algum atleta é PM') e pedir o que se conclui necessariamente.",
        fgv: "Testa se o candidato inverte indevidamente 'Todo A é B' para 'Todo B é A' (erro clássico!)."
      },
      sections: [
        {
          heading: "1. Os 3 Desenhos Básicos",
          items: [
            { label: "Todo A é B", text: "Círculo A inteiramente contido em B. Atenção: NÃO significa que 'Todo B é A'!" },
            { label: "Nenhum A é B", text: "Círculos A e B completamente disjuntos (sem interseção). Equivalente a 'Nenhum B é A'." },
            { label: "Algum A é B", text: "Existe pelo menos 1 elemento na interseção entre A e B. Equivalente a 'Algum B é A'." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • DIAGRAMAS LÓGICOS",
      subtitle: "SILOGISMOS CATEGÓRICOS EM CÍRCULOS",
      goldenKey: "CHAVE DE OURO: 'Todo A é B' = A dentro de B. Nunca assuma que B está dentro de A!",
      blocks: [
        {
          section: "BLOCO 1 • DESENHOS",
          cards: [
            { color: "green", badge: "1. TODO A É B", heading: "A ⊂ B (A dentro de B):", bullets: ["✓ Se x ∈ A, então obrigatoriamente x ∈ B.", "✗ Se x ∈ B, NÃO garante que x ∈ A."] },
            { color: "red", badge: "2. NENHUM A É B", heading: "A ∩ B = ∅ (separados):", bullets: ["✓ Simétrico: Nenhum A é B ≡ Nenhum B é A."] }
          ]
        },
        {
          section: "BLOCO 2 • INTERSEÇÃO",
          cards: [
            { color: "blue", badge: "3. ALGUM A É B", heading: "Pelo menos 1 elemento em comum:", bullets: ["✓ 'Algum' = 'Pelo menos um' (pode até ser todos!).", "✗ 'Algum A é B' NÃO garante que 'Algum A não é B'."] }
          ]
        }
      ]
    }
  };

  T["rl-primeira-ordem"] = {
    id: "rl-primeira-ordem",
    subjectId: "rl",
    title: "Lógica de Primeira Ordem",
    subtitle: "Quantificadores Universal (∀) e Existencial (∃) e suas negações",
    summary: {
      goldenKey: "NUNCA negue TODO com NENHUM! A negação de TODO é 'Pelo menos um NÃO...' (PEA + NÃO). A negação de NENHUM é 'Pelo menos um É...'.",
      bancaFocus: {
        vunesp: "Cobra diretamente: 'A negação lógica de Todos os soldados possuem curso é...' → 'Pelo menos um soldado não possui curso'.",
        fgv: "Usa sinônimos de quantificadores: 'Qualquer', 'Cada' (= Todo); 'Existe', 'Há', 'Pelo menos um' (= Algum)."
      },
      sections: [
        {
          heading: "1. Tabela Direta de Negações (Decoreba Obrigatória)",
          items: [
            { label: "Negação de TODO A é B (∀)", text: "ALGUM A NÃO é B / PELO MENOS UM A não é B / EXISTE A que não é B (∃)." },
            { label: "Negação de NENHUM A é B", text: "ALGUM A É B / PELO MENOS UM A é B." },
            { label: "Negação de ALGUM A é B", text: "NENHUM A é B / TODO A não é B." },
            { label: "Negação de ALGUM A NÃO é B", text: "TODO A é B." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • QUANTIFICADORES",
      subtitle: "NEGAÇÃO DE TODO, NENHUM E ALGUM",
      goldenKey: "CHAVE DE OURO (PEA): Negação de TODO = Pelo menos um / Existe / Algum + NÃO! Nunca troque TODO por NENHUM.",
      blocks: [
        {
          section: "BLOCO 1 • NEGAÇÕES UNIVERSAIS",
          cards: [
            { color: "red", badge: "1. ¬(TODO A É B)", heading: "Vira Existencial Negativo:", bullets: ["✓ 'Pelo menos um A NÃO é B.'", "✗ NUNCA responda 'Nenhum A é B' nem 'Apenas um'!"] },
            { color: "green", badge: "2. ¬(NENHUM A É B)", heading: "Vira Existencial Afirmativo:", bullets: ["✓ 'Pelo menos um A É B' / 'Algum A é B'."] }
          ]
        },
        {
          section: "BLOCO 2 • SÍMBOLOS",
          cards: [
            { color: "blue", badge: "3. SÍMBOLOS ∀ e ∃", heading: "Leitura rápida:", bullets: ["✓ ∀x = Para todo x (Universal).", "✓ ∃x = Existe pelo menos um x (Existencial)."] }
          ]
        }
      ]
    }
  };

  T["rl-contagem"] = {
    id: "rl-contagem",
    subjectId: "rl",
    title: "Princípios de Contagem e Probabilidade",
    subtitle: "PFC, Permutação, Arranjo vs. Combinação e Probabilidade básica",
    summary: {
      goldenKey: "Pergunta de ouro na combinatória: A ORDEM IMPORTA? Sim = Arranjo (ou PFC). Não (comissão, equipe, duplas) = Combinação (divide por p!).",
      bancaFocus: {
        vunesp: "Combinação simples para formar comissões/equipes + Probabilidade = Casos Favoráveis / Casos Possíveis.",
        fgv: "Mistura Princípio Fundamental da Contagem com restrições (senhas, placas) e probabilidade condicional simples."
      },
      sections: [
        {
          heading: "1. Contagem Rápida",
          items: [
            { label: "PFC (Multiplicativo)", text: "Multiplique o nº de escolhas em cada etapa independente. Ex.: 4 camisas × 3 calças = 12 combinações." },
            { label: "Permutação Simples (Pₙ = n!)", text: "Usa TODOS os elementos mudando a ordem (anagramas). Com repetição: n! / (a!·b!)." },
            { label: "Arranjo (ordem IMPORTA)", text: "Pódio, cargos diferentes (Presidente/Vice), senhas: A(n,p) = n! / (n - p)!." },
            { label: "Combinação (ordem NÃO importa)", text: "Comissões, equipes, grupos: C(n,p) = n! / [p!·(n - p)!]. Ex.: C(9,3) = (9×8×7)/(3×2×1) = 84." }
          ]
        },
        {
          heading: "2. Probabilidade",
          items: [
            { label: "Fórmula Geral", text: "P(A) = Casos Favoráveis / Total de Casos Possíveis (sempre entre 0 e 1, ou 0% e 100%)." },
            { label: "Complementar", text: "P(não A) = 1 - P(A). Muito útil para problemas com 'pelo menos um'!" }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CONTAGEM & PROBABILIDADE",
      subtitle: "ARRANJO, COMBINAÇÃO E PROBABILIDADE",
      goldenKey: "CHAVE DE OURO: Ordem importa = Arranjo. Ordem NÃO importa (comissão/grupo) = Combinação. Probabilidade = Quero / Total.",
      blocks: [
        {
          section: "BLOCO 1 • ANÁLISE COMBINATÓRIA",
          cards: [
            { color: "blue", badge: "1. PFC & PERMUTAÇÃO", heading: "Etapas e Anagramas:", bullets: ["✓ PFC: multiplica opções de cada escolha.", "✓ Permutação: n! (troca todos de lugar)."] },
            { color: "green", badge: "2. COMBINAÇÃO", heading: "Ordem NÃO importa (Comissões):", bullets: ["✓ C(n,p) = n! / [p!(n-p)!].", "✓ Trocar João e Pedro na equipe = mesma equipe!"] },
            { color: "amber", badge: "3. ARRANJO", heading: "Ordem IMPORTA (Cargos/Pódio):", bullets: ["✓ A(n,p) = n! / (n-p)! (não divide por p!)."] }
          ]
        },
        {
          section: "BLOCO 2 • PROBABILIDADE",
          cards: [
            { color: "purple", badge: "4. REGRA GERAL", heading: "P = Favoráveis / Possíveis:", bullets: ["✓ Simplifique sempre a fração (10/84 = 5/42).", "✓ 'E' = multiplica | 'OU' (excludentes) = soma."] }
          ]
        }
      ]
    }
  };

  T["rl-conjuntos"] = {
    id: "rl-conjuntos",
    subjectId: "rl",
    title: "Conjuntos, Sequências e Casa dos Pombos",
    subtitle: "Diagramas de Venn, Princípio de Dirichlet (Pior Cenário) e sequências lógicas",
    summary: {
      goldenKey: "Em Diagramas de Venn: comece SEMPRE preenchendo pela INTERSEÇÃO (o meio)! Na Casa dos Pombos: pense sempre no PIOR CENÁRIO de azar + 1.",
      bancaFocus: {
        vunesp: "Ama problemas de 2 conjuntos pedindo 'apenas um idioma' (cuidado para subtrair a interseção dos dois lados!) e sequências numéricas/cíclicas.",
        fgv: "Cobra muito Princípio da Casa dos Pombos (retirar luvas/bolas no escuro para garantir par)."
      },
      sections: [
        {
          heading: "1. Operações com Conjuntos (2 Conjuntos)",
          items: [
            { label: "Fórmula da União", text: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B). Lembre de descontar os que não pertencem a nenhum conjunto do total!" },
            { label: "Apenas A ou Apenas B", text: "Apenas A = n(A) - interseção. 'Apenas UM dos dois' = (Apenas A) + (Apenas B) = União - Interseção." }
          ]
        },
        {
          heading: "2. Princípio da Casa dos Pombos & Sequências",
          items: [
            { label: "Casa dos Pombos (Pior Caso)", text: "Para 'garantir com certeza absoluta', simule o máximo de azar possível sem atingir o objetivo, e some +1!" },
            { label: "Sequências Cíclicas", text: "Divida a posição pedida pelo tamanho do ciclo e olhe o RESTO (resto 0 = último elemento do ciclo)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CONJUNTOS & POMBOS",
      subtitle: "VENN, SEQUÊNCIAS E PIOR CENÁRIO",
      goldenKey: "CHAVE DE OURO: Venn = comece pelo MEIO (interseção). Casa dos Pombos = máximo de azar possível + 1!",
      blocks: [
        {
          section: "BLOCO 1 • CONJUNTOS (VENN)",
          cards: [
            { color: "green", badge: "1. UNIÃO & INTERSEÇÃO", heading: "n(A ∪ B) = n(A) + n(B) - x:", bullets: ["✓ Tire primeiro quem não está em nenhum conjunto.", "✓ 'Apenas 1' = União − Interseção (não esqueça!)."] }
          ]
        },
        {
          section: "BLOCO 2 • CASA DOS POMBOS & CICLOS",
          cards: [
            { color: "amber", badge: "2. PIOR CENÁRIO", heading: "Garantir par da mesma cor:", bullets: ["✓ 3 cores → pior azar = 1 de cada (3). Na 4ª fecha o par!"] },
            { color: "blue", badge: "3. SEQUÊNCIAS CÍCLICAS", heading: "Use o RESTO da divisão:", bullets: ["✓ Posição ÷ tamanho do bloco → olhe o resto."] }
          ]
        }
      ]
    }
  };
})();
