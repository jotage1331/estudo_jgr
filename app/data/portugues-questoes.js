(function () {
  window.CADERNO_DATA = window.CADERNO_DATA || { edital: [], topics: {}, questions: [] };

  var Q = [
    // --- INTERPRETAÇÃO DE TEXTO ---
    {
      id: "pt-int-01",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      banca: "VUNESP",
      statement: "Leia o trecho: \"Embora a tecnologia tenha agilizado o registro de ocorrências, o atendimento humanizado continua sendo o fator decisivo para a confiança da população.\" Segundo o texto, é correto afirmar que:",
      options: [
        "A tecnologia substituiu completamente a necessidade de atendimento humanizado.",
        "O registro de ocorrências ficou mais lento após a adoção de novas tecnologias.",
        "Apesar do ganho de agilidade tecnológica, o trato humanizado segue essencial para a confiança pública.",
        "A população rejeita o uso de tecnologia no atendimento policial.",
        "O atendimento humanizado impede que as ocorrências sejam registradas com rapidez."
      ],
      correctIndex: 2,
      explanation: "Correta: C. A conjunção concessiva 'Embora' reconhece o avanço da tecnologia, mas destaca na oração principal que o atendimento humanizado continua sendo decisivo.\n• A e D contradizem o texto.\n• B inverte o fato ('agilizou' ≠ 'ficou mais lento').\n• E extrapola criando um conflito que o texto não menciona."
    },
    {
      id: "pt-int-02",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      banca: "FGV",
      statement: "Considere a frase: \"O sargento deixou de fazer rondas noturnas apenas depois de assumir a chefia da seção.\" O pressuposto lógico contido nessa afirmação é que:",
      options: [
        "O sargento nunca gostou de trabalhar no período noturno.",
        "Antes de assumir a chefia da seção, o sargento realizava rondas noturnas.",
        "Nenhum chefe de seção realiza rondas noturnas na corporação.",
        "O sargento voltará a fazer rondas noturnas no próximo mês.",
        "A chefia da seção exige menos dedicação que o policiamento noturno."
      ],
      correctIndex: 1,
      explanation: "Correta: B. A expressão 'deixou de fazer' carrega o pressuposto linguístico obrigatório de que a ação ocorria anteriormente.\n• A, C, D e E são extrapolações sem lastro nas palavras da frase."
    },
    {
      id: "pt-int-03",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      banca: "VUNESP",
      statement: "Em \"A revisão periódica do conteúdo evita o esquecimento, pois fortalece a memória de longo prazo\", a relação estabelecida pelo conectivo \"pois\" indica ideia de:",
      options: [
        "Consequência.",
        "Finalidade.",
        "Oposição.",
        "Causa / explicação.",
        "Concessão."
      ],
      correctIndex: 3,
      explanation: "Correta: D. O conectivo 'pois', anteposto ao verbo, introduz a causa/explicação do porquê a revisão periódica evita o esquecimento.\n• A (consequência) usaria 'de modo que'.\n• B (finalidade) usaria 'para que'.\n• C (oposição) usaria 'mas/porém'.\n• E (concessão) usaria 'embora/conquanto'."
    },
    {
      id: "pt-int-04",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      banca: "FGV",
      statement: "Em um texto argumentativo, quando uma alternativa de prova utiliza termos absolutos como \"sempre\", \"nunca\" ou \"exclusivamente\" para generalizar um exemplo pontual citado pelo autor, ocorre o erro clássico de:",
      options: [
        "Paráfrase fiel.",
        "Extrapolação.",
        "Coesão referencial.",
        "Denotação estrita.",
        "Pressuposto válido."
      ],
      correctIndex: 1,
      explanation: "Correta: B. Generalizar indevidamente um dado particular com termos absolutos ('sempre', 'nunca', 'exclusivamente') vai além do que o texto autoriza, configurando extrapolação.\n• As demais opções descrevem recursos corretos de leitura ou escrita, não esse erro."
    },

    // --- SINÔNIMOS E ANTÔNIMOS ---
    {
      id: "pt-sin-01",
      subjectId: "portugues",
      topicId: "pt-sinonimos",
      banca: "VUNESP",
      statement: "No trecho: \"As decisões do juiz foram tomadas de forma **inexorável**, surpreendendo os advogados de defesa\", a palavra destacada pode ser substituída, sem alteração de sentido no contexto, por:",
      options: [
        "benevolente.",
        "implacável.",
        "provisória.",
        "hesitante.",
        "superficial."
      ],
      correctIndex: 1,
      explanation: "Correta: B. 'Inexorável' significa aquilo que não cede a súplicas — sinônimo direto de implacável, inflexível, inevitável.\n• A (benevolente = bondoso) é quase oposto.\n• C (provisória = temporária), D (hesitante = indecisa) e E (superficial) fogem totalmente do sentido."
    },
    {
      id: "pt-sin-02",
      subjectId: "portugues",
      topicId: "pt-sinonimos",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que o par de palavras apresenta uma relação correta de ANTÔNIMOS:",
      options: [
        "Ratificar / Confirmar.",
        "Protelar / Postergar.",
        "Efêmero / Duradouro.",
        "Frugal / Sóbrio.",
        "Léxico / Vocabulário."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Efêmero' (passageiro, de curta duração) é antônimo direto de 'Duradouro'.\n• A, B, D e E trazem pares de SINÔNIMOS (Ratificar = confirmar; Protelar = postergar/adiar; Frugal = sóbrio; Léxico = vocabulário)."
    },
    {
      id: "pt-sin-03",
      subjectId: "portugues",
      topicId: "pt-sinonimos",
      banca: "FGV",
      statement: "Assinale a alternativa em que o emprego do parônimo ou homônimo destacado está CORRETO conforme a norma-padrão:",
      options: [
        "O comando decidiu **retificar** o elogio, confirmando a premiação do policial.",
        "O **tráfego** de entorpecentes foi combatido durante a operação noturna.",
        "O juiz resolveu **diferir** o pedido da defesa, concedendo a liberdade provisória.",
        "A **sessão** extraordinária do conselho durou cerca de duas horas.",
        "O tribunal determinou **caçar** o mandato do servidor condenado."
      ],
      correctIndex: 3,
      explanation: "Correta: D. 'Sessão' significa reunião ou espaço de tempo.\n• A: confirmar é RATIFICAR (retificar = corrigir).\n• B: comércio ilegal é TRÁFICO (tráfego = trânsito).\n• C: conceder é DEFERIR (diferir = divergir/adiar).\n• E: revogar/anular é CASSAR (caçar = perseguir animais)."
    },
    {
      id: "pt-sin-04",
      subjectId: "portugues",
      topicId: "pt-sinonimos",
      banca: "FGV",
      statement: "No período \"O regulamento exige que sejam eliminados os gastos **supérfluos** e mantidos apenas os itens **essenciais**\", os termos destacados estabelecem entre si relação de:",
      options: [
        "Sinonímia perfeita.",
        "Homonímia.",
        "Antonímia.",
        "Paronímia.",
        "Redundância."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Supérfluo' (desnecessário, dispensável) opõe-se diretamente a 'essencial' (indispensável), formando uma relação de antonímia."
    },

    // --- SENTIDO PRÓPRIO E FIGURADO ---
    {
      id: "pt-sen-01",
      subjectId: "portugues",
      topicId: "pt-sentido",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que a palavra destacada está empregada em seu sentido PRÓPRIO (denotativo):",
      options: [
        "A inflação está **devorando** o salário dos trabalhadores.",
        "Aquele jovem tem um coração de **pedra** diante dos problemas.",
        "A mãe **derreteu-se** de orgulho ao ver a formatura do filho.",
        "O médico recomendou que ele beba mais **água** durante o dia.",
        "O candidato **mergulhou** de cabeça nos livros nesta semana."
      ],
      correctIndex: 3,
      explanation: "Correta: D. 'Água' está no sentido literal de dicionário (substância líquida).\n• A ('devorando'), B ('pedra' = insensível), C ('derreteu-se' = emocionou-se) e E ('mergulhou' = dedicou-se) são usos conotativos (figurados)."
    },
    {
      id: "pt-sen-02",
      subjectId: "portugues",
      topicId: "pt-sentido",
      banca: "FGV",
      statement: "No período: \"As paredes daquela casa velha **testemunharam anos de solidão**\", o trecho destacado configura um exemplo de linguagem:",
      options: [
        "Denotativa, pois descreve um fato físico comprovável.",
        "Conotativa, caracterizando uma personificação (prosopopeia).",
        "Denotativa, correspondendo a uma metonímia.",
        "Conotativa, caracterizando uma comparação explícita.",
        "Denotativa, por tratar de elementos concretos da construção."
      ],
      correctIndex: 1,
      explanation: "Correta: B. 'Testemunhar' é ação humana atribuída a um ser inanimado ('paredes'), o que caracteriza linguagem conotativa com figura de personificação (prosopopeia)."
    },
    {
      id: "pt-sen-03",
      subjectId: "portugues",
      topicId: "pt-sentido",
      banca: "VUNESP",
      statement: "Na frase \"Durante as férias, li Machado de Assis e tomei dois copos de café pela manhã\", ocorre nos dois casos a figura de linguagem denominada:",
      options: [
        "Metáfora.",
        "Comparação.",
        "Metonímia.",
        "Prosopopeia.",
        "Antítese."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Li Machado de Assis' (autor pela obra) e 'tomei dois copos' (continente pelo conteúdo) são exemplos clássicos de Metonímia (substituição por proximidade de sentido)."
    },
    {
      id: "pt-sen-04",
      subjectId: "portugues",
      topicId: "pt-sentido",
      banca: "FGV",
      statement: "Assinale a alternativa que apresenta uma COMPARAÇÃO explícita (e não uma metáfora):",
      options: [
        "Aquele policial é uma muralha na defesa da equipe.",
        "Seus olhos são faróis na escuridão da rodovia.",
        "O tempo é um rio que não volta atrás.",
        "A viatura avançava rápida como um raio pela avenida.",
        "As palavras dele eram punhais afiados."
      ],
      correctIndex: 3,
      explanation: "Correta: D. A presença explícita do conectivo comparativo 'como' caracteriza Comparação.\n• A, B, C e E fazem comparações implícitas sem conectivo — portanto são Metáforas."
    },

    // --- PONTUAÇÃO ---
    {
      id: "pt-pon-01",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que o emprego da vírgula está INTEIRAMENTE correto conforme a norma-padrão:",
      options: [
        "Os alunos, que se prepararam bem conseguiram a vaga.",
        "Diante de tantos problemas operacionais, o diretor decidiu adiar a reunião.",
        "O prefeito do município, declarou que apoiará o novo projeto de segurança.",
        "Todos os funcionários trouxeram, os documentos necessários para a contratação.",
        "A leitura, de bons manuais técnicos ajuda na prova."
      ],
      correctIndex: 1,
      explanation: "Correta: B. 'Diante de tantos problemas operacionais' é um adjunto adverbial longo deslocado para o início da frase — vírgula obrigatória.\n• A: faltou fechar a vírgula dupla após 'bem'.\n• C: separa sujeito do verbo (proibido).\n• D: separa verbo do objeto direto (proibido).\n• E: separa nome do complemento/adjunto (proibido)."
    },
    {
      id: "pt-pon-02",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      banca: "VUNESP",
      statement: "Em qual das seguintes frases a vírgula foi utilizada para isolar um VOCATIVO?",
      options: [
        "São Paulo, 14 de julho de 2026.",
        "Não se esqueça de revisar a matéria, candidato.",
        "O policial, astuto e rápido, deteve o suspeito.",
        "Comprou cadernos, canetas, lápis e marcadores.",
        "Eu prefiro Direito Penal; ele, Raciocínio Lógico."
      ],
      correctIndex: 1,
      explanation: "Correta: B. 'Candidato' é o chamamento/interlocutor a quem se dirige a fala (vocativo).\n• A: separa local e data.\n• C: isola aposto/predicativo intercalado.\n• D: enumeração.\n• E: elipse/zeugma do verbo 'prefere'."
    },
    {
      id: "pt-pon-03",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      banca: "FGV",
      statement: "Na frase \"Eu prefiro Português; ela, Matemática\", a vírgula empregada após o pronome \"ela\" justifica-se por:",
      options: [
        "Isolar um vocativo.",
        "Separar o sujeito do seu predicado.",
        "Marcar a elipse (omissão) de um verbo já expresso anteriormente.",
        "Isolar um adjunto adverbial deslocado.",
        "Separar uma oração subordinada adversativa."
      ],
      correctIndex: 2,
      explanation: "Correta: C. A vírgula substitui o verbo 'prefere', evitando repetição — caso clássico de elipse/zeugma muito cobrado pela FGV e VUNESP."
    },
    {
      id: "pt-pon-04",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que a vírgula dupla isola corretamente um termo intercalado:",
      options: [
        "Determinou-se, após a análise das imagens a identificação do suspeito.",
        "Determinou-se após a análise das imagens, a identificação do suspeito.",
        "Determinou-se, após a análise das imagens, a identificação do suspeito.",
        "Determinou-se após a análise, das imagens, a identificação do suspeito.",
        "Determinou-se, após, a análise das imagens a identificação do suspeito."
      ],
      correctIndex: 2,
      explanation: "Correta: C. O adjunto adverbial intercalado ('após a análise das imagens') exige vírgula abrindo E fechando. Deixar apenas uma vírgula (A ou B) separa indevidamente o verbo do sujeito paciente."
    },

    // --- CLASSES DE PALAVRAS ---
    {
      id: "pt-cla-01",
      subjectId: "portugues",
      topicId: "pt-classes",
      banca: "VUNESP",
      statement: "Na frase: \"O **olhar** daquela criança transmitia uma **profunda** melancolia\", as palavras destacadas pertencem, respectivamente, às classes:",
      options: [
        "Verbo e Adjetivo.",
        "Substantivo e Advérbio.",
        "Substantivo e Adjetivo.",
        "Verbo e Advérbio.",
        "Pronome e Adjetivo."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Olhar' está precedido pelo artigo definido 'O', sofrendo substantivação (funciona como substantivo). 'Profunda' caracteriza o substantivo 'melancolia', sendo adjetivo."
    },
    {
      id: "pt-cla-02",
      subjectId: "portugues",
      topicId: "pt-classes",
      banca: "VUNESP",
      statement: "Identifique a alternativa em que a palavra \"muito\" (ou sua flexão) funciona como ADVÉRBIO:",
      options: [
        "Havia muitas pessoas interessadas no curso de formação.",
        "Os candidatos estavam muito cansados após o teste físico.",
        "O muito com Deus é suficiente para vencer.",
        "Recebemos muitos relatórios durante o plantão.",
        "Poucos sabem o valor de muito esforço diário."
      ],
      correctIndex: 1,
      explanation: "Correta: B. Em 'muito cansados', 'muito' modifica o adjetivo 'cansados' e permanece invariável → advérbio de intensidade.\n• A, D e E: acompanha substantivo (pessoas, relatórios, esforço) → pronome indefinido.\n• C: precedido do artigo 'O' → substantivo."
    },
    {
      id: "pt-cla-03",
      subjectId: "portugues",
      topicId: "pt-classes",
      banca: "FGV",
      statement: "Em \"**Conquanto** o clima fosse adverso, os policiais concluíram o resgate com êxito\", a conjunção destacada estabelece relação de:",
      options: [
        "Condição (equivalente a 'caso').",
        "Conclusão (equivalente a 'portanto').",
        "Concessão (equivalente a 'embora' / 'ainda que').",
        "Proporção (equivalente a 'à medida que').",
        "Causa (equivalente a 'visto que')."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Conquanto' é uma das conjunções concessivas favoritas de VUNESP e FGV — equivale exatamente a 'embora', 'ainda que', 'mesmo que' (quebra de expectativa)."
    },
    {
      id: "pt-cla-04",
      subjectId: "portugues",
      topicId: "pt-classes",
      banca: "FGV",
      statement: "Assinale a alternativa em que o termo \"a\" funciona como PRONOME PESSOAL OBLÍQUO:",
      options: [
        "Aprovamos a proposta de revisão do POP.",
        "O comandante é favorável a mudanças operacionais.",
        "Não a vi durante a formatura no batalhão.",
        "Sua conclusão é idêntica à que eu apresentei ontem.",
        "Ficamos frente a frente durante a instrução."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Não a vi' = 'Não vi ela' → pronome pessoal oblíquo átono.\n• A: artigo definido.\n• B e E: preposição.\n• D: 'à' = preposição 'a' + pronome demonstrativo 'a' (= aquela)."
    },

    // --- CONCORDÂNCIA VERBAL E NOMINAL ---
    {
      id: "pt-con-01",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que a concordância VERBAL está de acordo com a norma-padrão:",
      options: [
        "Devem fazer dez anos que o órgão público não realiza contratações.",
        "Já fazem muitos meses que os novos soldados iniciaram o treinamento.",
        "Naquele setor de atendimento, houveram reclamações sobre a demora.",
        "Podem existir soluções mais simples para o problema de infraestrutura.",
        "Haviam muitos candidatos aguardando a abertura dos portões."
      ],
      correctIndex: 3,
      explanation: "Correta: D. Diferente de 'haver', o verbo EXISTIR é pessoal e concorda com o sujeito ('soluções') → 'Podem existir soluções'.\n• A e B: 'fazer' (tempo decorrido) é impessoal → 'Deve fazer' / 'Já faz'.\n• C e E: 'haver' (existir/ocorrer) é impessoal → 'houve' / 'Havia'."
    },
    {
      id: "pt-con-02",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      banca: "VUNESP",
      statement: "Assinale a alternativa que apresenta concordância verbal CORRETA com a partícula \"SE\":",
      options: [
        "Organizou-se as pastas de documentos ontem à tarde.",
        "Tratam-se de assuntos urgentes na reunião de hoje.",
        "Vende-se excelentes apartamentos neste condomínio.",
        "Reformaram-se as viaturas antigas da corporação.",
        "Precisam-se de novos instrutores para o curso."
      ],
      correctIndex: 3,
      explanation: "Correta: D. 'Reformar' é VTD + SE (partícula apassivadora) → 'As viaturas antigas foram reformadas' (concorda no plural).\n• A e C: VTD + SE → deveriam estar no plural ('Organizaram-se', 'Vendem-se').\n• B e E: VTI + SE (índice de indeterminação) → obrigatórios no singular ('Trata-se de', 'Precisa-se de')."
    },
    {
      id: "pt-con-03",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      banca: "VUNESP",
      statement: "Assinale a alternativa que atende plenamente às regras de concordância NOMINAL da norma-padrão:",
      options: [
        "Seguem anexas aos processos as cópias dos documentos solicitados.",
        "Os policiais civis e militares mantiveram-se alertas durante toda a operação.",
        "Naquele setor do batalhão, as funcionárias estavam meia apreensivas.",
        "Havia menas viaturas disponíveis naquele turno noturno.",
        "Os uniformes da equipe de apoio eram azul-marinhos."
      ],
      correctIndex: 0,
      explanation: "Correta: A. 'Anexo' é adjetivo e concorda em gênero e número com 'as cópias' → 'anexas'.\n• B: 'alerta' é invariável ('mantiveram-se alerta').\n• C: 'meio' (= um pouco) é advérbio invariável ('meio apreensivas').\n• D: 'menos' nunca varia.\n• E: 'azul-marinho' é invariável."
    },
    {
      id: "pt-con-04",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      banca: "FGV",
      statement: "Assinale a opção em que a concordância está INCORRETA segundo a norma-padrão:",
      options: [
        "Compramos caro aquelas ferramentas de precisão.",
        "Elas mesmas decidiram revisar o procedimento operacional.",
        "Seguem em anexos as vistorias realizadas na última semana.",
        "Havia menos vagas destinadas ao cargo neste ano.",
        "Os alunos encontraram bastantes dificuldades na prova."
      ],
      correctIndex: 2,
      explanation: "Correta (incorreta na frase): C. A locução 'em anexo' é INVARIÁVEL (o certo é 'Seguem em anexo as vistorias').\n• A: 'caro' modifica o verbo comprar (advérbio invariável).\n• B: 'mesmas' concorda com 'Elas'.\n• D: 'menos' é invariável.\n• E: 'bastantes' = 'muitas' (adjetivo que acompanha 'dificuldades', varia normalmente)."
    },

    // --- ACENTUAÇÃO GRÁFICA ---
    {
      id: "pt-ace-01",
      subjectId: "portugues",
      topicId: "pt-acentuacao",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que TODAS as palavras são acentuadas pela MESMA regra de acentuação gráfica:",
      options: [
        "café – também – herói.",
        "saúde – país – baú.",
        "médico – fácil – parabéns.",
        "história – tórax – saída.",
        "bússola – caráter – chapéu."
      ],
      correctIndex: 1,
      explanation: "Correta: B. 'Sa-ú-de', 'pa-í-s' e 'ba-ú' são TODAS acentuadas pela regra do HIATO (I e U tônicos sozinhos na sílaba ou seguidos de S).\n• A: café/também (oxítonas) vs. herói (ditongo aberto).\n• C, D e E misturam proparoxítonas, paroxítonas, oxítonas e hiatos."
    },
    {
      id: "pt-ace-02",
      subjectId: "portugues",
      topicId: "pt-acentuacao",
      banca: "FGV",
      statement: "A palavra \"ideia\" não leva acento gráfico. Assinale a alternativa que apresenta uma palavra que NÃO recebe acento pelo MESMO motivo:",
      options: [
        "Assembleia.",
        "Chapéu.",
        "Rainha.",
        "Feiura.",
        "Enjoo."
      ],
      correctIndex: 0,
      explanation: "Correta: A. Assim como 'ideia', 'assembleia' perdeu o acento por conter ditongo aberto (EI/OI) em palavra PAROXÍTONA.\n• B: chapéu mantém acento (oxítona em ÉU).\n• C: rainha não acentua o hiato por ser seguido de NH.\n• D: feiura (U tônico após ditongo).\n• E: enjoo (hiato OO)."
    },
    {
      id: "pt-ace-03",
      subjectId: "portugues",
      topicId: "pt-acentuacao",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que TODAS as palavras são proparoxítonas:",
      options: [
        "tráfego – bússola – sílaba.",
        "caráter – médico – vírus.",
        "história – água – dicionário.",
        "álbum – órgão – bíceps.",
        "saída – júri – alguém."
      ],
      correctIndex: 0,
      explanation: "Correta: A. Trá-fe-go, bús-so-la e sí-la-ba têm a sílaba tônica na antepenúltima posição — todas proparoxítonas.\n• B, C, D e E trazem paroxítonas, hiatos ou oxítonas."
    },
    {
      id: "pt-ace-04",
      subjectId: "portugues",
      topicId: "pt-acentuacao",
      banca: "FGV",
      statement: "A palavra \"rainha\" NÃO recebe acento gráfico no \"i\" tônico porque:",
      options: [
        "É uma oxítona terminada em A.",
        "Forma um ditongo crescente.",
        "O 'i' tônico em hiato é seguido pelo dígrafo NH.",
        "Todas as paroxítonas terminadas em A são proibidas de ter acento, sem exceções.",
        "Perdeu o acento apenas com o Novo Acordo Ortográfico."
      ],
      correctIndex: 2,
      explanation: "Correta: C. Na regra do hiato (I e U tônicos), há duas exceções clássicas que impedem o acento: antes de NH (rainha, moinho, bainha) e após ditongo em paroxítona (feiura)."
    },

    // --- NOVO ACORDO ORTOGRÁFICO ---
    {
      id: "pt-aco-01",
      subjectId: "portugues",
      topicId: "pt-acordo",
      banca: "VUNESP",
      statement: "De acordo com a ortografia oficial vigente (Novo Acordo Ortográfico), assinale a alternativa em que TODAS as palavras estão grafadas corretamente:",
      options: [
        "Ele tem muito enjôo quando viaja de navio.",
        "O novo servidor agiu com extrema tranqüilidade.",
        "A assembleia de condomínio aprovou reformas na infraestrutura.",
        "É preciso evitar atitudes anti-sociais no ambiente de trabalho.",
        "O heróico resgate durou mais de três horas."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Assembleia' (sem acento, ditongo aberto paroxítona) e 'infraestrutura' (vogais diferentes a+e juntam sem hífen) estão perfeitas.\n• A: enjoo (sem ^).\n• B: tranquilidade (sem trema).\n• D: antissociais (vogal + S dobra o S sem hífen).\n• E: heroico (sem acento)."
    },
    {
      id: "pt-aco-02",
      subjectId: "portugues",
      topicId: "pt-acordo",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que o uso do HÍFEN está INCORRETO segundo o Novo Acordo Ortográfico:",
      options: [
        "Micro-ônibus.",
        "Auto-escola.",
        "Super-resistente.",
        "Anti-inflamatório.",
        "Sub-base."
      ],
      correctIndex: 1,
      explanation: "Correta (grafia incorreta): B. 'Auto' + 'escola' tem vogais DIFERENTES (o + e) → opostos se atraem → 'autoescola' (sem hífen).\n• A (o-ô), D (i-i), E (b-b) e C (r-r): letras iguais se repelem com hífen."
    },
    {
      id: "pt-aco-03",
      subjectId: "portugues",
      topicId: "pt-acordo",
      banca: "FGV",
      statement: "Assinale a alternativa em que a grafia com prefixo obedece corretamente às regras do Novo Acordo Ortográfico:",
      options: [
        "co-herdeiro e anti-social.",
        "mini-saia e ultra-som.",
        "coerdeiro e antissocial.",
        "contra-indicação e microondas.",
        "superhomem e auto-estrada."
      ],
      correctIndex: 2,
      explanation: "Correta: C. O prefixo CO- sempre se junta à palavra seguinte e elimina o H ('coerdeiro'); e vogal + S dobra o S sem hífen ('antissocial').\n• A, B, D e E erram na regra de atração/repulsa ou do H: certo é minissaia, ultrassom, contraindicação, micro-ondas, super-homem, autoestrada."
    },
    {
      id: "pt-aco-04",
      subjectId: "portugues",
      topicId: "pt-acordo",
      banca: "FGV",
      statement: "Sobre os hiatos OO e EE no Novo Acordo Ortográfico, assinale a frase inteiramente CORRETA:",
      options: [
        "Os candidatos lêem o edital com atenção antes do vôo.",
        "Eles veem a importância da revisão e creem na aprovação.",
        "Eles vêem o problema, mas não crêem na solução.",
        "O vôo atrasou porque os passageiros leem os avisos devagar.",
        "Os oficiais crêem que o novo sistema já funciona."
      ],
      correctIndex: 1,
      explanation: "Correta: B. Os hiatos OO e EE perderam o acento circunflexo: 'veem', 'creem', 'leem', 'voo', 'enjoo' escrevem-se sem acento."
    },

    // --- CRASE ---
    {
      id: "pt-cra-01",
      subjectId: "portugues",
      topicId: "pt-crase",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que o sinal indicador de crase está empregado CORRETAMENTE:",
      options: [
        "O palestrante começou à falar para uma plateia atenta.",
        "O atendimento médico estará disponível à partir das 8 horas.",
        "Dedicou-se àquela tarefa exaustiva com muita persistência.",
        "Ele comprou o equipamento novo à prazo.",
        "O comando fez referência à normas antigas."
      ],
      correctIndex: 2,
      explanation: "Correta: C. Quem se dedica, dedica-se A algo + pronome demonstrativo 'aquela' = 'àquela'.\n• A e B: antes de verbo no infinitivo (falar, partir) → crase proibida.\n• D: antes de palavra masculina ('prazo') → proibida.\n• E: 'a' no singular antes de plural ('normas') → proibida."
    },
    {
      id: "pt-cra-02",
      subjectId: "portugues",
      topicId: "pt-crase",
      banca: "FGV",
      statement: "Assinale a alternativa em que o uso da crase é FACULTATIVO:",
      options: [
        "Entregou o relatório à sua supervisora logo cedo.",
        "Às vezes, prefiro revisar o conteúdo em silêncio.",
        "O marinheiro finalmente retornou à terra natal.",
        "Chegaremos à cidade logo ao anoitecer.",
        "A instrução começará exatamente às 14h."
      ],
      correctIndex: 0,
      explanation: "Correta: A. Antes de pronome possessivo feminino singular ('sua'), a crase é facultativa ('à sua' ou 'a sua').\n• B: locução adverbial feminina (obrigatória).\n• C: 'terra' especificada por 'natal' (obrigatória).\n• D: regência 'chegar a' + 'a cidade' (obrigatória).\n• E: hora exata (obrigatória)."
    },
    {
      id: "pt-cra-03",
      subjectId: "portugues",
      topicId: "pt-crase",
      banca: "VUNESP",
      statement: "Assinale a alternativa em que o paralelismo e o uso da crase com horários estão CORRETOS:",
      options: [
        "O expediente funciona de 8h às 17h.",
        "A guarda permanecerá no local desde às 14h.",
        "O curso será ministrado das 9h às 18h.",
        "A reunião foi remarcada para às 20h.",
        "O plantão ocorre das 7h a 19h."
      ],
      correctIndex: 2,
      explanation: "Correta: C. 'Das 9h às 18h' mantém paralelismo perfeito (de + as ... a + as).\n• A e E quebram o paralelismo (certo: 'de 8h a 17h' ou 'das 8h às 17h').\n• B e D têm preposição antes da hora ('desde', 'para') → sem crase ('desde as 14h', 'para as 20h')."
    },
    {
      id: "pt-cra-04",
      subjectId: "portugues",
      topicId: "pt-crase",
      banca: "FGV",
      statement: "Considerando as regras especiais das palavras \"casa\", \"terra\" e \"distância\", assinale a frase CORRETA:",
      options: [
        "Após o expediente, voltei à casa para descansar.",
        "Os tripulantes desceram do navio e voltaram à terra.",
        "A viatura permaneceu à distância observando a movimentação.",
        "O posto policial ficava à distância de 100 metros da praça.",
        "Voltei a casa dos meus pais no fim de semana."
      ],
      correctIndex: 3,
      explanation: "Correta: D. 'Distância' está determinada ('de 100 metros') → crase obrigatória.\n• A, B e C: casa, terra e distância sem especificação → SEM crase.\n• E: 'casa' está especificada ('dos meus pais') → exige crase ('à casa dos meus pais')."
    }
  ];

  window.CADERNO_DATA.questions = window.CADERNO_DATA.questions.concat(Q);
})();
