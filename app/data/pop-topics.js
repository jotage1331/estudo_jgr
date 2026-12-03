(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [], flashcards: [] };
  var T = window.CADERNO_DATA.topics;

  T["pop-geral"] = {
    id: "pop-geral",
    subjectId: "pop",
    title: "Fundamentos e Estrutura dos POPs PMESP",
    subtitle: "Abordagem a pé (1.01.00), abordagem com viatura 4 rodas (1.02.00) e segurança operacional",
    summary: {
      goldenKey: "O POP padroniza a ação policial para reduzir riscos, garantir legalidade e proteger a vida — sempre respeitando a sequência de segurança, verbalização e busca fundada.",
      bancaFocus: {
        vunesp: "Cobra a ordem correta das ações críticas na abordagem (visualização das mãos, posicionamento triangular/segurança, verbalização clara).",
        fgv: "Explora situações-problema de abordagem a pé e em viatura testando o que é erro grave de procedimento."
      },
      sections: [
        {
          heading: "1. Pilares dos POPs 1.01.00 (A Pé) e 1.02.00 (Viatura 4 Rodas)",
          items: [
            { label: "Fundada Suspeita & Segurança", text: "Avaliar o cenário antes de desembarcar; observar mãos e linha de cintura; manter cobertura e campo visual livre (nunca cruzar a linha de tiro do parceiro)." },
            { label: "Verbalização Clara e Firme", text: "Identificar-se ('Polícia Militar!'), dar ordens curtas, claras e uma de cada vez; evitar gritos confusos ou ordens contraditórias." },
            { label: "Busca Pessoal (Art. 244 CPP)", text: "Realizada com segurança, de preferência por policial do mesmo sexo quando em mulher (art. 249 CPP, salvo retardamento/prejuízo da diligência)." },
            { label: "Estacionamento & Posicionamento (Viatura)", text: "Manter distância segura do veículo abordado, desembarque protegido e uso adequado dos sinais luminosos (giroflex/faróis)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • POP PMESP",
      subtitle: "ABORDAGEM A PÉ (1.01) E VIATURA (1.02)",
      goldenKey: "CHAVE DE OURO: Segurança da equipe + mãos visíveis + verbalização clara e única + busca pessoal técnica.",
      blocks: [
        {
          section: "BLOCO 1 • SEGURANÇA & VERBALIZAÇÃO",
          cards: [
            { color: "blue", badge: "1. AVALIAÇÃO PRÉVIA", heading: "Antes de agir:", bullets: ["✓ Observe mãos, cintura e pontos de fuga.", "✓ Nunca cruze a linha de tiro do companheiro."] },
            { color: "green", badge: "2. VERBALIZAÇÃO", heading: "Comandos objetivos:", bullets: ["✓ Identifique-se: 'Polícia Militar!'.", "✓ Uma ordem clara por vez, sem contradições."] }
          ]
        },
        {
          section: "BLOCO 2 • BUSCA & ENCERRAMENTO",
          cards: [
            { color: "amber", badge: "3. BUSCA PESSOAL", heading: "Legalidade e técnica:", bullets: ["✓ Art. 244 CPP (fundada suspeita / prisão).", "✓ Mulher: por policial feminina, se não retardar (art. 249 CPP)."] }
          ]
        }
      ]
    }
  };

  T["pop-rdpm"] = {
    id: "pop-rdpm",
    subjectId: "pop",
    title: "LC nº 893/01 — Regulamento Disciplinar (RDPM)",
    subtitle: "Aplicabilidade, rol taxativo de sanções, limites de prazo e recursos",
    summary: {
      goldenKey: "O RDPM aplica-se aos militares da ativa e reserva remunerada — NÃO se aplica aos REFORMADOS, magistrados da JM e ocupantes de cargo público não militar/eletivo!",
      bancaFocus: {
        vunesp: "Ama cobrar o rol das 8 sanções (art. 14), o prazo máximo da permanência disciplinar (10 dias) e a exclusão dos reformados (art. 2º, par. único).",
        fgv: "Testa diferenças entre permanência disciplinar (livre trânsito na OPM) e detenção (circunscrito), além de prazos recursais."
      },
      sections: [
        {
          heading: "1. Aplicabilidade (Art. 2º da LC 893/01)",
          items: [
            { label: "Aplica-se", text: "Aos militares do Estado do serviço ativo e da reserva remunerada." },
            { label: "NÃO se aplica (Parágrafo único)", text: "I — Ocupantes de cargos públicos não militares ou eletivos; II — Magistrados da Justiça Militar; III — Militares do Estado REFORMADOS." }
          ]
        },
        {
          heading: "2. As 8 Sanções Disciplinares (Art. 14 — Rol Taxativo)",
          items: [
            { label: "Não exclusórias", text: "1) Advertência (verbal/escrita); 2) Repreensão (escrita); 3) Permanência Disciplinar (até 10 dias — sem cela, com livre trânsito na OPM e comparecendo a instrução/serviço); 4) Detenção (até 10 dias — circunscrito à OPM/compartimento)." },
            { label: "Exclusórias & Especial", text: "5) Reforma Administrativa Disciplinar; 6) Demissão; 7) Expulsão; 8) Proibição do uso de uniformes (para inativos)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • RDPM (LC 893/01)",
      subtitle: "APLICABILIDADE E SANÇÕES DISCIPLINARES",
      goldenKey: "CHAVE DE OURO: Reformado NÃO está sujeito ao RDPM! Permanência disciplinar = até 10 dias SEM cela, com serviço e instrução.",
      blocks: [
        {
          section: "BLOCO 1 • QUEM ESTÁ SUJEITO",
          cards: [
            { color: "green", badge: "1. APLICA-SE", heading: "Art. 2º caput:", bullets: ["✓ Serviço ativo e Reserva Remunerada."] },
            { color: "red", badge: "2. NÃO SE APLICA", heading: "Art. 2º parágrafo único:", bullets: ["✗ Reformados.", "✗ Magistrados da JM e cargos públicos civis/eletivos."] }
          ]
        },
        {
          section: "BLOCO 2 • AS 8 SANÇÕES (ART. 14)",
          cards: [
            { color: "blue", badge: "3. NÃO EXCLUSÓRIAS", heading: "Aplicáveis via PD:", bullets: ["✓ Advertência | Repreensão.", "✓ Permanência (máx. 10d, sem cela) | Detenção (máx. 10d)."] },
            { color: "purple", badge: "4. EXCLUSÓRIAS", heading: "Exigem Processo Regular:", bullets: ["✓ Reforma Adm. Disciplinar | Demissão | Expulsão.", "✓ Proibição do uso de uniformes (inativos)."] }
          ]
        }
      ]
    }
  };

  T["pop-i21-i36"] = {
    id: "pop-i21-i36",
    subjectId: "pop",
    title: "I-21-PM (Continências) e I-36-PM (Afastamentos)",
    subtitle: "Regras de continência individual, sinais de respeito, férias e dispensas legais",
    summary: {
      goldenKey: "A continência é IMPESSOAL (visa à autoridade, não à pessoa), parte SEMPRE do menos graduado/mais moderno e a resposta do superior é OBRIGATÓRIA.",
      bancaFocus: {
        vunesp: "Cobra quem inicia a continência, postura fardado sem cobertura (não dispensa sinal de respeito!) e licenças/dispensas (nojo/luto e paternidade não descontam férias).",
        fgv: "Mistura regras de cerimônias, continência à Bandeira/Hino e acúmulo de férias na I-36-PM."
      },
      sections: [
        {
          heading: "1. I-21-PM — Continências e Sinais de Respeito",
          items: [
            { label: "Natureza", text: "Saudação militar impessoal (dirige-se à autoridade/função). Parte sempre do militar de menor precedência ou mais moderno no mesmo posto/graduação." },
            { label: "Sem cobertura (descoberto)", text: "O militar fardado descoberto JAMAIS está dispensado dos sinais de respeito — adota a postura regulamentar (posição de sentido / movimento previsto)." }
          ]
        },
        {
          heading: "2. I-36-PM — Afastamentos na PMESP",
          items: [
            { label: "Férias", text: "É vedada a acumulação indefinida de férias; devem ser fruídas dentro do período regulamentar." },
            { label: "Licenças e Dispensas Autônomas", text: "Luto/nojo (até 8 dias por falecimento de cônjuge, filhos, pais ou irmãos), gala/casamento e licença-paternidade são remunerados e NUNCA descontam das férias." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • I-21-PM & I-36-PM",
      subtitle: "CONTINÊNCIAS E AFASTAMENTOS",
      goldenKey: "CHAVE DE OURO: Continência é impessoal e parte do mais moderno. Luto (8 dias) e paternidade NUNCA descontam férias!",
      blocks: [
        {
          section: "BLOCO 1 • I-21-PM (CONTINÊNCIAS)",
          cards: [
            { color: "blue", badge: "1. REGRA GERAL", heading: "Impessoal e obrigatória:", bullets: ["✓ Visa à autoridade, não à pessoa.", "✓ Parte do menor posto/graduação (ou mais moderno)."] },
            { color: "amber", badge: "2. DESCOBERTO", heading: "Fardado sem cobertura:", bullets: ["✗ NUNCA dispensa sinal de respeito!", "✓ Adota posição regulamentar."] }
          ]
        },
        {
          section: "BLOCO 2 • I-36-PM (AFASTAMENTOS)",
          cards: [
            { color: "green", badge: "3. LUTO & PATERNIDADE", heading: "Afastamentos autônomos:", bullets: ["✓ Nojo/Luto: até 8 dias (cônjuge, filhos, pais, irmãos).", "✓ Jamais descontam dos dias de férias."] }
          ]
        }
      ]
    }
  };

  T["pop-pd"] = {
    id: "pop-pd",
    subjectId: "pop",
    title: "Portaria CORREGPM-1/360/13 — Procedimento Disciplinar (PD)",
    subtitle: "Contraditório, ampla defesa, Termo Acusatório, limites sancionatórios e recursos",
    summary: {
      goldenKey: "O PD é processo acusatório com CONTRADITÓRIO e AMPLA DEFESA obrigatórios — mas NÃO pode aplicar sanções exclusórias (demissão/expulsão)!",
      bancaFocus: {
        vunesp: "Diferencia PD (sanções não exclusórias) de CJ/CD/PAD (sanções exclusórias) e cobra o direito à defesa escrita após Termo Acusatório.",
        fgv: "Cobra recursos cabíveis da decisão em PD (pedido de reconsideração de ato e recurso hierárquico)."
      },
      sections: [
        {
          heading: "1. Garantias e Limites do Procedimento Disciplinar",
          items: [
            { label: "Contraditório e Ampla Defesa", text: "Diferente da Sindicância investigativa preliminar, no PD o acusado recebe Termo Acusatório e tem direito a apresentar razões de defesa escrita." },
            { label: "Sanções Exclusórias (Fora do PD)", text: "Demissão, expulsão e reforma adm. disciplinar exigem processo regular: Conselho de Justificação (Oficiais), Conselho de Disciplina (Praças ≥ 10 anos) ou PAD (Praças < 10 anos)." },
            { label: "Recursos (Arts. 56 a 61 RDPM)", text: "Da decisão em PD cabem Pedido de Reconsideração de Ato e Recurso Hierárquico." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • PROCEDIMENTO DISCIPLINAR",
      subtitle: "PORTARIA CORREGPM-1/360/13",
      goldenKey: "CHAVE DE OURO: PD garante contraditório + ampla defesa e aplica sanções NÃO exclusórias. Expulsão/Demissão exige CJ, CD ou PAD!",
      blocks: [
        {
          section: "BLOCO 1 • RITO DO PD",
          cards: [
            { color: "green", badge: "1. GARANTIAS", heading: "Processo acusatório:", bullets: ["✓ Termo Acusatório + defesa escrita obrigatória.", "✓ Cabe Reconsideração e Recurso Hierárquico."] }
          ]
        },
        {
          section: "BLOCO 2 • EXCLUSÓRIAS",
          cards: [
            { color: "red", badge: "2. FORA DO PD", heading: "Processo Regular específico:", bullets: ["✓ Oficiais → Conselho de Justificação (CJ).", "✓ Praças ≥ 10 anos → CD | Praças < 10 anos → PAD."] }
          ]
        }
      ]
    }
  };

  T["pop-r5"] = {
    id: "pop-r5",
    subjectId: "pop",
    title: "R-5-PM — Regulamento de Uniformes",
    subtitle: "Capítulos I, II, IX e XII: apresentação pessoal, proibições, insígnias e condecorações",
    summary: {
      goldenKey: "É estritamente PROIBIDO alterar especificações do fardamento, usar uniforme incompleto/desabotoado, misturar com peças civis ou usá-lo em evento político-partidário.",
      bancaFocus: {
        vunesp: "Cobra dever de apresentação impecável, vedação de uso misto (farda + roupa civil) e posicionamento regulamentar de insígnias/medalhas.",
        fgv: "Testa exceções e vedações para militares inativos quanto ao uso de uniforme em manifestações."
      },
      sections: [
        {
          heading: "1. Regras Centrais (Capítulos I, II, IX e XII)",
          items: [
            { label: "Apresentação e Integridade", text: "O uniforme reflete a disciplina e o pundonor policial-militar; vedado alterar corte, cor, modelo ou usar peças incompletas." },
            { label: "Proibição de Uso Misto & Político", text: "Proibido combinar farda com trajes civis e proibido usar uniforme em manifestações político-partidárias (inclusive inativos)." },
            { label: "Insígnias e Condecorações (Cap. IX e XII)", text: "Composição, posicionamento e precedência são fixados milimetricamente pelo R-5-PM (nunca a critério estético individual)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • R-5-PM (UNIFORMES)",
      subtitle: "CAPÍTULOS I, II, IX E XII",
      goldenKey: "CHAVE DE OURO: Uniforme completo, sem alterações, nunca misturado com roupa civil e proibido em ato político-partidário.",
      blocks: [
        {
          section: "BLOCO 1 • DEVERES & PROIBIÇÕES",
          cards: [
            { color: "red", badge: "1. VEDAÇÕES", heading: "Estritamente proibido:", bullets: ["✗ Alterar cor, corte ou modelo.", "✗ Usar incompleto ou misturado com traje civil.", "✗ Usar em evento político-partidário."] }
          ]
        },
        {
          section: "BLOCO 2 • INSÍGNIAS & MEDALHAS",
          cards: [
            { color: "blue", badge: "2. CAP. IX e XII", heading: "Padronização rigorosa:", bullets: ["✓ Posição e precedência fixadas no R-5-PM.", "✗ Nunca a critério pessoal."] }
          ]
        }
      ]
    }
  };

  T["pop-dh"] = {
    id: "pop-dh",
    subjectId: "pop",
    title: "Manual de Direitos Humanos e Cidadania da PMESP",
    subtitle: "2ª ed. (2021): Polícia promotora de DH e os 5 princípios do Uso Diferenciado da Força",
    summary: {
      goldenKey: "O policial militar é o 1º promotor e garantidor dos Direitos Humanos. Uso da força = LNPMC (Legalidade, Necessidade, Proporcionalidade, Moderação e Conveniência).",
      bancaFocus: {
        vunesp: "Cobra os 5 princípios do uso da força, os níveis iniciais (presença policial e verbalização) e a proibição de disparo contra veículo em fuga sem risco letal.",
        fgv: "Relaciona o Manual (2021) com a Lei 13.060/14 e os Princípios Básicos da ONU (PBUFAF)."
      },
      sections: [
        {
          heading: "1. Uso Diferenciado da Força (Manual DH 2021)",
          items: [
            { label: "Os 5 Princípios (Mnemônico: L-N-P-M-C)", text: "Legalidade, Necessidade, Proporcionalidade, Moderação e Conveniência." },
            { label: "Níveis de Força", text: "1) Presença policial; 2) Verbalização; 3) Controle de contato; 4) Controle físico; 5) Técnicas menos letais; 6) Força letal (último recurso!)." },
            { label: "Arma de Fogo (Último Recurso)", text: "Apenas em defesa da vida própria ou de terceiros contra agressão letal atual ou iminente. VEDADO atirar contra veículo em fuga que apenas fura bloqueio sem risco letal!" }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • MANUAL DH PMESP",
      subtitle: "USO DIFERENCIADO DA FORÇA (2ª ED. 2021)",
      goldenKey: "CHAVE DE OURO: 5 Princípios = Legalidade, Necessidade, Proporcionalidade, Moderação e Conveniência. Disparo = ÚLTIMO recurso!",
      blocks: [
        {
          section: "BLOCO 1 • PRINCÍPIOS",
          cards: [
            { color: "green", badge: "1. L-N-P-M-C", heading: "5 princípios obrigatórios:", bullets: ["✓ Legalidade + Necessidade + Proporcionalidade.", "✓ Moderação + Conveniência."] }
          ]
        },
        {
          section: "BLOCO 2 • ESCALADA DA FORÇA",
          cards: [
            { color: "blue", badge: "2. NÍVEIS INICIAIS", heading: "Sempre priorize o diálogo:", bullets: ["✓ Presença policial e Verbalização SÃO níveis de força!"] },
            { color: "red", badge: "3. ARMA DE FOGO", heading: "Restrição absoluta:", bullets: ["✗ Proibido atirar contra veículo em fuga sem risco letal iminente."] }
          ]
        }
      ]
    }
  };

  T["pop-norsop"] = {
    id: "pop-norsop",
    subjectId: "pop",
    title: "Atividade Delegada e NORSOP (PM3-001/02/20)",
    subtitle: "Atualizado 2020: Convênio estadual-municipal, subordinação PM e Cartão de Prioridade (CPP)",
    summary: {
      goldenKey: "Atenção à atualização: a NORSOP vigente é a PM3-001/02/20 (substituiu a antiga de 2006). Na Atividade Delegada, o PM atua na folga, voluntariamente, SEMPRE sob comando e disciplina da PMESP!",
      bancaFocus: {
        vunesp: "Cobra que na Atividade Delegada o PM continua sujeito ao RDPM e CPM (nunca a fiscais civis) e que o CPP orienta a guarnição nos pontos críticos.",
        fgv: "Explora gestão baseada em mancha criminal e planejamento técnico na NORSOP 2020."
      },
      sections: [
        {
          heading: "1. Atividade Delegada (Diretriz PM3-002/02/14)",
          items: [
            { label: "Características", text: "Convênio Estado–Município; adesão VOLUNTÁRIA no horário de folga; atuação fardado, armado e equipado com recursos institucionais." },
            { label: "Comando e Disciplina", text: "Exclusivamente da PMESP! RDPM e CPM aplicam-se integralmente — o PM jamais se subordina disciplinarmente a fiscais municipais." }
          ]
        },
        {
          heading: "2. NORSOP (PM3-001/02/20 — Atualizada)",
          items: [
            { label: "Gestão Técnica & Mancha Criminal", text: "O policiamento ostensivo não é aleatório: baseia-se em indicadores criminais (locais, dias e horários críticos)." },
            { label: "Cartão de Prioridade de Patrulhamento (CPP)", text: "Ferramenta operacional entregue à guarnição de radiopatrulha para direcionar o patrulhamento preventivo (NÃO é documento sigiloso restrito ao Cmt G)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • NORSOP & DELEGADA",
      subtitle: "DIRETRIZ PM3-002/02/14 & NORSOP 2020",
      goldenKey: "CHAVE DE OURO: Na Atividade Delegada, comando e disciplina continuam 100% da PMESP. Na NORSOP 2020, o CPP orienta a guarnição!",
      blocks: [
        {
          section: "BLOCO 1 • ATIVIDADE DELEGADA",
          cards: [
            { color: "green", badge: "1. REGIME DE ATUAÇÃO", heading: "Convênio Estado + Município:", bullets: ["✓ Voluntária, na folga, fardado e equipado.", "✓ RDPM e CPM continuam valendo 100%."] },
            { color: "red", badge: "2. SUBORDINAÇÃO", heading: "Pegadinha clássica:", bullets: ["✗ NUNCA subordinado a fiscal civil da prefeitura."] }
          ]
        },
        {
          section: "BLOCO 2 • NORSOP (PM3-001/02/20)",
          cards: [
            { color: "blue", badge: "3. CPP & MANCHA", heading: "Policiamento orientado por dados:", bullets: ["✓ Baseado em mancha criminal (local/dia/hora).", "✓ CPP é entregue à guarnição para guiar o patrulhamento."] }
          ]
        }
      ]
    }
  };
})();
