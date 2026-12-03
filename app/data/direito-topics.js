(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [], flashcards: [] };
  var T = window.CADERNO_DATA.topics;

  T["dir-cf88"] = {
    id: "dir-cf88",
    subjectId: "direito",
    title: "Constituição Federal de 1988",
    subtitle: "Arts. 1º a 5º, 37, 42 e 144 — Direitos fundamentais, remédios e Militares Estaduais",
    summary: {
      goldenKey: "Art. 42 + 142, § 3º: aos militares estaduais são PROIBIDAS sindicalização, greve e filiação partidária na ativa. Art. 144, § 6º: PM e CBM subordinam-se aos GOVERNADORES.",
      bancaFocus: {
        vunesp: "Letra fria do art. 5º (inviolabilidade do domicílio, prisão, remédios constitucionais) e art. 144 (atribuições da PM).",
        fgv: "Casos práticos sobre ingresso em domicílio sem mandado (flagrante, desastre, socorro) e legitimidade dos remédios."
      },
      sections: [
        {
          heading: "1. Art. 5º — Inviolabilidade de Domicílio & Remédios",
          items: [
            { label: "Casa é asilo inviolável (Art. 5º, XI)", text: "Sem consentimento do morador, só se entra: 1) Flagrante delito; 2) Desastre; 3) Prestar socorro (a qualquer hora); 4) Determinação judicial (APENAS durante o DIA)." },
            { label: "Remédios Constitucionais", text: "Habeas Corpus (liberdade de locomoção) | Habeas Data (dados pessoais) | Mandado de Segurança (direito líquido e certo NÃO amparado por HC/HD) | Ação Popular (EXCLUSIVA do cidadão/eleitor — PJ não pode!)." },
            { label: "Crimes Inafiançáveis e Imprescritíveis", text: "Racismo e Ação de grupos armados (RAÇÃO = Imprescritíveis + Inafiançáveis). Tortura, Tráfico, Terrorismo e Hediondos (3TH = Inafiançáveis e insuscetíveis de graça/anistia)." }
          ]
        },
        {
          heading: "2. Militares dos Estados (Arts. 42 e 144)",
          items: [
            { label: "Polícia Militar (Art. 144, § 5º e § 6º)", text: "Cabe a polícia ostensiva e a preservação da ordem pública. Força auxiliar e reserva do Exército, subordinada ao Governador do Estado." },
            { label: "Vedações Constitucionais", text: "Proibidas sindicalização, greve e filiação a partido político enquanto em serviço ativo." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CF/88 (CFS PMESP)",
      subtitle: "ART. 5º, REMÉDIOS, ART. 42 E ART. 144",
      goldenKey: "CHAVE DE OURO: Domicílio sem consentimento = Flagrante, Desastre, Socorro (qualquer hora) ou Ordem Judicial (SÓ DE DIA). PM subordina-se ao Governador.",
      blocks: [
        {
          section: "BLOCO 1 • ART. 5º & REMÉDIOS",
          cards: [
            { color: "green", badge: "1. DOMICÍLIO (XI)", heading: "Exceções sem consentimento:", bullets: ["✓ Flagrante, desastre ou socorro (dia ou noite).", "✓ Mandado judicial: SOMENTE durante o DIA."] },
            { color: "blue", badge: "2. REMÉDIOS", heading: "Diferencie na prova:", bullets: ["✓ MS: residual (não cabe HC nem HD).", "✓ Ação Popular: SÓ cidadão (eleitor); PJ não pode."] }
          ]
        },
        {
          section: "BLOCO 2 • MILITARES & ART. 144",
          cards: [
            { color: "red", badge: "3. VEDAÇÕES (ART. 42)", heading: "Proibidos aos PMs:", bullets: ["✗ Sindicalização e Greve.", "✗ Filiação a partido político na ativa."] },
            { color: "purple", badge: "4. PMESP (ART. 144)", heading: "Missão e Subordinação:", bullets: ["✓ Polícia ostensiva e preservação da ordem pública.", "✓ Subordinada ao Governador (reserva do Exército)."] }
          ]
        }
      ]
    }
  };

  T["dir-dudh"] = {
    id: "dir-dudh",
    subjectId: "direito",
    title: "DUDH (Declaração Universal dos Direitos Humanos)",
    subtitle: "ONU 1948 — Natureza jurídica, igualdade, liberdade, nacionalidade e garantias",
    summary: {
      goldenKey: "A DUDH (1948) é uma Resolução da Assembleia Geral da ONU (não é tratado formal, mas tem força costumeira/ética universal). Ninguém será arbitrariamente privado de sua nacionalidade.",
      bancaFocus: {
        vunesp: "Cobra literalidade dos artigos (art. 1º liberdade/igualdade, art. 5º tortura, art. 11 presunção de inocência, art. 15 nacionalidade).",
        fgv: "Mistura dispositivos da DUDH com os da CADH para testar qual texto prevê cada regra."
      },
      sections: [
        {
          heading: "1. Artigos Campeões de Prova",
          items: [
            { label: "Art. 1º e 2º", text: "Todos nascem livres e iguais em dignidade e direitos, sem distinção de qualquer espécie." },
            { label: "Art. 5º e 9º", text: "Ninguém será submetido a tortura nem a tratamento cruel/degradante; ninguém será arbitrariamente preso, detido ou exilado." },
            { label: "Art. 11 e 14", text: "Presunção de inocência até prova em julgamento público; direito de asilo (NÃO invocável em caso de crimes comuns/não políticos)." },
            { label: "Art. 15 (Nacionalidade)", text: "Todo ser humano tem direito a uma nacionalidade. Ninguém será arbitrariamente privado de sua nacionalidade nem do direito de mudar de nacionalidade." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • DUDH (1948)",
      subtitle: "ARTIGOS MAIS COBRADOS EM PROVA",
      goldenKey: "CHAVE DE OURO: DUDH (1948) = Resolução da ONU. Asilo NÃO vale para crimes comuns; ninguém pode ser privado arbitrariamente de nacionalidade (art. 15).",
      blocks: [
        {
          section: "BLOCO 1 • GARANTIAS PESSOAIS",
          cards: [
            { color: "green", badge: "1. LIBERDADE & TORTURA", heading: "Arts. 1º, 5º e 9º:", bullets: ["✓ Vedada tortura e prisão arbitrária.", "✓ Presunção de inocência (art. 11)."] }
          ]
        },
        {
          section: "BLOCO 2 • ASILO & NACIONALIDADE",
          cards: [
            { color: "blue", badge: "2. ART. 14 & ART. 15", heading: "Pegadinhas clássicas:", bullets: ["✓ Asilo: NÃO cabe para crimes de direito comum.", "✓ Nacionalidade: direito de ter e de mudar."] }
          ]
        }
      ]
    }
  };

  T["dir-cadh"] = {
    id: "dir-cadh",
    subjectId: "direito",
    title: "CADH (Pacto de São José da Costa Rica)",
    subtitle: "1969 — Status supralegal, prisão por dívida, separação de presos e garantias judiciais",
    summary: {
      goldenKey: "No Brasil, a CADH tem status SUPRALEGAL (acima das leis, abaixo da CF). Proíbe prisão por dívida, EXCETO obrigação ALIMENTAR (art. 7º, 7).",
      bancaFocus: {
        vunesp: "Cobra art. 5º, 4 (processados separados dos condenados), art. 7º, 7 (exceção da pensão alimentícia) e art. 8º (defesa pessoal ou por defensor de livre escolha).",
        fgv: "Cobra pena de morte na CADH (não pode ser restabelecida onde foi abolida nem aplicada a crimes políticos) e audiência de custódia ('sem demora')."
      },
      sections: [
        {
          heading: "1. Regras de Ouro da CADH",
          items: [
            { label: "Separação de Presos (Art. 5º, 4)", text: "Processados (presos provisórios) devem ficar SEPARADOS dos condenados, salvo circunstâncias excepcionais." },
            { label: "Prisão por Dívida (Art. 7º, 7)", text: "Proibida, EXCETO por inadimplemento de obrigação ALIMENTAR (por isso a Súmula Vinculante 25 do STF baniu a prisão do depositário infiel!)." },
            { label: "Garantias Judiciais (Art. 8º, 2, 'd')", text: "O acusado tem direito de defender-se pessoalmente OU ser assistido por defensor de sua livre escolha." },
            { label: "Pena de Morte (Art. 4º)", text: "Não pode ser estendida a novos delitos nem restabelecida nos Estados que a aboliram; proibida para delitos políticos e menores de 18 / maiores de 70 / gestantes." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CADH (1969)",
      subtitle: "PACTO DE SÃO JOSÉ DA COSTA RICA",
      goldenKey: "CHAVE DE OURO: Status SUPRALEGAL! Prisão por dívida SÓ por pensão alimentícia. Processados ficam SEPARADOS dos condenados.",
      blocks: [
        {
          section: "BLOCO 1 • PRISÃO & EXECUÇÃO",
          cards: [
            { color: "amber", badge: "1. DÍVIDA (ART. 7º, 7)", heading: "Única exceção:", bullets: ["✓ Apenas obrigação ALIMENTAR.", "✗ Depositário infiel não pode ser preso (SV 25 STF)."] },
            { color: "blue", badge: "2. PRESOS (ART. 5º, 4)", heading: "Separação obrigatória:", bullets: ["✓ Processados SEPARADOS dos condenados."] }
          ]
        },
        {
          section: "BLOCO 2 • DEFESA & PENA DE MORTE",
          cards: [
            { color: "green", badge: "3. DEFESA (ART. 8º)", heading: "Ampla defesa:", bullets: ["✓ Pessoalmente OU por defensor de livre escolha."] },
            { color: "red", badge: "4. PENA DE MORTE", heading: "Restrições (Art. 4º):", bullets: ["✗ Proibida p/ crime político, <18, >70 e gestantes.", "✗ Não pode ser restabelecida se já abolida."] }
          ]
        }
      ]
    }
  };

  T["dir-cp"] = {
    id: "dir-cp",
    subjectId: "direito",
    title: "Direito Penal — Decreto-Lei 2.848/40",
    subtitle: "Teoria do crime, excludentes (atualizado Pacote Anticrime), concurso e crimes contra a Adm.",
    summary: {
      goldenKey: "Atualizado Pacote Anticrime (Lei 13.964/19): legítima defesa inclui expressamente agente de segurança pública que repele agressão a refém (art. 25, par. único); limite de cumprimento de pena subiu para 40 anos (art. 75).",
      bancaFocus: {
        vunesp: "Cobra concurso de pessoas (arts. 29-30), falsidade ideológica vs. material (arts. 297-301) e crimes contra a Administração (resistência, desobediência, desacato, peculato, corrupção).",
        fgv: "Testa resistência passiva (NÃO é crime do art. 329 — exige violência ou ameaça!) e comunicabilidade de elementares (art. 30 CP)."
      },
      sections: [
        {
          heading: "1. Parte Geral — Pontos Quentes (com Pacote Anticrime)",
          items: [
            { label: "Consumado vs. Tentado (Art. 14)", text: "Tentado: inicia execução e não se consuma por circunstâncias alheias à vontade do agente (pena diminuída de 1/3 a 2/3)." },
            { label: "Excludentes de Ilicitude (Art. 23 e 25)", text: "Estado de necessidade, Legítima defesa (inclui agente de segurança repelindo risco a refém — Pacote Anticrime!), Estrito cumprimento de dever legal e Exercício regular de direito." },
            { label: "Concurso de Pessoas (Arts. 29 e 30)", text: "Participação de menor importância → diminui pena de 1/6 a 1/3 (NÃO isenta!). Circunstâncias pessoais NÃO se comunicam, SALVO quando elementares do crime." }
          ]
        },
        {
          heading: "2. Crimes em Espécie Mais Cobrados na PMESP",
          items: [
            { label: "Falsidade Material vs. Ideológica (Arts. 297-301)", text: "Material = adultera a forma física do documento. Ideológica (art. 299) = forma verdadeira, conteúdo falso. Art. 301 = certidão/atestado ideologicamente falso por funcionário público." },
            { label: "Resistência (Art. 329 CP)", text: "Exige VIOLÊNCIA ou AMEAÇA a funcionário competente. Resistência meramente passiva (deitar no chão) NÃO tipifica o art. 329!" },
            { label: "Desobediência (Art. 330) & Desacato (Art. 331)", text: "Desobediência = descumprir ordem legal. Desacato = ofender/humilhar funcionário público no exercício da função ou em razão dela." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • DIREITO PENAL (CP)",
      subtitle: "PARTE GERAL + CRIMES CONTRA A ADM. (ATUALIZADO)",
      goldenKey: "CHAVE DE OURO: Resistência (art. 329) EXIGE violência/ameaça. Participação menor = diminui 1/6 a 1/3 (não isenta). Elementares comunicam (art. 30).",
      blocks: [
        {
          section: "BLOCO 1 • PARTE GERAL",
          cards: [
            { color: "green", badge: "1. EXCLUDENTES", heading: "Art. 23 e 25 (Pacote Anticrime):", bullets: ["✓ Legítima defesa inclui PM salvando refém.", "✓ Limite de pena cumprida: 40 anos (art. 75)."] },
            { color: "blue", badge: "2. CONCURSO (29-30)", heading: "Participação e Elementares:", bullets: ["✓ Menor importância: reduz 1/6 a 1/3.", "✓ Elementares pessoais COMUNICAM (ex.: ser funcionário público no peculato)."] }
          ]
        },
        {
          section: "BLOCO 2 • FÉ PÚBLICA & ADM.",
          cards: [
            { color: "amber", badge: "3. FALSIDADES", heading: "Arts. 297, 299 e 301:", bullets: ["✓ Ideológica (299): forma certa, conteúdo falso.", "✓ Certidão falsa por func. público = art. 301."] },
            { color: "red", badge: "4. RESISTÊNCIA (329)", heading: "Pegadinha clássica:", bullets: ["✗ Resistência passiva (deitar no chão) ≠ art. 329.", "✓ Exige violência ou ameaça!"] }
          ]
        }
      ]
    }
  };

  T["dir-cpp"] = {
    id: "dir-cpp",
    subjectId: "direito",
    title: "Direito Processual Penal — Decreto-Lei 3.689/41",
    subtitle: "ATUALIZADO Pacote Anticrime: Cadeia de Custódia (158-A a 158-F), Busca e Prisões",
    summary: {
      goldenKey: "Atenção (não estava na Apostila 2019!): o Pacote Anticrime incluiu a CADEIA DE CUSTÓDIA (arts. 158-A a 158-F) — ela COMEÇA com a preservação do local pelo 1º policial! Busca pessoal (art. 244) independe de mandado na prisão ou fundada suspeita.",
      bancaFocus: {
        vunesp: "Cobra literalidade da Cadeia de Custódia (início + proibição de remover vestígios), art. 244 (busca pessoal), art. 249 (busca em mulher) e espécies de flagrante (art. 302).",
        fgv: "Cobra Audiência de Custódia (24h — art. 310), prisão preventiva (não pode mais ser decretada de ofício pelo juiz — Pacote Anticrime!) e busca domiciliar."
      },
      sections: [
        {
          heading: "1. Cadeia de Custódia (Arts. 158-A a 158-F — Pacote Anticrime)",
          items: [
            { label: "Quando começa? (Art. 158-A, § 1º)", text: "Com a PRESERVAÇÃO do local de crime ou procedimentos policiais/periciais em que seja detectado vestígio (NÃO apenas quando chega ao IC!)." },
            { label: "Proibição de Remoção (Art. 158-C, § 2º)", text: "É PROIBIDA a entrada em locais isolados e a remoção de vestígios antes da liberação pelo perito responsável — fazer isso configura FRAUDE PROCESSUAL!" }
          ]
        },
        {
          heading: "2. Busca e Apreensão (Arts. 240 a 250) & Prisão em Flagrante (Art. 302)",
          items: [
            { label: "Busca Pessoal sem Mandado (Art. 244)", text: "1) No caso de prisão; 2) Fundada suspeita de posse de arma proibida ou corpo de delito; 3) No curso de busca domiciliar." },
            { label: "Busca em Mulher (Art. 249)", text: "Feita por outra mulher, SE não importar retardamento ou prejuízo da diligência." },
            { label: "Prisão em Flagrante (Arts. 301-302)", text: "Qualquer do povo PODE (facultativo); autoridade policial e seus agentes DEVEM (obrigatório). Audiência de custódia em até 24h (art. 310 — Pacote Anticrime)." },
            { label: "Prisão Preventiva (Art. 311 — Pacote Anticrime)", text: "O juiz NÃO pode mais decretar prisão preventiva de ofício (exige requerimento do MP, querelante, assistente ou representação da autoridade policial)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CPP (ATUALIZADO)",
      subtitle: "CADEIA DE CUSTÓDIA, BUSCA E PRISÕES",
      goldenKey: "CHAVE DE OURO: Cadeia de custódia começa na PRESERVAÇÃO do local! Juiz NÃO decreta preventiva de ofício. Busca pessoal (art. 244) = prisão, fundada suspeita ou busca domiciliar.",
      blocks: [
        {
          section: "BLOCO 1 • CADEIA DE CUSTÓDIA (NEW)",
          cards: [
            { color: "green", badge: "1. INÍCIO (158-A)", heading: "1º interventor (PM):", bullets: ["✓ Começa na preservação do local / detecção do vestígio."] },
            { color: "red", badge: "2. PROIBIÇÃO (158-C)", heading: "Antes do perito:", bullets: ["✗ Proibido entrar em local isolado ou remover vestígio (= fraude processual!)."] }
          ]
        },
        {
          section: "BLOCO 2 • BUSCA & PRISÃO",
          cards: [
            { color: "blue", badge: "3. BUSCA (244 & 249)", heading: "Sem mandado & Mulher:", bullets: ["✓ Art. 244: prisão, fundada suspeita ou busca domiciliar.", "✓ Art. 249: mulher por mulher, salvo retardamento."] },
            { color: "purple", badge: "4. PRISÕES (301-311)", heading: "Flagrante & Preventiva:", bullets: ["✓ Audiência de custódia: até 24 horas.", "✗ Preventiva de ofício pelo juiz: PROIBIDA."] }
          ]
        }
      ]
    }
  };

  T["dir-racismo"] = {
    id: "dir-racismo",
    subjectId: "direito",
    title: "Lei nº 7.716/89 — Crimes de Racismo",
    subtitle: "ATUALIZADO Lei 14.532/2023: Injúria Racial (art. 2º-A), Nazismo e Arts. 20-B a 20-D",
    summary: {
      goldenKey: "Atualização 2023 (Lei 14.532/23): Injúria Racial foi inserida na Lei 7.716/89 (art. 2º-A, reclusão 2 a 5 anos, inafiançável e imprescritível!). Praticado por funcionário público → pena AUMENTA de 1/3 até 1/2 (art. 20-B).",
      bancaFocus: {
        vunesp: "Ama cobrar os novos artigos da Lei 14.532/23: art. 20-B (aumento para funcionário público), art. 20-C (interpretação pelo juiz) e art. 20-D (vítima acompanhada de advogado/defensor).",
        fgv: "Explora suástica/nazismo (art. 20, § 1º — é CRIME, reclusão 2 a 5 anos) e racismo recreativo (aumento de 1/3 a 1/2)."
      },
      sections: [
        {
          heading: "1. Novidades Obrigatórias da Lei 14.532/2023",
          items: [
            { label: "Injúria Racial (Art. 2º-A)", text: "Injuriar alguém ofendendo a dignidade/decoro em razão de raça, cor, etnia ou procedência nacional → reclusão de 2 a 5 anos e multa (equiparada ao racismo!)." },
            { label: "Suástica / Nazismo (Art. 20, § 1º)", text: "Fabricar, comercializar, distribuir ou veicular cruz suástica/gamada para divulgar o nazismo é CRIME (reclusão de 2 a 5 anos e multa — nunca contravenção!)." },
            { label: "Funcionário Público (Art. 20-B)", text: "Se praticado por funcionário público no exercício das funções ou a pretexto delas → pena AUMENTADA de 1/3 até a metade." },
            { label: "Interpretação e Defesa da Vítima (Arts. 20-C e 20-D)", text: "Art. 20-C: juiz considera discriminatória qualquer atitude que cause constrangimento/humilhação/medo a grupos minoritários. Art. 20-D: vítima DEVERÁ estar acompanhada de advogado ou defensor público em todos os atos." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • LEI 7.716/89 (2023)",
      subtitle: "RACISMO & INJÚRIA RACIAL (LEI 14.532/23)",
      goldenKey: "CHAVE DE OURO: Injúria racial agora é art. 2º-A da Lei 7.716/89 (2 a 5 anos). Funcionário público: +1/3 a 1/2. Vítima SEMPRE com advogado/defensor!",
      blocks: [
        {
          section: "BLOCO 1 • CRIMES & NAZISMO",
          cards: [
            { color: "red", badge: "1. INJÚRIA & NAZISMO", heading: "Reclusão de 2 a 5 anos:", bullets: ["✓ Injúria racial (art. 2º-A): inafiançável e imprescritível.", "✓ Cruz suástica/nazismo (art. 20, § 1º): CRIME grave."] }
          ]
        },
        {
          section: "BLOCO 2 • NOVIDADES 2023 (20-B a 20-D)",
          cards: [
            { color: "amber", badge: "2. FUNC. PÚBLICO (20-B)", heading: "Aumento de pena:", bullets: ["✓ Aumenta de 1/3 até a metade (sem retratação)."] },
            { color: "blue", badge: "3. VÍTIMA (20-C e 20-D)", heading: "Proteção processual:", bullets: ["✓ Art. 20-D: vítima DEVE ter advogado ou defensor público."] }
          ]
        }
      ]
    }
  };

  T["dir-eca"] = {
    id: "dir-eca",
    subjectId: "direito",
    title: "Lei nº 8.069/90 — ECA",
    subtitle: "Arts. 103 a 129 (Ato Infracional e Medidas) e 225 a 258-C (Crimes vs. Infrações Adm.)",
    summary: {
      goldenKey: "Criança (até 12 incompletos) → SÓ medidas de proteção (art. 101). Adolescente (12 a 18 incompletos) → medidas socioeducativas (art. 112). Internação: máx. 3 anos e liberação compulsória aos 21!",
      bancaFocus: {
        vunesp: "Ama confundir CRIME do ECA (ex.: art. 230 — apreender sem flagrante/ordem judicial) com INFRAÇÃO ADMINISTRATIVA (arts. 245, 247, 249 — punidas com multa!).",
        fgv: "Cobra as 3 hipóteses taxativas de internação (art. 122) e prazo máximo de internação provisória (45 dias)."
      },
      sections: [
        {
          heading: "1. Ato Infracional & Medidas (Arts. 103 a 129)",
          items: [
            { label: "Apreensão & Internação (Arts. 106, 108, 121-122)", text: "Nenhum adolescente será privado de liberdade senão em flagrante de ato infracional ou ordem escrita/fundamentada do juiz. Internação provisória: máx. 45 dias. Internação definitiva: máx. 3 anos, reavaliada a cada 6 meses, liberação compulsória aos 21 anos." },
            { label: "Hipóteses de Internação (Art. 122 — Taxativo)", text: "I) Grave ameaça ou violência à pessoa; II) Reiteração no cometimento de outras infrações graves; III) Descumprimento reiterado e injustificável de medida anteriormente imposta (neste caso, máx. 3 meses)." }
          ]
        },
        {
          heading: "2. Crimes (Arts. 228-244-B) vs. Infrações Adm. (Arts. 245-258-C)",
          items: [
            { label: "CRIME (Art. 230 — Pegadinha campeã!)", text: "Privar criança/adolescente de liberdade apreendendo sem flagrante de ato infracional ou sem ordem judicial escrita → detenção de 6 meses a 2 anos." },
            { label: "INFRAÇÕES ADMINISTRATIVAS (Só multa!)", text: "Art. 245 (médico/professor deixar de comunicar maus-tratos) | Art. 247 (divulgar nome/foto de adolescente em ato infracional) | Art. 249 (descumprir deveres do poder familiar)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • ECA (LEI 8.069/90)",
      subtitle: "ARTS. 103-129 E CRIMES vs. INFRAÇÕES ADM.",
      goldenKey: "CHAVE DE OURO: Apreender sem flagrante/ordem = CRIME (art. 230). Não comunicar maus-tratos (245) e divulgar nome (247) = INFRAÇÃO ADM. (multa)!",
      blocks: [
        {
          section: "BLOCO 1 • ATO INFRACIONAL",
          cards: [
            { color: "blue", badge: "1. PRAZOS DE INTERNAÇÃO", heading: "Números de prova:", bullets: ["✓ Provisória: máx. 45 dias.", "✓ Definitiva: máx. 3 anos | Reavaliação: 6 meses | Limite: 21 anos."] }
          ]
        },
        {
          section: "BLOCO 2 • CRIME vs. INFRAÇÃO",
          cards: [
            { color: "red", badge: "2. É CRIME (230)", heading: "Pena de detenção:", bullets: ["✓ Apreensão ilegal sem flagrante ou ordem escrita."] },
            { color: "amber", badge: "3. INFRAÇÃO ADM.", heading: "Apenas multa (245, 247, 249):", bullets: ["✓ Omitir maus-tratos | Divulgar nome de adolescente."] }
          ]
        }
      ]
    }
  };

  T["dir-jecrim"] = {
    id: "dir-jecrim",
    subjectId: "direito",
    title: "Lei nº 9.099/95 — Juizados Especiais (JECRIM)",
    subtitle: "Arts. 60 a 92 — Infrações de menor potencial ofensivo, competência, TCO e Transação Penal",
    summary: {
      goldenKey: "IMPO = contravenções penais + crimes com pena máxima ≤ 2 anos. Competência no JECRIM = TEORIA DA ATIVIDADE (lugar onde foi PRATICADA a infração — art. 63)! NÃO se aplica na Justiça Militar nem na Lei Maria da Penha.",
      bancaFocus: {
        vunesp: "Cobra art. 63 (teoria da atividade), requisitos negativos da Transação Penal (art. 76, § 2º — prazo de 5 anos) e prazos recursais (Apelação: 10 dias; Embargos: 5 dias).",
        fgv: "Testa efeitos da Transação Penal (não gera reincidência nem efeitos civis!) e TCO sem prisão em flagrante (art. 69, par. único)."
      },
      sections: [
        {
          heading: "1. Regras Centrais do JECRIM (Arts. 60 a 92)",
          items: [
            { label: "Conceito & Competência (Arts. 61 e 63)", text: "Menor potencial ofensivo: contravenções e crimes com pena máxima NÃO superior a 2 anos. Competência: lugar onde foi PRATICADA a infração (Teoria da Atividade)." },
            { label: "TCO e Prisão em Flagrante (Art. 69, par. único)", text: "Ao autor que após o TCO comparecer imediatamente ao Juizado ou assumir compromisso de comparecer, NÃO se imporá prisão em flagrante nem fiança." },
            { label: "Transação Penal (Art. 76)", text: "Proibida se: 1) condenado por crime a pena privativa de liberdade definitiva; 2) beneficiado nos últimos 5 anos. NÃO gera reincidência nem efeitos civis!" },
            { label: "Recursos (Arts. 82 e 83)", text: "Apelação = 10 dias | Embargos de Declaração = 5 dias." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • JECRIM (LEI 9.099/95)",
      subtitle: "ARTS. 60 A 92 — RITO SUMARÍSSIMO",
      goldenKey: "CHAVE DE OURO: Pena máx. ≤ 2 anos. Competência = Teoria da ATIVIDADE (art. 63). Transação Penal NÃO gera reincidência nem efeito civil (prazo 5 anos).",
      blocks: [
        {
          section: "BLOCO 1 • COMPETÊNCIA & TCO",
          cards: [
            { color: "green", badge: "1. IMPO & ATIVIDADE", heading: "Arts. 61 e 63:", bullets: ["✓ Contravenções + crimes com pena máx. ≤ 2 anos.", "✓ Competência: lugar da PRÁTICA (≠ CPP comum!)."] }
          ]
        },
        {
          section: "BLOCO 2 • TRANSAÇÃO & RECURSOS",
          cards: [
            { color: "blue", badge: "2. TRANSAÇÃO (ART. 76)", heading: "Impedimentos e efeitos:", bullets: ["✗ Proibida se já usada nos últimos 5 anos.", "✓ Não gera reincidência nem título civil."] },
            { color: "purple", badge: "3. RECURSOS (82-83)", heading: "Prazos exatos:", bullets: ["✓ Apelação: 10 dias | Embargos de Declaração: 5 dias."] }
          ]
        }
      ]
    }
  };

  T["dir-tortura"] = {
    id: "dir-tortura",
    subjectId: "direito",
    title: "Lei nº 9.455/97 — Crimes de Tortura",
    subtitle: "Modalidades, tortura-omissão, causas de aumento, resultado morte e extraterritorialidade",
    summary: {
      goldenKey: "Tortura é crime COMUM (não exige ser agente público!), INAFIAÇÁVEL e INSUSCETÍVEL de graça ou anistia. Aumenta de 1/6 a 1/3 se cometida por agente público, contra vulnerável ou mediante sequestro!",
      bancaFocus: {
        vunesp: "Cobra art. 1º, § 4º (causas de aumento de 1/6 a 1/3), § 3º (qualificada pela morte: 8 a 16 anos — crime único!) e art. 2º (extraterritorialidade).",
        fgv: "Cobra perda automática do cargo/função pública e interdição pelo DOBRO do prazo da pena aplicada (art. 1º, § 5º)."
      },
      sections: [
        {
          heading: "1. Pontos Obrigatórios da Lei 9.455/97",
          items: [
            { label: "Aumento de Pena (Art. 1º, § 4º — 1/6 até 1/3)", text: "I) Agente público; II) Criança, gestante, portador de deficiência, adolescente ou maior de 60 anos; III) Mediante sequestro." },
            { label: "Qualificadoras (Art. 1º, § 3º)", text: "Lesão grave/gravíssima: reclusão 4 a 10 anos. Resultado MORTE (preterdoloso): crime único de tortura qualificada pela morte → reclusão 8 a 16 anos (NÃO é concurso com homicídio!)." },
            { label: "Efeitos & Extraterritorialidade (Art. 1º, § 5º e Art. 2º)", text: "Condenação acarreta perda do cargo + interdição pelo DOBRO do prazo da pena. Aplica-se mesmo fora do Brasil se a vítima for brasileira ou o agente estiver sob jurisdição brasileira." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • TORTURA (LEI 9.455/97)",
      subtitle: "AUMENTOS, MORTE E EXTRATERRITORIALIDADE",
      goldenKey: "CHAVE DE OURO: Inafiançável e sem graça/anistia. Aumento de 1/6 a 1/3 (agente público / vulnerável / sequestro). Perda do cargo + interdição pelo DOBRO!",
      blocks: [
        {
          section: "BLOCO 1 • PENAS & AUMENTO",
          cards: [
            { color: "amber", badge: "1. AUMENTO (1/6 a 1/3)", heading: "Art. 1º, § 4º:", bullets: ["✓ Agente público | Sequestro.", "✓ Criança, adolescente, gestante, PCD, >60 anos."] },
            { color: "red", badge: "2. RESULTADO MORTE", heading: "Art. 1º, § 3º:", bullets: ["✓ Crime único preterdoloso: reclusão 8 a 16 anos."] }
          ]
        },
        {
          section: "BLOCO 2 • EFEITOS & ART. 2º",
          cards: [
            { color: "purple", badge: "3. CARGO & EXTERIOR", heading: "Pegadinhas de prova:", bullets: ["✓ Perda do cargo + interdição pelo DOBRO da pena.", "✓ Vale fora do Brasil (vítima brasileira ou agente sob jurisdição BR)."] }
          ]
        }
      ]
    }
  };

  T["dir-ctb"] = {
    id: "dir-ctb",
    subjectId: "direito",
    title: "Lei nº 9.503/97 — CTB (Cap. XV, XVI, XVII e XIX)",
    subtitle: "ATUALIZADO Lei 14.071/20: Infrações, Penalidades vs. Medidas Adm. e Crimes de Trânsito",
    summary: {
      goldenKey: "Mnemônico infalível: MEDIDA ADMINISTRATIVA começa com R ou T (Retenção, Remoção, Recolhimento, Transbordo, Teste de alcoolemia) e é aplicada NA HORA pelo agente! PENALIDADE (Multa, Suspensão, Cassação) é da autoridade de trânsito com ampla defesa!",
      bancaFocus: {
        vunesp: "Ama misturar Medida Administrativa (art. 269) com Penalidade (art. 256), cobrar os pontos (7/5/4/3) e a suspensão escalonada da Lei 14.071/20 (20/30/40 pontos).",
        fgv: "Cobra crimes de trânsito (embriaguez art. 306, fuga art. 305, omissão de socorro art. 304) e impossibilidade de substituição por restritiva de direitos em homicídio culposo sob álcool."
      },
      sections: [
        {
          heading: "1. Infrações (Cap. XV) e Pontuação (Atualizado Lei 14.071/20)",
          items: [
            { label: "4 Categorias de Pontos (Arts. 258-259)", text: "Gravíssima = 7 pts | Grave = 5 pts | Média = 4 pts | Leve = 3 pts." },
            { label: "Limite de Suspensão em 12 meses (Lei 14.071/20)", text: "20 pontos (se 2+ gravíssimas) | 30 pontos (se 1 gravíssima) | 40 pontos (se 0 gravíssimas — e para EAR/motorista profissional é sempre 40 pontos!)." }
          ]
        },
        {
          heading: "2. Penalidades (Cap. XVI) vs. Medidas Adm. (Cap. XVII) & Crimes (Cap. XIX)",
          items: [
            { label: "Penalidades (Art. 256 — Autoridade de Trânsito)", text: "Advertência por escrito, Multa, Suspensão do direito de dirigir (art. 265: processo adm. + ampla defesa), Cassação da CNH, Cassação da PPD, Frequência obrigatória em curso." },
            { label: "Medidas Administrativas (Art. 269 — Agente na hora!)", text: "Retenção do veículo, Remoção, Recolhimento de CNH/PPD/CRV/CLA, Transbordo do excesso de carga, Realização de teste de alcoolemia (não transferem propriedade!)." },
            { label: "Crimes de Trânsito (Cap. XIX — Arts. 302 a 312)", text: "Art. 306 (Embriaguez: ≥ 0,6 g/L sangue ou ≥ 0,3 mg/L ar alveolar ou sinais de alteração psicomotora) | Art. 302 (Homicídio culposo) | Art. 305 (Fuga do local)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CTB (ATUALIZADO)",
      subtitle: "CAP. XV, XVI, XVII E XIX (LEI 14.071/20)",
      goldenKey: "CHAVE DE OURO: Medida Adm. = R ou T (Retenção, Remoção, Recolhimento, Transbordo, Teste) aplicada na hora. Penalidade = processo adm. pela autoridade!",
      blocks: [
        {
          section: "BLOCO 1 • PONTOS & SUSPENSÃO",
          cards: [
            { color: "blue", badge: "1. PONTOS (259)", heading: "4 categorias:", bullets: ["✓ Gravíssima: 7 | Grave: 5 | Média: 4 | Leve: 3."] },
            { color: "amber", badge: "2. TETO 20/30/40", heading: "Lei 14.071/20 (12 meses):", bullets: ["✓ 20 pts (2+ gravíssimas) | 30 pts (1) | 40 pts (0 ou EAR)."] }
          ]
        },
        {
          section: "BLOCO 2 • PENALIDADE vs. MEDIDA ADM.",
          cards: [
            { color: "green", badge: "3. MEDIDAS ADM. (269)", heading: "Mnemônico R / T (Agente na hora):", bullets: ["✓ Retenção, Remoção, Recolhimento, Transbordo, Teste alcoolemia."] },
            { color: "red", badge: "4. CRIMES (CAP. XIX)", heading: "Embriaguez (art. 306):", bullets: ["✓ ≥ 0,6 g/L sangue ou ≥ 0,3 mg/L bafômetro ou sinais clínicos."] }
          ]
        }
      ]
    }
  };

  T["dir-armas"] = {
    id: "dir-armas",
    subjectId: "direito",
    title: "Lei nº 10.826/03 — Estatuto do Desarmamento",
    subtitle: "Sinarm vs. Sigma, Posse vs. Porte e Crimes dos arts. 12 a 18",
    summary: {
      goldenKey: "SINARM (Polícia Federal) NÃO alcança armas das Forças Armadas e Auxiliares (PM/BM → SIGMA / Exército)! Certificado de Registro (art. 5º) autoriza POSSE (casa/trabalho), NÃO porte na rua!",
      bancaFocus: {
        vunesp: "Cobra competências do Sinarm (art. 2º + par. único), diferença entre Posse Irregular (art. 12 — dentro de casa) e Porte Ilegal (art. 14 — na rua).",
        fgv: "Cobra art. 16 (arma de uso restrito/proibido ou numeração raspada — hediondo!) e disparo de arma de fogo (art. 15)."
      },
      sections: [
        {
          heading: "1. Sinarm & Crimes Principais",
          items: [
            { label: "Sinarm (Art. 2º) vs. Forças Armadas/PM (Par. único)", text: "Sinarm (PF/MJSP) cadastra armas civis, transferências, furto/roubo. NÃO alcança armas das Forças Armadas e Auxiliares (PM/CBM → registros próprios/SIGMA)." },
            { label: "Posse (Art. 12) vs. Porte (Art. 14)", text: "Art. 12 (Posse irregular uso permitido — casa/trabalho): detenção 1 a 3 anos. Art. 14 (Porte ilegal uso permitido — rua): reclusão 2 a 4 anos." },
            { label: "Disparo (Art. 15) & Uso Restrito/Proibido (Art. 16)", text: "Art. 15 (Disparo em lugar habitado/via pública): reclusão 2 a 4 anos. Art. 16 (Uso restrito ou numeração raspada): reclusão 3 a 6 anos (se uso PROIBIDO: 4 a 12 anos — hediondo!)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • DESARMAMENTO",
      subtitle: "LEI 10.826/03 — SINARM, POSSE E PORTE",
      goldenKey: "CHAVE DE OURO: Registro = POSSE (casa/trabalho), não porte! Armas da PM ficam fora do Sinarm (art. 2º, par. único).",
      blocks: [
        {
          section: "BLOCO 1 • SINARM & REGISTRO",
          cards: [
            { color: "blue", badge: "1. SINARM (ART. 2º)", heading: "Polícia Federal / MJSP:", bullets: ["✓ Cadastra armas civis, furto, roubo, extravio.", "✗ NÃO abrange Forças Armadas e Auxiliares (PM/CBM)."] }
          ]
        },
        {
          section: "BLOCO 2 • CRIMES (ARTS. 12–16)",
          cards: [
            { color: "amber", badge: "2. POSSE vs. PORTE", heading: "Uso permitido:", bullets: ["✓ Art. 12 (Posse em casa): detenção 1–3 anos.", "✓ Art. 14 (Porte na rua): reclusão 2–4 anos."] },
            { color: "red", badge: "3. ART. 16 (RESTRITO)", heading: "Grave / Hediondo:", bullets: ["✓ Restrito ou raspada: 3–6 anos | Proibido: 4–12 anos."] }
          ]
        }
      ]
    }
  };

  T["dir-maria-penha"] = {
    id: "dir-maria-penha",
    subjectId: "direito",
    title: "Lei nº 11.340/06 — Lei Maria da Penha",
    subtitle: "ATUALIZADO (Leis 2019–2023): Atendimento policial (48h), Art. 10-A, Art. 12-C e Lei 14.550/23",
    summary: {
      goldenKey: "Prazo para remeter o pedido de medidas protetivas ao juiz: 48 HORAS (art. 12, III)! Lei 14.550/23: medidas protetivas independem de BO ou inquérito! Vedada revitimização (art. 10-A) e vedada a Lei 9.099/95 (art. 41).",
      bancaFocus: {
        vunesp: "Cobra deveres do art. 11 (proteção, transporte para abrigo, acompanhar retirada de pertences SEM precisar de alvará!), prazo de 48h e art. 12-C (afastamento do lar pelo delegado/policial).",
        fgv: "Cobra descumprimento de medida protetiva (art. 24-A — crime, só o JUIZ pode conceder fiança!) e a Lei 14.550/23."
      },
      sections: [
        {
          heading: "1. Atendimento Policial & Atualizações (Arts. 10-A a 12-C)",
          items: [
            { label: "Deveres da Autoridade Policial (Art. 11)", text: "Garantir proteção policial comunicando MP e Juiz; fornecer transporte para abrigo se houver risco de vida; acompanhar retirada de pertences (NÃO exige alvará judicial!)." },
            { label: "Vedação à Revitimização (Art. 10-A) & Prazo 48h (Art. 12, III)", text: "Atendimento preferencial por policiais mulheres; proibida inquirição repetitiva. Remessa do pedido de medidas protetivas ao juiz em até 48 HORAS." },
            { label: "Afastamento do Lar (Art. 12-C) & Lei 14.550/23", text: "Regra: juiz afasta; se município não for sede de comarca → Delegado; se não houver delegado → POLICIAL (comunicando o juiz em 24h!). Medidas protetivas independem de BO/inquérito (Lei 14.550/23)." },
            { label: "Crime de Descumprimento (Art. 24-A)", text: "Descumprir medida protetiva → detenção 3 meses a 2 anos (aumentada para reclusão 2 a 5 anos pela Lei 14.994/24 — Pacote Antifeminicídio!). Na prisão em flagrante, APENAS a autoridade judicial concede fiança!" }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • MARIA DA PENHA",
      subtitle: "ATUALIZADO 2023–2024 (ARTS. 10-A A 24-A)",
      goldenKey: "CHAVE DE OURO: Pedido ao juiz em 48h! Policial pode afastar agressor se não houver juiz/delegado (comunica em 24h). NÃO se aplica Lei 9.099/95!",
      blocks: [
        {
          section: "BLOCO 1 • ATENDIMENTO POLICIAL",
          cards: [
            { color: "green", badge: "1. ART. 11 & 12", heading: "Deveres imediatos:", bullets: ["✓ Proteção + transporte a abrigo + acompanhar pertences.", "✓ Remeter pedido de protetiva ao juiz: 48 HORAS."] },
            { color: "blue", badge: "2. ART. 12-C & 14.550/23", heading: "Afastamento imediato:", bullets: ["✓ Sem juiz/delegado: POLICIAL afasta (avisa juiz em 24h).", "✓ Protetivas independem de BO ou inquérito."] }
          ]
        },
        {
          section: "BLOCO 2 • VEDAÇÕES & CRIME",
          cards: [
            { color: "red", badge: "3. ART. 24-A & ART. 41", heading: "Pegadinhas de prova:", bullets: ["✗ Proibida Lei 9.099/95 e vedada revitimização (10-A).", "✓ Descumprimento (24-A): fiança SÓ pelo JUIZ!"] }
          ]
        }
      ]
    }
  };

  T["dir-drogas"] = {
    id: "dir-drogas",
    subjectId: "direito",
    title: "Lei nº 11.343/06 — Lei de Drogas (Sisnad)",
    subtitle: "Posse para uso (art. 28), Tráfico (art. 33), Maquinário (34), Associação (35), Financiamento (36) e Informante (37)",
    summary: {
      goldenKey: "Decore a escada de penas dos arts. 33 a 37: Art. 33 (Tráfico: 5–15) | Art. 34 (Maquinário: 3–10) | Art. 35 (Associação: 3–10, 2+ pessoas) | Art. 36 (Financiamento: 8–20 — MAIOR!) | Art. 37 (Informante/olheiro: 2–6).",
      bancaFocus: {
        vunesp: "Ama cobrar os crimes autônomos dos arts. 34 (petrechos), 36 (financiamento: 8 a 20 anos) e 37 (informante/'olheiro': 2 a 6 anos) e o uso compartilhado eventual (art. 33, § 3º).",
        fgv: "Cobra tráfico privilegiado (art. 33, § 4º — reduz 1/6 a 2/3, NÃO é hediondo!) e posse para consumo pessoal (art. 28 — nunca tem pena de prisão!)."
      },
      sections: [
        {
          heading: "1. Mapa Rápido dos Arts. 28 e 33 a 37",
          items: [
            { label: "Art. 28 (Uso pessoal)", text: "Nunca tem prisão! Penas: advertência, prestação de serviços ou medida educativa (prazo máx. 5 meses; reincidência: 10 meses)." },
            { label: "Art. 33 (Tráfico) & §§ 2º, 3º, 4º", text: "Caput: reclusão 5–15 anos. § 2º (Induzir/auxiliar ao uso): detenção 1–3 anos. § 3º (Oferecer eventualmente sem lucro para consumir juntos): detenção 6m–1 ano. § 4º (Tráfico privilegiado): reduz 1/6 a 2/3." },
            { label: "Arts. 34, 35, 36 e 37 (Crimes Autônomos)", text: "Art. 34 (Maquinário): 3–10 anos | Art. 35 (Associação — 2 ou mais): 3–10 anos | Art. 36 (Financiamento): 8–20 anos | Art. 37 (Informante/olheiro): 2–6 anos." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • LEI DE DROGAS",
      subtitle: "LEI 11.343/06 — ARTS. 28 E 33 A 37",
      goldenKey: "CHAVE DE OURO: Financiamento (art. 36) tem a MAIOR pena (8 a 20 anos). Informante/'olheiro' (art. 37) É crime autônomo (2 a 6 anos)!",
      blocks: [
        {
          section: "BLOCO 1 • USO & TRÁFICO",
          cards: [
            { color: "green", badge: "1. ART. 28 (USO)", heading: "Sem pena de prisão:", bullets: ["✓ Advertência, prestação de serviços ou curso (5m / 10m)."] },
            { color: "red", badge: "2. ART. 33 (TRÁFICO)", heading: "Caput e parágrafos:", bullets: ["✓ Caput: 5–15 anos | § 2º (Induzir uso): 1–3 anos.", "✓ § 4º (Privilegiado): reduz 1/6 a 2/3 (não hediondo)."] }
          ]
        },
        {
          section: "BLOCO 2 • ARTS. 34 A 37",
          cards: [
            { color: "purple", badge: "3. ESCADA DE PENAS", heading: "Decore os 4 artigos:", bullets: ["✓ 34 (Maquinário): 3–10 | 35 (Associação 2+): 3–10.", "✓ 36 (Financiamento): 8–20 | 37 (Informante): 2–6."] }
          ]
        }
      ]
    }
  };

  T["dir-abuso"] = {
    id: "dir-abuso",
    subjectId: "direito",
    title: "Lei nº 13.869/19 — Abuso de Autoridade",
    subtitle: "ATUALIZADO (revogou a Lei 4.898/65 da Apostila 2019!): Dolo específico e crimes operacionais",
    summary: {
      goldenKey: "Atenção: a Lei 4.898/65 da Apostila RUMO foi REVOGADA! Na Lei 13.869/19 TODOS os crimes exigem DOLO ESPECÍFICO (prejudicar outrem, beneficiar a si/terceiro ou mero capricho — art. 1º, § 1º). Busca domiciliar proibida: após 21h ou antes das 5h (art. 22)!",
      bancaFocus: {
        vunesp: "Cobra art. 1º, § 1º (dolo específico — não existe abuso culposo!), art. 16 (deixar de identificar-se ao preso) e art. 22 (violação de domicílio + horário 21h às 5h).",
        fgv: "Explora a exceção do art. 22, § 2º (não há crime se ingresso for para socorro, desastre ou flagrante delito) e efeitos da condenação (art. 4º — perda do cargo NÃO é automática!)."
      },
      sections: [
        {
          heading: "1. Regras Gerais e Crimes Mais Cobrados na PMESP",
          items: [
            { label: "Dolo Específico (Art. 1º, § 1º e § 2º)", text: "Exige finalidade específica (prejudicar, beneficiar ou capricho/satisfação pessoal). Divergência na interpretação de lei NÃO configura abuso de autoridade." },
            { label: "Art. 16 (Identificação ao Preso)", text: "Crime: DEIXAR de identificar-se ou identificar-se falsamente ao preso na captura ou interrogatório." },
            { label: "Art. 22 (Invasão de Domicílio & Horário 21h–5h)", text: "Crime invadir sem ordem judicial ou cumprir mandado de busca APÓS as 21h ou ANTES das 5h. § 2º: NÃO há crime em flagrante delito, desastre ou socorro!" },
            { label: "Efeitos da Condenação (Art. 4º)", text: "Perda do cargo e inabilitação (1 a 5 anos) NÃO são automáticos — exigem motivação na sentença e REINCIDÊNCIA em crime de abuso de autoridade!" }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • ABUSO DE AUTORIDADE",
      subtitle: "LEI 13.869/19 (REVOGOU A LEI 4.898/65)",
      goldenKey: "CHAVE DE OURO: Exige DOLO ESPECÍFICO (sem forma culposa!). Mandado domiciliar proibido: 21h às 5h (art. 22). Perda do cargo exige reincidência!",
      blocks: [
        {
          section: "BLOCO 1 • REGRAS GERAIS",
          cards: [
            { color: "amber", badge: "1. DOLO ESPECÍFICO", heading: "Art. 1º, § 1º:", bullets: ["✓ Prejudicar, beneficiar ou mero capricho.", "✗ Erro de interpretação de lei ≠ abuso."] },
            { color: "purple", badge: "2. EFEITOS (ART. 4º)", heading: "Perda do cargo:", bullets: ["✗ NÃO é automática! Exige reincidência em abuso."] }
          ]
        },
        {
          section: "BLOCO 2 • CRIMES OPERACIONAIS",
          cards: [
            { color: "red", badge: "3. DOMICÍLIO (ART. 22)", heading: "Horário & Exceções:", bullets: ["✗ Crime cumprir mandado após 21h ou antes das 5h.", "✓ Exclui crime: flagrante, desastre ou socorro."] },
            { color: "blue", badge: "4. ART. 16 (PRESO)", heading: "Identificação obrigatória:", bullets: ["✗ Crime deixar de se identificar ou mentir nome ao preso."] }
          ]
        }
      ]
    }
  };

  T["dir-cpm"] = {
    id: "dir-cpm",
    subjectId: "direito",
    title: "Decreto-Lei nº 1.001/69 — Código Penal Militar (CPM)",
    subtitle: "Arts. 9º, 149-156, 187-196, 202, 203 e 298 — Crime militar, Motim/Revolta, Deserção e Desacato",
    summary: {
      goldenKey: "Art. 9º (Lei 13.491/17): crimes militares incluem tipos do CP e Leis Especiais quando cometidos nas hipóteses do art. 9º! Motim (sem arma) vs. Revolta (ARMADOS). Deserção comum (> 8 dias) vs. Especial (art. 190 — instantânea!).",
      bancaFocus: {
        vunesp: "Cobra art. 9º (crime contra patrimônio sob adm. militar = crime militar!), Motim vs. Revolta (art. 149), Deserção comum (art. 187) vs. especial (art. 190) e Desacato a superior (art. 298).",
        fgv: "Explora Dormir em Serviço (art. 203 — só se em serviço de sentinela/vigia/plantão), Abandono de Posto (art. 195) e agravante do art. 298 par. único."
      },
      sections: [
        {
          heading: "1. Artigos do Edital CFS PMESP no CPM",
          items: [
            { label: "Art. 9º (Crimes Militares em Tempo de Paz)", text: "Militar da ativa contra militar da ativa; em lugar sujeito à adm. militar; em serviço; ou contra patrimônio sob adm. militar (inc. II, 'e'). Lei 13.491/17 ampliou para crimes da legislação penal comum." },
            { label: "Motim e Revolta (Art. 149)", text: "Motim = reunião de militares desobedecendo/recusando ordem (reclusão 4–8 anos). Revolta (par. único) = se os agentes estavam ARMADOS (reclusão 8–20 anos)!" },
            { label: "Deserção Comum (Art. 187) vs. Especial (Art. 190)", text: "Art. 187: ausentar-se sem licença por MAIS DE 8 DIAS. Art. 190 (Especial): deixar de se apresentar na partida do navio/aeronave ou deslocamento da unidade → crime INSTANTÂNEO (não espera 8 dias!)." },
            { label: "Abandono (195), Dormir (203) & Desacato a Superior (298)", text: "Art. 195: abandonar posto/serviço sem ordem superior. Art. 203: dormir em serviço de sentinela/vigia/plantão. Art. 298: desacatar superior (pena AGRAVADA se oficial general ou comandante da unidade!)." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CPM (DL 1.001/69)",
      subtitle: "ART. 9º, 149, 187-196, 202-203 E 298",
      goldenKey: "CHAVE DE OURO: Motim = sem arma; Revolta = ARMADOS. Deserção comum = > 8 dias; Especial (art. 190) = instantânea! Desacato (298) agrava se Cmt da unidade.",
      blocks: [
        {
          section: "BLOCO 1 • ART. 9º & MOTIM/REVOLTA",
          cards: [
            { color: "blue", badge: "1. ART. 9º (13.491/17)", heading: "Crime militar:", bullets: ["✓ Inclui crimes contra patrimônio sob adm. militar.", "✓ Abrange CP e leis penais comuns nas hipóteses do art. 9º."] },
            { color: "red", badge: "2. MOTIM vs. REVOLTA", heading: "Art. 149:", bullets: ["✓ Motim: sem arma (4–8 anos).", "✓ Revolta: ARMADOS (8–20 anos)."] }
          ]
        },
        {
          section: "BLOCO 2 • DESERÇÃO & DESACATO",
          cards: [
            { color: "amber", badge: "3. DESERÇÃO (187/190)", heading: "Prazo vs. Instantâneo:", bullets: ["✓ Comum (187): > 8 dias de ausência.", "✓ Especial (190): partida/deslocamento (instantâneo!)."] },
            { color: "purple", badge: "4. DESACATO (298)", heading: "Contra superior:", bullets: ["✓ Agravada se oficial general ou Cmt da unidade."] }
          ]
        }
      ]
    }
  };

  T["dir-cppm"] = {
    id: "dir-cppm",
    subjectId: "direito",
    title: "Decreto-Lei nº 1.002/69 — CPPM",
    subtitle: "Arts. 9º, 29, 220-224, 243 e 244 — IPM, Prisão Provisória e Flagrante Militar",
    summary: {
      goldenKey: "No CPPM (art. 243), qualquer pessoa PODE e os militares DEVEM prender quem for insubmisso, desertor ou esteja em flagrante delito — SEM precisar de autorização prévia de Governador ou Comandante!",
      bancaFocus: {
        vunesp: "Cobra finalidade do IPM (art. 9º), prisão em flagrante (arts. 243-244), quem pode efetuar prisão de militar (art. 223) e uso de algemas/força (art. 234).",
        fgv: "Cobra diferenças entre CPPM e CPP comum (ex.: insubmisso e desertor no art. 243; prisão preventiva decretada pela autoridade judiciária militar)."
      },
      sections: [
        {
          heading: "1. Artigos do Edital CFS PMESP no CPPM",
          items: [
            { label: "IPM — Finalidade (Art. 9º)", text: "Apuração sumária de fato que, nos termos legais, configure crime militar, e de sua autoria. Caráter de instrução provisória para a ação penal." },
            { label: "Ação Penal Militar (Art. 29)", text: "A ação penal é PÚBLICA e somente pode ser promovida por denúncia do Ministério Público Militar." },
            { label: "Prisão Provisória (Arts. 220 a 224)", text: "Ocorre durante o inquérito ou processo antes do trânsito em julgado. Art. 223: prisão de militar deve ser feita por outro militar de posto/graduação superior (ou igual mais antigo), salvo flagrante de crime comum." },
            { label: "Flagrante Delito (Arts. 243 e 244)", text: "Art. 243: qualquer pessoa PODE e os militares DEVEM prender insubmisso, desertor ou quem esteja em flagrante delito (independe de autorização prévia!). Art. 244: define as hipóteses de flagrante." }
          ]
        }
      ]
    },
    mindmap: {
      title: "MAPA MENTAL • CPPM (DL 1.002/69)",
      subtitle: "ARTS. 9º, 29, 220-224, 243 E 244",
      goldenKey: "CHAVE DE OURO: Ação penal militar é SEMPRE pública (art. 29). Art. 243: militares DEVEM prender insubmisso, desertor ou flagrante (sem autorização prévia!).",
      blocks: [
        {
          section: "BLOCO 1 • IPM & AÇÃO PENAL",
          cards: [
            { color: "blue", badge: "1. ARTS. 9º e 29", heading: "IPM e Denúncia:", bullets: ["✓ IPM (art. 9º): instrução provisória sobre crime militar.", "✓ Ação penal (art. 29): pública, exclusiva do MPM."] }
          ]
        },
        {
          section: "BLOCO 2 • PRISÃO & FLAGRANTE",
          cards: [
            { color: "green", badge: "2. ART. 243 (FLAGRANTE)", heading: "Quem prende:", bullets: ["✓ Qualquer pessoa PODE | Militares DEVEM.", "✓ Abrange insubmisso, desertor e flagrante."] },
            { color: "amber", badge: "3. ARTS. 220–224", heading: "Prisão provisória:", bullets: ["✓ Preventiva: decretada pela autoridade judiciária militar."] }
          ]
        }
      ]
    }
  };
})();
