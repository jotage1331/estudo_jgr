(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [], flashcards: [] };

  window.CADERNO_DATA.flashcards = [
    // --- DIREITO & LEIS ESPECIAIS ---
    {
      id: "fc-dir-01",
      subjectId: "direito",
      topicId: "dir-cf88",
      front: "CF/88 (Art. 42 e 142): Quais são as 3 vedações constitucionais expressas aos militares estaduais (PM/BM)?",
      back: "1) Sindicalização (proibida)\n2) Greve (proibida)\n3) Filiação a partido político enquanto em serviço ativo (proibida)."
    },
    {
      id: "fc-dir-02",
      subjectId: "direito",
      topicId: "dir-cf88",
      front: "CF/88 (Art. 144, § 6º): A quem se subordinam as Polícias Militares e os Corpos de Bombeiros Militares?",
      back: "Aos GOVERNADORES dos Estados, do Distrito Federal e dos Territórios (sendo forças auxiliares e reserva do Exército)."
    },
    {
      id: "fc-dir-03",
      subjectId: "direito",
      topicId: "dir-cadh",
      front: "CADH (Pacto de São José da Costa Rica, Art. 7º, 7): Qual é a ÚNICA exceção admitida à proibição de prisão por dívida?",
      back: "Inadimplemento de obrigação ALIMENTAR (mandado judicial por pensão alimentícia)."
    },
    {
      id: "fc-dir-04",
      subjectId: "direito",
      topicId: "dir-cpp",
      front: "CPP (Art. 158-A, § 1º): Quando se INICIA a cadeia de custódia dos vestígios?",
      back: "Na PRESERVAÇÃO do local de crime ou nos procedimentos policiais/periciais em que seja detectada a existência de vestígio (não apenas no IC!)."
    },
    {
      id: "fc-dir-05",
      subjectId: "direito",
      topicId: "dir-cpp",
      front: "CPP (Art. 244): Quando a busca pessoal INDEPENDE de mandado judicial?",
      back: "1) No caso de prisão;\n2) Quando houver FUNDADA SUSPEITA de posse de arma proibida ou objetos/papéis que constituam corpo de delito;\n3) Quando determinada no curso de busca domiciliar."
    },
    {
      id: "fc-dir-06",
      subjectId: "direito",
      topicId: "dir-cp",
      front: "CP (Art. 329): A resistência meramente PASSIVA (deitar no chão sem violência/ameaça) configura crime de resistência?",
      back: "NÃO! O crime de resistência (art. 329 CP) exige oposição à execução de ato legal mediante VIOLÊNCIA ou AMEAÇA."
    },
    {
      id: "fc-dir-07",
      subjectId: "direito",
      topicId: "dir-racismo",
      front: "Lei nº 7.716/89 (Art. 20-B): O que acontece quando racismo ou injúria racial é praticado por funcionário público no exercício da função?",
      back: "A pena é AUMENTADA de 1/3 até a metade! Além disso (art. 20-D), a vítima deve estar acompanhada de advogado ou defensor público em todos os atos."
    },
    {
      id: "fc-dir-08",
      subjectId: "direito",
      topicId: "dir-eca",
      front: "ECA (Art. 230 vs. 245): Apreender adolescente fora de flagrante/sem ordem judicial é CRIME ou infração administrativa?",
      back: "É CRIME (art. 230 ECA: detenção de 6 meses a 2 anos). Já deixar de comunicar maus-tratos (art. 245) ou divulgar nome de adolescente (art. 247) são INFRAÇÕES ADMINISTRATIVAS (multa)."
    },
    {
      id: "fc-dir-09",
      subjectId: "direito",
      topicId: "dir-jecrim",
      front: "Lei nº 9.099/95 (Art. 63): Qual teoria define a competência territorial no JECRIM?",
      back: "Teoria da ATIVIDADE (lugar em que foi PRATICADA a infração) — diferente do CPP comum, que adota a teoria do resultado!"
    },
    {
      id: "fc-dir-10",
      subjectId: "direito",
      topicId: "dir-tortura",
      front: "Lei nº 9.455/97 (Art. 1º, § 4º): Qual é a fração de aumento de pena na tortura cometida por agente público ou contra criança/gestante/deficiente/idoso?",
      back: "Aumenta-se de 1/6 até 1/3. Lembre também: tortura é INAFIAÇÁVEL e INSUSCETÍVEL de graça ou anistia (e admite extraterritorialidade — art. 2º)."
    },
    {
      id: "fc-dir-11",
      subjectId: "direito",
      topicId: "dir-ctb",
      front: "CTB (Art. 259): Quantos pontos gera cada categoria de infração de trânsito?",
      back: "Gravíssima: 7 pontos | Grave: 5 pontos | Média: 4 pontos | Leve: 3 pontos.\n(Atenção: teste de alcoolemia e recolhimento de CLA são MEDIDAS ADMINISTRATIVAS, não penalidades!)"
    },
    {
      id: "fc-dir-12",
      subjectId: "direito",
      topicId: "dir-maria-penha",
      front: "Lei Maria da Penha (Art. 12, III): Qual o prazo da autoridade policial para remeter ao juiz o pedido de medidas protetivas de urgência?",
      back: "48 HORAS (expediente apartado). E o art. 10-A veda expressamente a revitimização e depoimentos repetitivos."
    },
    {
      id: "fc-dir-13",
      subjectId: "direito",
      topicId: "dir-drogas",
      front: "Lei de Drogas (Arts. 34, 36 e 37): Qual a pena do financiamento ao tráfico (art. 36) e do informante/'olheiro' (art. 37)?",
      back: "Art. 36 (Financiamento): reclusão de 8 a 20 anos (maior que o caput!).\nArt. 37 (Informante/olheiro): crime autônomo, reclusão de 2 a 6 anos.\nArt. 34 (Maquinário): reclusão de 3 a 10 anos."
    },
    {
      id: "fc-dir-14",
      subjectId: "direito",
      topicId: "dir-abuso",
      front: "Lei de Abuso de Autoridade (Art. 22, § 1º, III): Qual é o horário PROIBIDO para cumprir mandado de busca e apreensão domiciliar?",
      back: "Após as 21h ou antes das 5h! (Cumprir entre 18h e 21h NÃO configura este crime específico)."
    },
    {
      id: "fc-dir-15",
      subjectId: "direito",
      topicId: "dir-cpm",
      front: "CPM (Art. 190 vs. 187): A deserção especial (não se apresentar na partida do navio/aeronave ou deslocamento da unidade) exige 8 dias de ausência?",
      back: "NÃO! O art. 190 (deserção especial) é crime INSTANTÂNEO — consuma-se no exato momento da partida. O prazo de mais de 8 dias é da deserção comum (art. 187)."
    },
    {
      id: "fc-dir-16",
      subjectId: "direito",
      topicId: "dir-dudh",
      front: "DUDH (Arts. 14 e 15): O direito de asilo vale para crimes comuns? E o que diz a DUDH sobre nacionalidade?",
      back: "1) Asilo (Art. 14): NÃO pode ser invocado em caso de perseguição por crimes de direito comum.\n2) Nacionalidade (Art. 15): Todo ser humano tem direito a uma nacionalidade; ninguém será arbitrariamente privado dela nem do direito de mudar de nacionalidade."
    },
    {
      id: "fc-dir-17",
      subjectId: "direito",
      topicId: "dir-cf88",
      front: "CF/88 (Art. 5º, XI): Quais são as 4 exceções que permitem entrar na casa sem consentimento do morador?",
      back: "A qualquer hora (dia ou noite):\n1) Flagrante delito\n2) Desastre\n3) Prestar socorro\n\nSOMENTE durante o DIA:\n4) Determinação judicial (mandado)."
    },
    {
      id: "fc-dir-18",
      subjectId: "direito",
      topicId: "dir-cf88",
      front: "CF/88 (Art. 5º, XLII a XLIV): Qual a diferença entre os crimes do mnemônico RAÇÃO e os do 3TH?",
      back: "• RAÇÃO (Racismo + Ação de grupos armados): INAFIANÇÁVEIS e IMPRESCRITÍVEIS.\n• 3TH (Tortura, Tráfico, Terrorismo e Hediondos): INAFIANÇÁVEIS e INSUSCETÍVEIS de graça ou anistia (mas são prescritíveis!)."
    },
    {
      id: "fc-dir-19",
      subjectId: "direito",
      topicId: "dir-cadh",
      front: "CADH (Arts. 4º e 5º, 4): Como devem ficar os presos processados em relação aos condenados? E quais restrições existem à pena de morte?",
      back: "• Art. 5º, 4: Processados (provisórios) devem ficar SEPARADOS dos condenados, salvo circunstâncias excepcionais.\n• Art. 4º (Pena de morte): Não pode ser restabelecida onde foi abolida e é proibida para crimes políticos, menores de 18, maiores de 70 e gestantes."
    },
    {
      id: "fc-dir-20",
      subjectId: "direito",
      topicId: "dir-cp",
      front: "CP (Art. 25, par. único e Art. 30): O que o Pacote Anticrime incluiu na legítima defesa e o que diz o art. 30 sobre circunstâncias pessoais?",
      back: "• Art. 25, par. único: Inclui expressamente o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida REFÉM.\n• Art. 30: Circunstâncias de caráter pessoal NÃO se comunicam, SALVO quando ELEMENTARES do crime (ex.: ser funcionário público no peculato)."
    },
    {
      id: "fc-dir-21",
      subjectId: "direito",
      topicId: "dir-cpp",
      front: "CPP (Arts. 249 e 311): Como deve ser feita a busca pessoal em mulher? E o juiz pode decretar prisão preventiva de ofício?",
      back: "• Busca em mulher (Art. 249): Feita por outra mulher, SE não importar retardamento ou prejuízo da diligência.\n• Preventiva (Art. 311 — Pacote Anticrime): O juiz NÃO pode mais decretar de ofício (exige requerimento do MP/querelante/assistente ou representação da autoridade policial)."
    },
    {
      id: "fc-dir-22",
      subjectId: "direito",
      topicId: "dir-racismo",
      front: "Lei nº 7.716/89 (Lei 14.532/23): Qual a pena da injúria racial (art. 2º-A) e qual a natureza de fabricar/veicular cruz suástica para divulgar nazismo (art. 20, § 1º)?",
      back: "• Injúria racial (Art. 2º-A): Reclusão de 2 a 5 anos e multa (agora equiparada ao racismo: inafiançável e imprescritível!).\n• Cruz suástica / nazismo (Art. 20, § 1º): É CRIME (reclusão de 2 a 5 anos e multa — nunca contravenção!)."
    },
    {
      id: "fc-dir-23",
      subjectId: "direito",
      topicId: "dir-eca",
      front: "ECA (Arts. 108, 121 e 122): Quais os prazos da internação provisória e definitiva, e quais as 3 hipóteses taxativas de internação?",
      back: "• Prazos: Provisória = máx. 45 dias | Definitiva = máx. 3 anos, reavaliada a cada 6 meses, liberação compulsória aos 21 anos.\n• Hipóteses (Art. 122): I) Grave ameaça/violência à pessoa; II) Reiteração em infrações graves; III) Descumprimento reiterado e injustificável de medida anterior (máx. 3 meses)."
    },
    {
      id: "fc-dir-24",
      subjectId: "direito",
      topicId: "dir-jecrim",
      front: "Lei nº 9.099/95 (Arts. 61, 69 e 76): O que é IMPO, quando não há prisão em flagrante no TCO e a Transação Penal gera reincidência?",
      back: "• IMPO (Art. 61): Contravenções penais + crimes com pena máxima ≤ 2 anos.\n• TCO (Art. 69): Se o autor comparecer ao Juizado ou assumir compromisso, NÃO se impõe prisão em flagrante nem fiança.\n• Transação Penal (Art. 76): NÃO gera reincidência nem efeitos civis (impedida se usada nos últimos 5 anos)."
    },
    {
      id: "fc-dir-25",
      subjectId: "direito",
      topicId: "dir-tortura",
      front: "Lei nº 9.455/97 (Art. 1º, § 3º e § 5º): Qual a pena da tortura com resultado morte e qual o efeito da condenação sobre o cargo público?",
      back: "• Resultado morte (§ 3º): Crime ÚNICO preterdoloso com reclusão de 8 a 16 anos (não é concurso com homicídio!).\n• Efeito (§ 5º): Perda AUTOMÁTICA do cargo/função pública + interdição para seu exercício pelo DOBRO do prazo da pena aplicada."
    },
    {
      id: "fc-dir-26",
      subjectId: "direito",
      topicId: "dir-ctb",
      front: "CTB (Lei 14.071/20 e Art. 269): Quais os limites de pontos para suspensão da CNH em 12 meses e qual o mnemônico das Medidas Administrativas?",
      back: "• Suspensão em 12 meses: 20 pts (2+ gravíssimas) | 30 pts (1 gravíssima) | 40 pts (0 gravíssimas ou condutor EAR).\n• Medidas Adm. (Art. 269 — mnemônico R/T, aplicadas na hora pelo agente): Retenção, Remoção, Recolhimento, Transbordo e Teste de alcoolemia."
    },
    {
      id: "fc-dir-27",
      subjectId: "direito",
      topicId: "dir-armas",
      front: "Estatuto do Desarmamento (Arts. 2º, 12 e 14): O SINARM abrange armas da PM? E qual a diferença entre Posse (art. 12) e Porte (art. 14)?",
      back: "• SINARM (Art. 2º, par. único): NÃO alcança armas das Forças Armadas e Auxiliares (PM/CBM → SIGMA/registros próprios).\n• Art. 12 (Posse irregular em casa/trabalho — uso permitido): detenção de 1 a 3 anos.\n• Art. 14 (Porte ilegal na rua — uso permitido): reclusão de 2 a 4 anos."
    },
    {
      id: "fc-dir-28",
      subjectId: "direito",
      topicId: "dir-maria-penha",
      front: "Lei Maria da Penha (Arts. 12-C e 24-A): O policial pode afastar o agressor do lar? E quem pode conceder fiança no descumprimento de medida protetiva?",
      back: "• Art. 12-C: Sim! Se o município não for sede de comarca e não houver delegado disponível, o POLICIAL afasta o agressor imediatamente e comunica o juiz em até 24 horas.\n• Art. 24-A (Descumprimento): Na prisão em flagrante, APENAS o JUIZ pode conceder fiança (delegado não pode!)."
    },
    {
      id: "fc-dir-29",
      subjectId: "direito",
      topicId: "dir-abuso",
      front: "Lei de Abuso de Autoridade (Art. 1º, § 1º e Art. 4º): Existe abuso de autoridade culposo? E a perda do cargo é automática na condenação?",
      back: "• Dolo específico (Art. 1º, § 1º): NÃO existe modalidade culposa! Exige finalidade específica (prejudicar outrem, beneficiar a si/terceiro ou mero capricho).\n• Perda do cargo (Art. 4º): NÃO é automática — exige motivação na sentença e REINCIDÊNCIA em crime de abuso de autoridade."
    },
    {
      id: "fc-dir-30",
      subjectId: "direito",
      topicId: "dir-cpm",
      front: "CPM (Art. 149): Qual é a diferença entre MOTIM e REVOLTA e quais são suas penas?",
      back: "• MOTIM (Art. 149, caput): Reunião de militares desobedecendo/recusando ordem ou praticando violência SEM armas → reclusão de 4 a 8 anos.\n• REVOLTA (Art. 149, par. único): Mesmo crime praticado por militares ARMADOS → reclusão de 8 a 20 anos."
    },
    {
      id: "fc-dir-31",
      subjectId: "direito",
      topicId: "dir-cppm",
      front: "CPPM (Arts. 29 e 243): De quem é a titularidade da ação penal militar? E quem pode ou deve prender em flagrante na esfera militar?",
      back: "• Art. 29: A ação penal militar é SEMPRE PÚBLICA, promovida exclusivamente por denúncia do Ministério Público Militar.\n• Art. 243: Qualquer pessoa PODE e os militares DEVEM prender quem for insubmisso, desertor ou esteja em flagrante delito (independe de autorização prévia!)."
    },

    // --- POP & REGULAMENTOS PMESP ---
    {
      id: "fc-pop-01",
      subjectId: "pop",
      topicId: "pop-rdpm",
      front: "RDPM (LC nº 893/01, Art. 2º, par. único): A quem NÃO se aplica o Regulamento Disciplinar da PMESP?",
      back: "1) Militares ocupantes de cargos públicos não militares ou eletivos;\n2) Magistrados da Justiça Militar;\n3) Militares do Estado REFORMADOS."
    },
    {
      id: "fc-pop-02",
      subjectId: "pop",
      topicId: "pop-rdpm",
      front: "RDPM (Art. 17): Como funciona e qual o prazo máximo da Permanência Disciplinar?",
      back: "Obrigação de permanecer na OPM SEM ficar trancado em compartimento (livre trânsito interno), comparecendo a todos os atos de instrução e serviço. Prazo máximo: 10 DIAS."
    },
    {
      id: "fc-pop-03",
      subjectId: "pop",
      topicId: "pop-pd",
      front: "Procedimento Disciplinar (PD) pode aplicar demissão ou expulsão?",
      back: "NÃO! Sanções exclusórias exigem processo regular específico: Conselho de Justificação (Oficiais), Conselho de Disciplina (Praças ≥ 10 anos) ou PAD (Praças < 10 anos)."
    },
    {
      id: "fc-pop-04",
      subjectId: "pop",
      topicId: "pop-dh",
      front: "Manual de DH da PMESP: Quais são os 5 princípios que regem o Uso Diferenciado da Força?",
      back: "1) Legalidade\n2) Necessidade\n3) Proporcionalidade\n4) Moderação\n5) Conveniência.\n(E presença policial + verbalização são os primeiros níveis de força!)."
    },
    {
      id: "fc-pop-05",
      subjectId: "pop",
      topicId: "pop-norsop",
      front: "Atividade Delegada (Diretriz PM3-002/02/14): Durante o turno, a quem o policial militar fica subordinado disciplinarmente?",
      back: "Exclusivamente à cadeia de comando e disciplina da PMESP (RDPM e CPM continuam valendo integralmente; nunca a fiscais civis)."
    },

    // --- PORTUGUÊS ---
    {
      id: "fc-pt-01",
      subjectId: "portugues",
      topicId: "pt-crase",
      front: "Crase: Quais são os 3 casos FACULTATIVOS clássicos de prova?",
      back: "1) Antes de nome próprio feminino (à/a Maria);\n2) Antes de pronome possessivo feminino singular (à/a sua supervisora);\n3) Após a preposição 'até' (até à/a praia)."
    },
    {
      id: "fc-pt-02",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      front: "Concordância Verbal: Qual a diferença entre HAVER (existir) e EXISTIR em locuções verbais?",
      back: "HAVER é impessoal → auxiliar fica no SINGULAR ('Deve haver soluções').\nEXISTIR é pessoal → concorda com o sujeito no PLURAL ('Devem existir soluções')."
    },
    {
      id: "fc-pt-03",
      subjectId: "portugues",
      topicId: "pt-acordo",
      front: "Novo Acordo (Hífen): Como funciona a Lei da Atração e Repulsa + Regra do R/S + Prefixo CO-?",
      back: "• Letras IGUAIS → hífen (micro-ondas, anti-inflamatório)\n• Letras DIFERENTES → junta (autoescola, infraestrutura)\n• Vogal + R/S → dobra sem hífen (antissocial, autorretrato)\n• CO- → sempre junta e cai o H (coerdeiro)."
    },
    {
      id: "fc-pt-04",
      subjectId: "portugues",
      topicId: "pt-classes",
      front: "Conjunções campeãs de VUNESP/FGV: O que significam CONQUANTO e DESTARTE?",
      back: "• CONQUANTO = Concessão (embora, ainda que, mesmo que).\n• DESTARTE = Conclusão (portanto, logo, por conseguinte)."
    },

    // --- RACIOCÍNIO LÓGICO ---
    {
      id: "fc-rl-01",
      subjectId: "rl",
      topicId: "rl-estruturas",
      front: "Proposição Lógica: O que é necessário para uma frase ser considerada uma PROPOSIÇÃO?",
      back: "Precisa ser uma oração DECLARATIVA, com VERBO e sentido completo, que possa ser classificada como VERDADEIRA (V) ou FALSA (F).\nEx.: 'São Paulo é a capital do Estado.' (V) | '2 + 2 = 5.' (F)."
    },
    {
      id: "fc-rl-02",
      subjectId: "rl",
      topicId: "rl-estruturas",
      front: "Proposição Lógica: Quais são os 5 tipos de frases que NÃO são proposições?",
      back: "1) Perguntas / Interrogativas ('Você estudou?')\n2) Ordens / Imperativas ('Apresente a arma!')\n3) Exclamativas ('Que dia bonito!')\n4) Frases sem verbo ('O edital do CFS')\n5) Sentenças abertas ('x + 3 = 10' ou 'Ele é PM' — falta definir quem é)."
    },
    {
      id: "fc-rl-03",
      subjectId: "rl",
      topicId: "rl-estruturas",
      front: "Princípios da Lógica: O que dizem a Identidade, a Não Contradição e o Terceiro Excluído?",
      back: "• Identidade: Uma proposição V é sempre V; uma F é sempre F.\n• Não Contradição: Nenhuma proposição pode ser V e F ao mesmo tempo.\n• Terceiro Excluído: Toda proposição é V ou F (não existe 'meio termo')."
    },
    {
      id: "fc-rl-04",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Conectivos Lógicos: Quais são os 5 conectivos principais e seus símbolos?",
      back: "• ∧  → Conjunção ('e')\n• ∨  → Disjunção inclusiva ('ou')\n• ⊻  → Disjunção exclusiva ('ou... ou')\n• →  → Condicional ('se... então')\n• ↔  → Bicondicional ('se e somente se')."
    },
    {
      id: "fc-rl-05",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Tabela-Verdade do E (∧) e do OU (∨): Qual é a regra rápida de cada um?",
      back: "• Conjunção E (P ∧ Q): Só é VERDADEIRA quando TODAS as partes são V (exigente!).\n• Disjunção OU (P ∨ Q): Só é FALSA quando TODAS as partes são F (basta uma V para ser V)."
    },
    {
      id: "fc-rl-06",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Tabela-Verdade do SE... ENTÃO (P → Q): Qual é o ÚNICO caso em que a condicional é FALSA?",
      back: "Apenas quando a 1ª é VERDADEIRA e a 2ª é FALSA (V → F = F — mnemônico: 'Vera Fischer é Falsa').\nNos outros 3 casos (V→V, F→V, F→F), o resultado é sempre VERDADEIRO!"
    },
    {
      id: "fc-rl-07",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Tabela-Verdade do SE E SOMENTE SE (↔) e do OU... OU (⊻): Como não confundir os dois?",
      back: "• Bicondicional (↔): é VERDADEIRA quando os valores são IGUAIS (V↔V ou F↔F).\n• Disjunção exclusiva (⊻): é VERDADEIRA quando os valores são DIFERENTES (V⊻F ou F⊻V)."
    },
    {
      id: "fc-rl-08",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Tabela-Verdade: Como calcular quantas LINHAS uma tabela-verdade terá?",
      back: "Use a fórmula 2ⁿ (onde n = número de proposições simples distintas).\n• 2 proposições (P, Q) → 2² = 4 linhas\n• 3 proposições (P, Q, R) → 2³ = 8 linhas\n• 4 proposições → 2⁴ = 16 linhas."
    },
    {
      id: "fc-rl-09",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Leis de De Morgan: Como negar uma proposição com E (∧) ou com OU (∨)?",
      back: "Nega TUDO e troca o conectivo (E vira OU; OU vira E):\n• ¬(P ∧ Q) ≡ ¬P ∨ ¬Q\n• ¬(P ∨ Q) ≡ ¬P ∧ ¬Q\nEx.: Negar 'Estudo E trabalho' → 'Não estudo OU não trabalho'."
    },
    {
      id: "fc-rl-10",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Negação do SE... ENTÃO (Regra do MANÉ): Como negar 'P → Q'?",
      back: "¬(P → Q) ≡ P ∧ ¬Q (MAntém a 1ª, troca por E, NEga a 2ª).\nAtenção: NUNCA negue 'Se... então' usando outro 'Se... então'!\nEx.: Negar 'Se estudo, então passo' → 'Estudo E não passo'."
    },
    {
      id: "fc-rl-11",
      subjectId: "rl",
      topicId: "rl-proposicional",
      front: "Equivalências do SE... ENTÃO (P → Q): Quais são as 2 formas equivalentes que mais caem em prova?",
      back: "1) Contrapositiva (inverte e nega tudo): ¬Q → ¬P\nEx.: 'Se estudo, passo' ≡ 'Se não passo, não estudo'.\n2) Regra do NEYMAR (NEga 1ª, troca por OU, Mantém 2ª): ¬P ∨ Q\nEx.: 'Se estudo, passo' ≡ 'Não estudo OU passo'."
    },
    {
      id: "fc-rl-12",
      subjectId: "rl",
      topicId: "rl-primeira-ordem",
      front: "Quantificadores (Regra do PEA): Como negar 'TODO A é B' e 'NENHUM A é B'?",
      back: "• Negação de TODO A é B → Pelo menos um / Existe / Algum A NÃO é B (NUNCA troque TODO por NENHUM!).\n• Negação de NENHUM A é B → Pelo menos um / Existe / Algum A É B."
    },

    // --- MATEMÁTICA & GEOMETRIA ---
    {
      id: "fc-mat-01",
      subjectId: "matematica",
      topicId: "mat-equacoes",
      front: "Equação do 2º Grau (ax² + bx + c = 0): Qual é a Fórmula de Bhaskara e o que indica o valor de Delta (Δ)?",
      back: "• Δ = b² - 4·a·c\n• x = (-b ± √Δ) / (2·a)\n\nAnálise do Δ:\n• Δ > 0 → 2 raízes reais diferentes\n• Δ = 0 → 1 raiz real (duas iguais)\n• Δ < 0 → NÃO existe raiz real."
    },
    {
      id: "fc-mat-02",
      subjectId: "matematica",
      topicId: "mat-equacoes",
      front: "Equação do 2º Grau: Qual é o atalho da Soma e Produto das raízes (sem usar Bhaskara)?",
      back: "• Soma (x₁ + x₂) = -b / a\n• Produto (x₁ · x₂) = c / a\n\nEx.: x² - 5x + 6 = 0 → dois números que somam 5 e multiplicam 6 → raízes 2 e 3!"
    },
    {
      id: "fc-mat-03",
      subjectId: "matematica",
      topicId: "mat-geometria",
      front: "Geometria Plana (Áreas — Parte 1): Quais as fórmulas de área do Quadrado, Retângulo, Paralelogramo e Triângulo?",
      back: "• Quadrado: A = l² (lado × lado)\n• Retângulo: A = b · h (base × altura)\n• Paralelogramo: A = b · h\n• Triângulo: A = (b · h) / 2."
    },
    {
      id: "fc-mat-04",
      subjectId: "matematica",
      topicId: "mat-geometria",
      front: "Geometria Plana (Áreas — Parte 2): Quais as fórmulas do Trapézio, Losango, Área do Círculo e Comprimento da Circunferência?",
      back: "• Trapézio: A = [(B + b) · h] / 2\n• Losango: A = (D · d) / 2 (diagonal maior × menor ÷ 2)\n• Área do Círculo: A = π · r²\n• Comprimento (Perímetro) da Circunferência: C = 2 · π · r."
    },
    {
      id: "fc-mat-05",
      subjectId: "matematica",
      topicId: "mat-geometria",
      front: "Triângulo Retângulo: Qual é o Teorema de Pitágoras e quais são os 2 triângulos pitagóricos mais cobrados em prova?",
      back: "• Teorema de Pitágoras: a² = b² + c² (hipotenusa² = cateto² + cateto²).\n• Campeões de prova (e seus múltiplos):\n  1) 3, 4 e 5 (ex.: 6-8-10, 9-12-15)\n  2) 5, 12 e 13."
    },
    {
      id: "fc-mat-06",
      subjectId: "matematica",
      topicId: "mat-geometria",
      front: "Geometria Espacial (Volumes): Quais as fórmulas de volume do Cubo, Paralelepípedo e Cilindro — e a conversão para Litros?",
      back: "• Cubo: V = a³\n• Paralelepípedo: V = c · l · h (comprimento × largura × altura)\n• Cilindro: V = π · r² · h (área da base × altura)\n\nConversão de ouro: 1 m³ = 1.000 L | 1 dm³ = 1 L | 1 cm³ = 1 mL."
    },
    {
      id: "fc-mat-07",
      subjectId: "matematica",
      topicId: "mat-juros",
      front: "Juros Simples: Quais são as fórmulas de Juros (J) e Montante (M), e qual é a pegadinha clássica de prova?",
      back: "• J = C · i · t  (ou J = C·i·t / 100 se usar 'i' em %)\n• M = C + J  (ou M = C · (1 + i·t))\n\nPegadinha clássica: Taxa (i) e Tempo (t) DEVEM estar na MESMA unidade (ex.: taxa ao mês → tempo em meses)!"
    },
    {
      id: "fc-mat-08",
      subjectId: "matematica",
      topicId: "mat-media",
      front: "Estatística (Mediana): Como calcular a MEDIANA para quantidade ÍMPAR e PAR de valores?",
      back: "PASSO 1 OBRIGATÓRIO: Colocar os números em ORDEM crescente (rol)!\n• Quantidade ÍMPAR: é o termo exatamente do MEIO.\n• Quantidade PAR: é a MÉDIA aritmética dos 2 termos centrais.\nEx.: [2, 4, 6, 10] → Mediana = (4 + 6) / 2 = 5."
    },
    {
      id: "fc-mat-09",
      subjectId: "matematica",
      topicId: "mat-media",
      front: "Estatística: Qual a diferença entre Média Aritmética Simples e Média Ponderada?",
      back: "• Média Simples: soma todos os valores e divide pela quantidade de termos.\n• Média Ponderada: multiplica cada valor pelo seu PESO, soma tudo e divide pela SOMA DOS PESOS:\n  Mp = (x₁·p₁ + x₂·p₂ + ...) / (p₁ + p₂ + ...)."
    },
    {
      id: "fc-mat-10",
      subjectId: "matematica",
      topicId: "mat-reais",
      front: "Progressão Aritmética (PA): Como encontrar a razão (r) e qual é a fórmula do Termo Geral (aₙ)?",
      back: "• Razão: r = a₂ - a₁ (um termo menos o anterior).\n• Termo Geral: aₙ = a₁ + (n - 1) · r\n\nEx.: Na PA (3, 7, 11, ...), r = 4.\nO 10º termo é: a₁₀ = 3 + (10 - 1)·4 = 3 + 36 = 39."
    },
    {
      id: "fc-mat-11",
      subjectId: "matematica",
      topicId: "mat-reais",
      front: "Progressão Aritmética (PA): Qual é a fórmula da Soma dos n primeiros termos (Sₙ)?",
      back: "• Sₙ = [(a₁ + aₙ) · n] / 2\n('Primeiro + Último, vezes a quantidade de termos, dividido por 2').\n\nEx.: Soma de 1 até 10: S₁₀ = [(1 + 10) · 10] / 2 = 55."
    },
    {
      id: "fc-mat-12",
      subjectId: "matematica",
      topicId: "mat-reais",
      front: "Progressão Aritmética (PA): O que diz a Propriedade do Termo Médio para 3 termos consecutivos (a, b, c)?",
      back: "O termo do meio é sempre a MÉDIA ARITMÉTICA dos seus vizinhos:\n• b = (a + c) / 2  (ou 2·b = a + c)\n\nEx.: Se (x, 10, 16) é uma PA → 10 = (x + 16)/2 → x = 4."
    }
  ];
})();
