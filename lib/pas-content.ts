/**
 * Conteudo PAS 1 (UnB/Cebraspe) — Todas as disciplinas.
 *
 * Fonte de dominio do app: topicos da Matriz de Referencia (1a etapa),
 * obras do subprograma 2026-2028 usadas no app e o banco de 80 questoes.
 *
 * Validacao automatica: `npm run validate:content`.
 */

export type Discipline =
  | "filosofia"
  | "sociologia"
  | "literatura"
  | "conceitos-de-texto"
  | "artes"
  | "geografia"
  | "historia";

export const ALL_DISCIPLINES: Discipline[] = [
  "filosofia",
  "sociologia",
  "literatura",
  "conceitos-de-texto",
  "artes",
  "geografia",
  "historia",
];

export type TopicId =
  | "existencia"
  | "pensamento-critico"
  | "argumentacao"
  | "apologia"
  | "reducionismo"
  | "cultura"
  | "marcadores-sociais"
  | "decolonialidade"
  | "bauman"
  | "krenak"
  | "lelia-gonzalez"
  | "urbano-ii"
  | "generos-literarios"
  | "figuras-linguagem"
  | "poesia-pas"
  | "narrativa-pas"
  | "interpretacao"
  | "coesao-coerencia"
  | "tipologia-textual"
  | "intertextualidade"
  | "arte-brasileira"
  | "musica-pas"
  | "artes-cenicas"
  | "patrimonio-cultural"
  | "cartografia"
  | "biomas-cerrado"
  | "urbanizacao"
  | "questao-ambiental"
  | "pre-historia-brasil"
  | "colonizacao"
  | "independencia"
  | "escravidao-resistencia"
  | "mito-e-razao"
  | "etica-filosofica"
  | "filosofia-politica"
  | "trabalho-sociedade"
  | "instituicoes-sociais"
  | "populacao"
  | "recursos-hidricos"
  | "clima-vegetacao"
  | "antiguidade-classica"
  | "medieval"
  | "africa-precolonial"
  | "trovadorismo"
  | "barroco-arcadismo"
  | "generos-textuais"
  | "arte-antiga"
  | "arte-africana-indigena";

export type TrapType =
  | "absoluta"
  | "causa-efeito"
  | "troca-sujeito"
  | "conceito-invertido"
  | "etnocentrismo-relativismo";

export type QuestionType = "A" | "C";
export type TypeAAnswer = "C" | "E";
export type TypeCAnswer = "A" | "B" | "C" | "D";

interface QuestionBase {
  id: string;
  discipline: Discipline;
  topic: TopicId;
  workId?: WorkId;
  baseText: string;
  baseSource: string;
  statement: string;
  explanation: string;
  traps: TrapType[];
  trapExplanation: string;
  difficulty: 1 | 2 | 3;
  generated?: boolean;
}

export interface TypeAQuestion extends QuestionBase {
  type: "A";
  answer: TypeAAnswer;
}

export interface TypeCQuestion extends QuestionBase {
  type: "C";
  options: [string, string, string, string];
  answer: TypeCAnswer;
}

export type Question = TypeAQuestion | TypeCQuestion;

export type WorkId =
  | "apologia"
  | "bauman-redes"
  | "krenak-ideias"
  | "lelia-amefricanidade"
  | "urbano-clermont"
  | "gregorio-vicios"
  | "gregorio-caramurus"
  | "sermao-bom-ladrao"
  | "camoes-mudam-se"
  | "carta-caminha"
  | "epopeia-gilgamesh"
  | "cancao-peregrina"
  | "divina-comedia-hq"
  | "medeia"
  | "pena-e-lei"
  | "canto-escravos"
  | "saga-amazonia"
  | "obrigado-darcy"
  | "palmares-1999"
  | "serra-capivara"
  | "manto-tupinamba"
  | "coliseu"
  | "guerras-brasil"
  | "falas-terra"
  | "terraplanismo-tedx"
  | "art5-constituicao"
  | "cerrado-morrendo"
  | "garimpo-yanomami";

export interface TopicContent {
  concepts: string[];
  examples: string[];
  pasTips: string[];
}

export interface Topic {
  id: TopicId;
  discipline: Discipline;
  label: string;
  description: string;
  content?: TopicContent;
}

export interface Work {
  id: WorkId;
  title: string;
  author: string;
  year: string;
  discipline: Discipline;
  genre: string;
  summary: string[];
  keyIdeas: string[];
  watchOut: string[];
  topics: TopicId[];
}

export const DISCIPLINE_LABEL: Record<Discipline, string> = {
  filosofia: "Filosofia",
  sociologia: "Sociologia",
  literatura: "Literatura",
  "conceitos-de-texto": "Conceitos de Texto",
  artes: "Artes",
  geografia: "Geografia",
  historia: "Historia",
};

export const TRAP_LABEL: Record<TrapType, { label: string; tip: string }> = {
  absoluta: {
    label: "Palavra absoluta",
    tip: "Sempre, nunca, exclusivamente, somente, qualquer. Desconfie, mas confira: as vezes o absoluto esta correto.",
  },
  "causa-efeito": {
    label: "Causa e efeito invertidos",
    tip: "O item troca o que provoca pelo que e provocado, ou cria causalidade onde so ha sucessao.",
  },
  "troca-sujeito": {
    label: "Troca de sujeito",
    tip: "Atribui a ideia ou a acao a outro autor/personagem (ex.: Socrates x Platao).",
  },
  "conceito-invertido": {
    label: "Conceito invertido",
    tip: "Usa o vocabulario certo para afirmar o contrario do que o autor defende.",
  },
  "etnocentrismo-relativismo": {
    label: "Etnocentrismo x relativismo",
    tip: "Troca um conceito pelo outro: julgar pelo proprio padrao (etnocentrismo) x compreender pelo padrao do outro (relativismo).",
  },
};

/* -------------------------------- TOPICOS --------------------------------- */

export const TOPICS: Topic[] = [
  // ======================== FILOSOFIA ========================
  {
    id: "existencia", discipline: "filosofia", label: "Existencia humana como problema",
    description: "Sentido, finitude, liberdade e a pergunta 'o que e o ser humano?'.",
    content: {
      concepts: [
        "A filosofia nasce da admiracao (thaumazein): o espanto diante do mundo leva o ser humano a perguntar por que as coisas sao como sao.",
        "A pergunta 'o que e o ser humano?' nao tem resposta unica. Para os gregos, o humano e um animal racional (zoon logikon); para os existencialistas, a existencia precede a essencia — primeiro existimos, depois nos definimos.",
        "Finitude: saber que vamos morrer muda o modo como vivemos. Heidegger chama isso de 'ser-para-a-morte': a consciencia da morte nos forca a dar sentido a vida.",
        "Liberdade e responsabilidade caminham juntas. Para Sartre, estamos 'condenados a ser livres': cada escolha nos define, e nao ha como fugir disso.",
      ],
      examples: [
        "Socrates: 'Uma vida sem exame nao vale a pena ser vivida' — a reflexao e o que nos torna humanos.",
        "O mito de Sisifo (Camus): mesmo numa tarefa absurda e repetitiva, o ser humano busca sentido.",
        "No dia a dia: quando um adolescente escolhe uma profissao, esta respondendo 'quem eu quero ser?' — uma questao existencial.",
      ],
      pasTips: [
        "O Cebraspe gosta de cobrar a diferenca entre determinismo (o humano e produto do meio) e liberdade (o humano faz escolhas). Cuidado com afirmacoes absolutas como 'o ser humano e totalmente livre'.",
        "Nao confunda a posicao de Socrates (razao como guia) com a de Sartre (liberdade radical sem essencia previa).",
      ],
    },
  },
  {
    id: "pensamento-critico", discipline: "filosofia", label: "Pensamento critico",
    description: "Atitude filosofica, senso comum, exame de razoes e evidencias.",
    content: {
      concepts: [
        "Senso comum e o conhecimento espontaneo, nao sistematizado, que usamos no cotidiano. E util, mas pode ser enganoso — 'todo mundo sabe que...' nem sempre e verdade.",
        "A atitude filosofica comeca com a duvida: questionar o obvio, pedir razoes, examinar evidencias. Isso nao e 'ser do contra', e buscar fundamentos.",
        "Pensamento critico exige distinguir opiniao de argumento. Opiniao e 'eu acho'; argumento e 'eu acho porque X e Y'.",
        "Criterios do pensamento critico: coerencia (nao se contradizer), consistencia (baseado em evidencias), relevancia (as razoes tem a ver com a conclusao).",
      ],
      examples: [
        "'A Terra e plana porque eu vejo plana' — senso comum sem exame critico.",
        "Socrates interrogava os cidadaos de Atenas mostrando que eles nao sabiam justificar suas crencas — exemplo classico de pensamento critico.",
        "Verificar se uma noticia e confiavel antes de compartilhar e exercicio de pensamento critico.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre atitude filosofica (questionamento fundamentado) e mera negacao (rejeitar tudo sem argumento).",
        "Palavras como 'sempre', 'nunca', 'todo' em afirmacoes sobre pensamento critico devem acender o alerta de armadilha absoluta.",
      ],
    },
  },
  {
    id: "argumentacao", discipline: "filosofia", label: "Argumentacao",
    description: "Premissas, conclusao, validade x verdade e falacias.",
    content: {
      concepts: [
        "Argumento = premissas + conclusao. As premissas sao as razoes; a conclusao e o que se quer provar.",
        "Validade e diferente de verdade. Um argumento e valido quando a conclusao segue logicamente das premissas, mesmo que as premissas sejam falsas. Ex.: 'Todo gato voa. Rex e gato. Logo, Rex voa.' — valido, mas com premissa falsa.",
        "Argumento dedutivo: se as premissas sao verdadeiras, a conclusao necessariamente e verdadeira. Argumento indutivo: as premissas tornam a conclusao provavel, mas nao garantida.",
        "Falacias sao erros de raciocinio que parecem corretos. Exemplos: argumento de autoridade (apelar a fama em vez de evidencia), generalizacao apressada, falso dilema (apresentar so duas opcoes quando ha mais).",
      ],
      examples: [
        "Dedutivo: 'Todo ser humano e mortal. Socrates e ser humano. Logo, Socrates e mortal.'",
        "Indutivo: 'O sol nasceu ontem, anteontem e todos os dias que observei. Logo, nascera amanha.' — provavel, nao certo.",
        "Falacia ad hominem: em vez de responder ao argumento, atacar a pessoa. 'Voce nao pode falar de saude porque e gordo.'",
      ],
      pasTips: [
        "O Cebraspe adora cobrar a diferenca entre validade e verdade. Se o item disser que 'argumento valido e aquele com premissas verdadeiras', esta ERRADO.",
        "Questoes sobre falacias geralmente trazem o nome errado da falacia — leia com cuidado.",
      ],
    },
  },
  {
    id: "apologia", discipline: "filosofia", label: "Apologia de Socrates",
    description: "Platao narra a defesa de Socrates: oraculo, ignorancia sabia, vida examinada.",
    content: {
      concepts: [
        "A Apologia de Socrates e um texto de Platao que reconstroi a defesa de Socrates no tribunal de Atenas em 399 a.C. Socrates nao escreveu nada — tudo chega por seus discipulos.",
        "O oraculo de Delfos declarou Socrates o mais sabio. Intrigado, ele interroga politicos, poetas e artesaos e descobre que eles julgam saber o que nao sabem. Sua sabedoria e reconhecer a propria ignorancia.",
        "Socrates se compara a um moscardo (tavao): incomoda Atenas para que nao adormeca na complacencia. Sua missao e divina: filosofar e examinar a si e aos outros.",
        "Condenado a morte, recusa fugir. 'Uma vida sem exame nao vale a pena ser vivida' — preferiu morrer a abandonar a filosofia.",
      ],
      examples: [
        "Socrates interroga um politico que se acha sabio e mostra que ele nao consegue definir 'justica' — exemplo do metodo elentico (refutacao).",
        "Na vida real: quando alguem questiona 'por que voce acredita nisso?' esta fazendo o que Socrates fazia.",
      ],
      pasTips: [
        "ARMADILHA CLASSICA: dizer que Socrates escreveu a Apologia. O autor e Platao.",
        "Nao confundir 'sabedoria de Socrates' com 'saber tudo'. E o contrario: saber que nao sabe.",
        "O Cebraspe pode trocar o sujeito: atribuir a frase 'vida sem exame' a Platao em vez de Socrates.",
      ],
    },
  },
  {
    id: "reducionismo", discipline: "filosofia", label: "Critica ao reducionismo",
    description: "Por que explicar o humano por um unico fator e insuficiente.",
    content: {
      concepts: [
        "Reducionismo e explicar algo complexo por um unico fator. Ex.: 'o ser humano e apenas seus genes' (biologicismo) ou 'tudo e cultura' (culturalismo extremo).",
        "A filosofia critica o reducionismo porque o ser humano e multidimensional: biologico, psicologico, social, cultural, historico — nenhuma dimensao esgota a explicacao.",
        "Cientificismo e um tipo de reducionismo: acreditar que so a ciencia produz conhecimento valido, ignorando filosofia, arte, sabedoria tradicional.",
        "A abordagem nao reducionista reconhece a complexidade sem abandonar o rigor: pode-se analisar uma dimensao sem negar as outras.",
      ],
      examples: [
        "Dizer que 'pobreza e falta de esforco individual' e reducionismo — ignora fatores estruturais como desigualdade historica.",
        "Dizer que 'tudo e determinado pela sociedade' tambem e reducionismo — ignora a capacidade de escolha individual.",
      ],
      pasTips: [
        "O PAS cobra se o aluno reconhece explicacoes reducionistas. Se o item diz 'a natureza humana e explicada inteiramente por...', desconfie.",
        "Cuidado com a armadilha de conceito invertido: o item pode definir corretamente reducionismo e depois dizer que a filosofia o defende.",
      ],
    },
  },
  {
    id: "mito-e-razao", discipline: "filosofia", label: "Mito e razao",
    description: "Passagem do pensamento mitico ao racional; narrativa mitica vs. explicacao filosofica.",
    content: {
      concepts: [
        "O mito e uma narrativa sagrada que explica a origem do mundo, dos deuses e dos seres humanos. Nao e 'mentira': e um modo de dar sentido a realidade por meio de historias.",
        "A filosofia nasce na Grecia (sec. VI a.C.) quando pensadores como Tales de Mileto passam a buscar explicacoes racionais (logos) em vez de narrativas miticas (mythos).",
        "Mito usa linguagem simbolica, apela a autoridade divina e nao exige demonstracao. Filosofia usa argumentos, busca causas naturais e aceita questionamento.",
        "A passagem do mito ao logos nao foi ruptura total: mito e razao convivem. Platao, por exemplo, usa mitos dentro de dialogos filosoficos.",
      ],
      examples: [
        "Mito: 'O raio e Zeus castigando os humanos.' Logos: 'O raio e uma descarga eletrica entre nuvem e solo.'",
        "Tales de Mileto: a agua e o principio (arche) de todas as coisas — primeira explicacao racional da natureza.",
      ],
      pasTips: [
        "O Cebraspe pode dizer que 'a filosofia eliminou completamente o mito' — isso e ERRADO. A transicao foi gradual e os dois coexistem.",
        "Nao confundir mito com mentira. No PAS, mito e uma forma de conhecimento, nao um engano.",
      ],
    },
  },
  {
    id: "etica-filosofica", discipline: "filosofia", label: "Etica filosofica",
    description: "Conceitos de etica, moral, virtude e dever; Socrates, Aristoteles e dilemas eticos.",
    content: {
      concepts: [
        "Moral e o conjunto de regras e costumes de uma sociedade. Etica e a reflexao filosofica sobre a moral — perguntar 'por que devemos agir assim?'.",
        "Etica socrática: agir bem depende de saber o que e o bem. 'Ninguem erra voluntariamente' — quem faz o mal e por ignorancia.",
        "Etica aristotelica: a virtude e um meio-termo (mesotes) entre dois extremos. Coragem e o meio entre covardia e temeridade. O objetivo e a eudaimonia (felicidade/plenitude).",
        "Etica deontologica (Kant): agir por dever, nao por interesse. O imperativo categorico: 'aja de modo que sua acao possa se tornar lei universal'.",
      ],
      examples: [
        "Dilema: um estudante encontra uma carteira com dinheiro. Moral: 'devolver porque e certo.' Etica: 'por que e certo devolver?'",
        "Aristoteles: ser generoso e o meio-termo entre avareza e prodigalidade.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre etica e moral. Se o item tratar como sinonimos, esta simplificando.",
        "Cuidado com troca de sujeito: Aristoteles (virtude) vs. Kant (dever) vs. Socrates (saber = agir bem).",
      ],
    },
  },
  {
    id: "filosofia-politica", discipline: "filosofia", label: "Filosofia politica",
    description: "Estado, poder, justica; Platao, Maquiavel e contrato social.",
    content: {
      concepts: [
        "Filosofia politica pergunta: o que e um governo justo? Por que devemos obedecer ao Estado? Qual a melhor forma de organizar a sociedade?",
        "Platao (A Republica): a cidade ideal e governada por filosofos-reis, que conhecem o Bem. Justica e cada um fazer aquilo para o que e mais apto.",
        "Contratualismo: Hobbes (estado de natureza = guerra de todos; o soberano impoe a paz), Locke (direitos naturais a vida, liberdade e propriedade; governo por consentimento), Rousseau (vontade geral; a sociedade corrompe o 'bom selvagem').",
        "Maquiavel: politica e uma tecnica autonoma da moral. O principe deve saber ser bom ou mau conforme a necessidade (raison d'Etat).",
      ],
      examples: [
        "Hobbes: sem Estado, a vida seria 'solitaria, pobre, sordida, brutal e curta'.",
        "Rousseau: 'O homem nasce livre e por toda parte encontra-se a ferros.'",
      ],
      pasTips: [
        "O Cebraspe adora trocar os contratualistas. Nao confundir Hobbes (absolutismo) com Locke (liberalismo) com Rousseau (soberania popular).",
        "Maquiavel nao e 'mau' — ele separou politica de moral. Nao dizer que ele 'defende a tirania'.",
      ],
    },
  },

  // ======================== SOCIOLOGIA ========================
  {
    id: "cultura", discipline: "sociologia", label: "Cultura, etnocentrismo e relativismo",
    description: "Conceito antropologico de cultura e o olhar sobre o outro.",
    content: {
      concepts: [
        "Cultura (sentido antropologico): todo modo de vida de um grupo — linguagem, costumes, crencas, valores, tecnicas. Nao existe povo 'sem cultura'.",
        "Etnocentrismo: julgar outras culturas usando a sua propria como padrao superior. Ex.: considerar um povo 'atrasado' porque nao usa escrita.",
        "Relativismo cultural: compreender cada cultura a partir de seus proprios valores, sem julgar como superior ou inferior. Nao e 'vale tudo' — e uma postura metodologica.",
        "Diversidade cultural: a humanidade produz diferentes respostas para problemas semelhantes (alimentacao, moradia, religiao). Nenhuma resposta e 'a certa'.",
      ],
      examples: [
        "Etnocentrismo: europeus chamavam africanos de 'primitivos' por terem organizacao social diferente.",
        "Relativismo: entender que comer insetos e perfeitamente normal em varias culturas, sem nojo ou superioridade.",
      ],
      pasTips: [
        "Armadilha classica: o item troca etnocentrismo por relativismo ou vice-versa. Leia com cuidado quem julga e quem compreende.",
        "O PAS pode cobrar que relativismo cultural nao significa aceitar violacoes de direitos humanos — e uma postura de estudo, nao de aprovacao moral.",
      ],
    },
  },
  {
    id: "marcadores-sociais", discipline: "sociologia", label: "Marcadores sociais da diferenca",
    description: "Classe, raca, genero e religiao articulados na producao de desigualdades.",
    content: {
      concepts: [
        "Marcadores sociais da diferenca sao caracteristicas (raca, genero, classe, religiao, sexualidade, deficiencia) que a sociedade usa para classificar e hierarquizar pessoas.",
        "Interseccionalidade (Kimberle Crenshaw): as opressoes nao se somam, se cruzam. Uma mulher negra pobre enfrenta opressoes diferentes de uma mulher branca rica — nao e a 'soma' de racismo + machismo + pobreza.",
        "Desigualdade nao e natural: e produzida historicamente. Raca, por exemplo, nao e um dado biologico, e uma construcao social com consequencias reais.",
        "Classe social (Marx): posicao no sistema de producao (burguesia vs. proletariado). (Weber): alem da classe, status (prestigio) e partido (poder politico) tambem geram desigualdade.",
      ],
      examples: [
        "No Brasil, a taxa de feminicidio de mulheres negras e muito maior que de brancas — interseccionalidade em acao.",
        "Pessoas com mesmo diploma ganham salarios diferentes dependendo de raca e genero — marcadores sociais afetam oportunidades.",
      ],
      pasTips: [
        "O PAS pode cobrar se desigualdade e 'natural' ou 'construida'. A resposta sociologica e sempre: construida historicamente.",
        "Cuidado com a palavra 'apenas': 'desigualdade se explica apenas pela classe' e reducionismo — ha raca, genero etc.",
      ],
    },
  },
  {
    id: "decolonialidade", discipline: "sociologia", label: "Decolonialidade",
    description: "Colonialidade do poder e do saber; pluralidade epistemica.",
    content: {
      concepts: [
        "Colonialidade e diferente de colonialismo. Colonialismo acabou politicamente, mas a colonialidade persiste: padrao europeu como 'universal', subalternizacao de saberes nao ocidentais.",
        "Colonialidade do poder (Anibal Quijano): a ideia de raca foi inventada para justificar a dominacao colonial e permanece organizando hierarquias sociais.",
        "Colonialidade do saber: tratar o conhecimento europeu como unico valido e desqualificar saberes indigenas, africanos, populares.",
        "Pensamento decolonial propoe pluralidade epistemica: reconhecer que ha muitas formas validas de conhecer o mundo, nao apenas a ciencia ocidental.",
      ],
      examples: [
        "Na escola: estudar so filosofos europeus e ignorar o pensamento ubuntu (africano) ou o buen vivir (andino) e colonialidade do saber.",
        "Ailton Krenak critica a ideia de que todos devem viver no mesmo modelo de 'civilizacao' — isso e colonialidade.",
      ],
      pasTips: [
        "O Cebraspe pode trocar colonialismo (dominacao politica historica) por colonialidade (padrao de poder que persiste). Sao conceitos diferentes.",
        "Nao confundir decolonialidade com 'rejeitar a ciencia'. O pensamento decolonial nao nega a ciencia, mas diz que ela nao e a unica forma valida de conhecimento.",
      ],
    },
  },
  {
    id: "bauman", discipline: "sociologia", label: "Bauman — redes sociais",
    description: "As redes sociais sao uma armadilha: comunidade x rede, zona de conforto.",
    content: {
      concepts: [
        "Zygmunt Bauman cunhou o conceito de modernidade liquida: relacoes, identidades e instituicoes perderam solidez e se tornaram fluidas e descartaveis.",
        "Para Bauman, as redes sociais sao uteis e prazerosas, mas funcionam como armadilha: permitem adicionar e deletar contatos sem o desconforto do dialogo real.",
        "Distincao central: comunidade vs. rede. Voce pertence a uma comunidade (nao escolhe sair facilmente); a rede pertence a voce (voce controla quem entra e sai).",
        "Nas redes, criamos bolhas de conforto: so ouvimos quem concorda conosco. Isso enfraquece o debate e a tolerancia ao diferente.",
      ],
      examples: [
        "Deletar alguem que discorda de voce em vez de debater — exemplo da 'armadilha' de Bauman.",
        "Ter 2000 amigos no Instagram mas se sentir sozinho — relacoes liquidas sem profundidade.",
      ],
      pasTips: [
        "O PAS cobra que Bauman nao diz que redes sao so ruins — sao uteis E armadilha, ao mesmo tempo.",
        "Cuidado com conceito invertido: o item pode dizer que 'rede e comunidade sao a mesma coisa para Bauman'. Sao opostos.",
      ],
    },
  },
  {
    id: "krenak", discipline: "sociologia", label: "Krenak — adiar o fim do mundo",
    description: "Critica a humanidade separada da Terra e a homogeneizacao.",
    content: {
      concepts: [
        "Ailton Krenak e lider indigena e pensador brasileiro. Em 'Ideias para adiar o fim do mundo', critica a separacao entre humanidade e natureza.",
        "Para Krenak, o 'fim do mundo' ja aconteceu para muitos povos indigenas — com a colonizacao. Adiar o fim do mundo e resistir a homogeneizacao.",
        "Ele critica o conceito de 'humanidade' que exclui quem nao vive no padrao ocidental, urbano, capitalista. Chama de 'clube da humanidade'.",
        "Proposta: retomar a conexao com a Terra, valorizar diferentes modos de existir. 'Enquanto pudermos contar historias, o mundo nao acaba.'",
      ],
      examples: [
        "Para muitos povos indigenas, o rio nao e um 'recurso hidrico' — e um ser vivo, um parente. Essa visao desafia a logica ocidental de exploracao.",
        "O garimpo em terras Yanomami e um exemplo do 'fim do mundo' que Krenak denuncia.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre o pensamento de Krenak (relacao com a Terra) e a visao utilitarista (natureza como recurso). Nao confundir.",
        "Krenak nao e 'contra a tecnologia'. Sua critica e a um modelo unico de civilizacao que destroi outras formas de existir.",
      ],
    },
  },
  {
    id: "lelia-gonzalez", discipline: "sociologia", label: "Lelia Gonzalez — amefricanidade",
    description: "Amefrica Ladina, racismo por denegacao, pretugues.",
    content: {
      concepts: [
        "Lelia Gonzalez (1935-1994) foi intelectual negra brasileira que criou o conceito de Amefrica Ladina: a America formada pela experiencia africana e indigena, nao so pela europeia.",
        "Racismo por denegacao: o Brasil nega ser racista ('aqui nao tem racismo', 'somos uma democracia racial'), mas o racismo opera nas estruturas — e por isso mais dificil de combater.",
        "Pretugues: a lingua portuguesa falada no Brasil carrega marcas das linguas africanas (axe, samba, batuque). Isso mostra que a cultura negra e constitutiva do Brasil, nao 'marginal'.",
        "Lelia articula raca, genero e classe antes do conceito de interseccionalidade se popularizar. A mulher negra esta na base da piramide social.",
      ],
      examples: [
        "'A empregada domestica nada mais e do que a mucama permitida' (Lelia) — a heranca escravista define papeis sociais ate hoje.",
        "Pretugues: 'Framengo' (Flamengo), 'Fuluminense' (Fluminense) — a fala popular mostra a contribuicao linguistica africana.",
      ],
      pasTips: [
        "O PAS cobra que amefricanidade nao e so identidade negra — inclui a experiencia indigena. E um conceito latino-americano amplo.",
        "Cuidado: racismo por denegacao nao e 'racismo sem querer'. E a negacao estrutural da existencia do racismo.",
      ],
    },
  },
  {
    id: "urbano-ii", discipline: "sociologia", label: "Urbano II — Discurso de Clermont",
    description: "Convocacao da Primeira Cruzada e a construcao do outro inimigo.",
    content: {
      concepts: [
        "Em 1095, o papa Urbano II discursou no Concilio de Clermont convocando os cristaos a recuperar a Terra Santa, dando inicio a Primeira Cruzada.",
        "O discurso constroi o 'outro' como inimigo: os muculmanos sao apresentados como barbaros que profanam os lugares sagrados. Essa construcao justifica a violencia.",
        "O conceito sociologico aqui e a construcao social do inimigo: transformar diferenca em ameaca para mobilizar um grupo.",
        "Urbano II promete remissao dos pecados aos que forem combater — a religiao e usada como instrumento de poder politico.",
      ],
      examples: [
        "Na atualidade: discursos politicos que constroem imigrantes como 'ameaca' seguem a mesma logica de Clermont.",
        "Propaganda de guerra sempre desumaniza o inimigo para tornar a violencia aceitavel.",
      ],
      pasTips: [
        "O PAS usa esse texto para cobrar etnocentrismo (julgar o muculmano pelo padrao cristao) e construcao do outro.",
        "Nao confundir: Urbano II nao era um rei, era o papa. A convocacao e religiosa com consequencias politicas.",
      ],
    },
  },
  {
    id: "trabalho-sociedade", discipline: "sociologia", label: "Trabalho e sociedade",
    description: "Divisao social do trabalho, alienacao, precarizacao e mundo do trabalho contemporaneo.",
    content: {
      concepts: [
        "Divisao social do trabalho (Durkheim): nas sociedades modernas, cada pessoa se especializa numa funcao. Isso gera solidariedade organica (interdependencia).",
        "Alienacao (Marx): no capitalismo, o trabalhador nao controla o que produz, como produz, nem o produto final. Ele se torna 'estranho' ao proprio trabalho.",
        "Precarizacao: trabalho sem carteira assinada, sem direitos, sem estabilidade. No Brasil, afeta especialmente jovens, negros e mulheres.",
        "Uberizacao: plataformas digitais (Uber, iFood) criam trabalhadores 'autonomos' que na pratica dependem da plataforma e nao tem protecao trabalhista.",
      ],
      examples: [
        "Um operario que aperta parafusos o dia inteiro sem saber para que serve a peca — alienacao marxista.",
        "Entregador de app que trabalha 12 horas por dia sem ferias, FGTS ou seguro — precarizacao contemporanea.",
      ],
      pasTips: [
        "Nao confundir Durkheim (divisao do trabalho gera coesao social) com Marx (divisao do trabalho gera alienacao e exploracao). O PAS cobra essa diferenca.",
        "Cuidado: 'alienacao' em Marx nao e sinonimo de 'distracaoo'. E um conceito tecnico sobre a relacao do trabalhador com o produto.",
      ],
    },
  },
  {
    id: "instituicoes-sociais", discipline: "sociologia", label: "Instituicoes sociais",
    description: "Familia, escola, Estado, religiao; socializacao e controle social.",
    content: {
      concepts: [
        "Instituicoes sociais sao padroes organizados de comportamento que atendem a necessidades coletivas: familia, escola, Estado, religiao, economia.",
        "Socializacao e o processo pelo qual aprendemos as normas e valores da sociedade. Primaria (familia) e secundaria (escola, trabalho, midia).",
        "Controle social: mecanismos que a sociedade usa para manter a ordem. Formal (leis, policia) e informal (moral, costumes, pressao do grupo).",
        "As instituicoes nao sao naturais — sao construcoes historicas. A familia, por exemplo, tem formatos muito diferentes em epocas e culturas distintas.",
      ],
      examples: [
        "A escola ensina conteudo, mas tambem disciplina, pontualidade e obediencia — funcao de socializacao e controle.",
        "O casamento homoafetivo mostra que a instituicao 'familia' se transforma com o tempo.",
      ],
      pasTips: [
        "O PAS pode dizer que instituicoes sao 'naturais e imutaveis' — isso e ERRADO. Sao historicas e mudam.",
        "Nao confundir socializacao (aprender normas) com sociabilidade (capacidade de conviver).",
      ],
    },
  },

  // ======================== LITERATURA ========================
  {
    id: "generos-literarios", discipline: "literatura", label: "Generos literarios",
    description: "Epico/narrativo, lirico e dramatico: caracteristicas e exemplos.",
    content: {
      concepts: [
        "Genero epico/narrativo: conta uma historia com narrador, personagens, tempo e espaco. Inclui romance, conto, cronica, novela, epopeia.",
        "Genero lirico: expressa emocoes e sentimentos de um eu lirico (nao confundir com o autor). Inclui poema, soneto, ode, elegia.",
        "Genero dramatico: escrito para ser encenado (teatro). Inclui tragedia, comedia, farsa, auto. Nao tem narrador — a historia acontece por dialogos e acoes.",
        "Os generos podem se misturar: um poema narrativo (epopeia) tem elementos epicos e liricos. Uma cronica pode ter tom lirico.",
      ],
      examples: [
        "Epico: Epopeia de Gilgamesh, Os Lusiadas. Lirico: sonetos de Camoes. Dramatico: Medeia (Euripides), A Pena e a Lei (Suassuna).",
        "Eu lirico ≠ autor: o 'eu' que fala no poema pode ser uma mulher mesmo que o poeta seja homem (cantigas de amigo).",
      ],
      pasTips: [
        "Armadilha classica: confundir eu lirico com autor. 'O poeta expressa sua dor' — errado, quem expressa e o eu lirico.",
        "O PAS pode perguntar o genero de obras do programa. Saiba classificar cada uma.",
      ],
    },
  },
  {
    id: "figuras-linguagem", discipline: "literatura", label: "Figuras de linguagem",
    description: "Metafora, metonimia, antitese, ironia, hiperbole e outras.",
    content: {
      concepts: [
        "Metafora: comparacao implicita (sem 'como'). 'A vida e um palco.' Metonimia: troca de um termo por outro relacionado. 'Li Machado' (= li a obra de Machado).",
        "Antitese: oposicao de ideias. 'Amor e odio.' Paradoxo: contradicao aparente. 'Estou cheio de me sentir vazio.'",
        "Ironia: dizer o contrario do que se quer comunicar. 'Que bonito, chegar atrasado de novo!' Hiperbole: exagero. 'Chorei rios de lagrimas.'",
        "Personificacao (prosopopeia): atribuir caracteristicas humanas a seres nao humanos. 'O vento sussurrava.' Eufemismo: suavizar. 'Ele partiu' (= morreu).",
      ],
      examples: [
        "Gregorio de Matos usa antitese o tempo todo (barroco): 'Nasce o Sol, e nao dura mais que um dia / Depois da Luz se segue a noite escura.'",
        "Metonimia no cotidiano: 'Vou tomar uma Brahma' (a marca pelo produto).",
      ],
      pasTips: [
        "O PAS cobra identificacao E nomeacao de figuras. Treine distinguir metafora de comparacao (comparacao usa 'como', 'tal qual').",
        "Antitese (oposicao real) vs. paradoxo (contradicao aparente) — o Cebraspe troca esses nomes.",
      ],
    },
  },
  {
    id: "poesia-pas", discipline: "literatura", label: "Poesia no PAS",
    description: "Verso, estrofe, rima, ritmo, eu lirico e obras poeticas do programa.",
    content: {
      concepts: [
        "Verso: cada linha do poema. Estrofe: agrupamento de versos. Rima: semelhanca sonora no final (ou no meio) dos versos.",
        "Ritmo: a musicalidade do poema, criada pela alternancia de silabas tonicas e atonas. Metrica: contagem de silabas poeticas (ex.: decassilabo = 10 silabas).",
        "Eu lirico: a voz que fala no poema. Nao e o autor — e uma persona criada para aquele texto.",
        "Soneto: 2 quartetos + 2 tercetos = 14 versos. Forma classica usada por Camoes e Gregorio de Matos.",
      ],
      examples: [
        "Camoes ('Mudam-se os tempos, mudam-se as vontades'): soneto com rimas ABBA ABBA CDC DCD, decassilabos.",
        "Cantigas de amigo: a voz e feminina (eu lirico mulher), mas o autor e homem (trovador).",
      ],
      pasTips: [
        "O PAS pode pedir para identificar o esquema de rimas ou contar silabas poeticas. Lembre: a contagem vai ate a ultima silaba tonica.",
        "Cuidado: eu lirico nao e 'o sentimento do autor'. E a voz construida no texto.",
      ],
    },
  },
  {
    id: "narrativa-pas", discipline: "literatura", label: "Narrativa no PAS",
    description: "Narrador, personagem, tempo, espaco e obras narrativas do programa.",
    content: {
      concepts: [
        "Narrador em 1a pessoa (narrador-personagem): participa da historia. Narrador em 3a pessoa: pode ser onisciente (sabe tudo) ou observador (so descreve o que ve).",
        "Personagem plana: tem caracteristicas fixas, previsivel. Personagem redonda: complexa, evolui ao longo da narrativa.",
        "Tempo cronologico: linear, segue o relogio. Tempo psicologico: subjetivo, flashbacks, fluxo de consciencia.",
        "Foco narrativo: de quem e o ponto de vista? Quem conta a historia e como isso influencia o que sabemos?",
      ],
      examples: [
        "Carta de Caminha: narrador em 1a pessoa (Pero Vaz), relato de viagem — o ponto de vista e portugues, nao indigena.",
        "Epopeia de Gilgamesh: narrador em 3a pessoa, narrativa epica com heroi que busca a imortalidade.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre narrador e autor. Pero Vaz e narrador E autor; Platao e autor, Socrates e personagem.",
        "Cuidado ao identificar o tipo de narrador. Se ele diz 'eu fiz', e 1a pessoa. Se diz 'ele fez', e 3a pessoa.",
      ],
    },
  },
  {
    id: "trovadorismo", discipline: "literatura", label: "Trovadorismo",
    description: "Cantigas de amigo, amor e escarnio; caracteristicas do periodo medieval portugues.",
    content: {
      concepts: [
        "Trovadorismo (sec. XII-XIV): primeira escola literaria em lingua portuguesa. Poesia oral acompanhada de musica.",
        "Cantiga de amor: eu lirico masculino sofre por uma dama inacessivel (coita de amor). Influencia provencal, amor cortes.",
        "Cantiga de amigo: eu lirico feminino lamenta a ausencia do amado. Ambientacao rural, popular, repetitiva (paralelismo).",
        "Cantiga de escarnio: critica indireta, com ironia e ambiguidade. Cantiga de maldizer: critica direta e explicita, nomeia o alvo.",
      ],
      examples: [
        "Cantiga de amigo: 'Ondas do mar de Vigo / se vistes meu amigo?' (Martin Codax) — eu lirico feminino.",
        "Cantiga de amor: o trovador sofre porque a 'senhor' (dama) nao o corresponde — amor impossivel.",
      ],
      pasTips: [
        "Armadilha classica: dizer que cantiga de amigo foi escrita por mulher. O autor e homem (trovador), mas o eu lirico e feminino.",
        "Nao confundir cantiga de escarnio (indireta) com maldizer (direta). O PAS cobra essa diferenca.",
      ],
    },
  },
  {
    id: "barroco-arcadismo", discipline: "literatura", label: "Barroco e Arcadismo",
    description: "Gregorio de Matos, Pe. Vieira, Claudio Manuel da Costa; antitese barroca vs. simplicidade arcade.",
    content: {
      concepts: [
        "Barroco (sec. XVII): conflito entre fe e razao, carne e espirito. Linguagem rebuscada, antiteses, paradoxos. No Brasil: Gregorio de Matos e Pe. Antonio Vieira.",
        "Gregorio de Matos: poesia sacra (conflito com Deus), satirica (critica a Bahia corrupta) e lirica (amor e erotismo). 'Boca do Inferno'.",
        "Pe. Vieira: Sermao do Bom Ladrao — denuncia que os grandes ladroes sao os poderosos, nao os pequenos.",
        "Arcadismo (sec. XVIII): reacao ao barroco. Volta a simplicidade, a natureza (locus amoenus), pseudonimos pastorais. Claudio Manuel da Costa, Tomas Antonio Gonzaga.",
      ],
      examples: [
        "Barroco: 'Nasce o Sol, e nao dura mais que um dia / Depois da Luz se segue a noite escura' — antitese sol/noite.",
        "Arcadismo: poetas usam pseudonimos de pastores (Dirceu, Marilia) e descrevem paisagens bucolicas idealizadas.",
      ],
      pasTips: [
        "O PAS cobra a oposicao barroco (conflito, excesso) vs. arcadismo (equilibrio, simplicidade). Nao confundir.",
        "Cuidado: Vieira e orador/prosador, nao poeta. Gregorio e poeta. O Cebraspe pode trocar.",
      ],
    },
  },

  // ======================== CONCEITOS DE TEXTO ========================
  {
    id: "interpretacao", discipline: "conceitos-de-texto", label: "Interpretacao textual",
    description: "Compreensao, inferencia, ideia principal e informacoes explicitas/implicitas.",
    content: {
      concepts: [
        "Compreensao: entender o que o texto diz explicitamente (esta escrito). Interpretacao: ir alem, fazer inferencias (o que o texto sugere).",
        "Ideia principal (tese): a afirmacao central do texto. Os argumentos sustentam essa ideia. Os exemplos ilustram os argumentos.",
        "Informacao explicita: esta escrita no texto. Implicita: precisa ser deduzida. Pressupostos: informacoes que o texto da como certas.",
        "Inferencia: conclusao logica a partir de pistas do texto. Nao e 'achismo' — tem base textual.",
      ],
      examples: [
        "'Pedro parou de fumar.' Explicito: Pedro nao fuma mais. Implicito (pressuposto): Pedro fumava antes.",
        "Se um texto diz 'o desmatamento aumentou 20%', podemos inferir que a situacao ambiental piorou.",
      ],
      pasTips: [
        "O Cebraspe adora distinguir 'o texto afirma' (explicito) de 'infere-se do texto' (implicito). Leia o comando da questao com atencao.",
        "Cuidado com extrapolacao: ir alem do que o texto permite inferir. Se nao esta no texto nem pode ser deduzido dele, e extrapolacao.",
      ],
    },
  },
  {
    id: "coesao-coerencia", discipline: "conceitos-de-texto", label: "Coesao e coerencia",
    description: "Conectivos, referenciacao, progressao tematica e sentido global.",
    content: {
      concepts: [
        "Coesao: ligacao entre as partes do texto por mecanismos linguisticos. Coerencia: sentido global do texto — as ideias fazem sentido juntas.",
        "Coesao referencial: usar pronomes, sinonimos ou expressoes para retomar algo ja dito. 'Maria chegou. Ela trouxe flores.' ('Ela' retoma 'Maria'.)",
        "Coesao sequencial: conectivos que ligam ideias. Adicao (e, alem disso), oposicao (mas, porem), causa (porque, pois), conclusao (portanto, logo).",
        "Progressao tematica: o texto deve avancar, nao ficar repetindo. Cada paragrafo acrescenta informacao nova.",
      ],
      examples: [
        "Texto coeso mas incoerente: 'O gato e um mamifero. Portanto, a chuva caiu.' — conectivos corretos, mas sem sentido.",
        "Trocar 'mas' por 'portanto' muda o sentido: 'Estudou, mas nao passou' vs. 'Estudou, portanto nao passou.'",
      ],
      pasTips: [
        "O PAS adora pedir para trocar conectivos e perguntar se o sentido se mantém. Treine substituicao de conjuncoes.",
        "Cuidado: coesao e coerencia sao coisas diferentes. Um texto pode ter coesao sem coerencia (e vice-versa).",
      ],
    },
  },
  {
    id: "tipologia-textual", discipline: "conceitos-de-texto", label: "Tipologia textual",
    description: "Narracao, descricao, dissertacao, injuncao e exposicao.",
    content: {
      concepts: [
        "Narracao: conta uma historia (fatos em sequencia temporal). Descricao: caracteriza seres, objetos ou ambientes (atemporal).",
        "Dissertacao-argumentativa: defende uma tese com argumentos. Dissertacao-expositiva: apresenta informacoes sem tomar posicao.",
        "Injuncao: instrui, orienta uma acao. Receitas, manuais, leis. Usa verbos no imperativo ou infinitivo.",
        "Um texto pode misturar tipos: uma cronica pode narrar, descrever e argumentar no mesmo texto.",
      ],
      examples: [
        "Injuncao: 'Bata as claras em neve. Acrescente o acucar.' Narracao: 'Ontem fui ao mercado.' Argumentacao: 'O desmatamento deve ser combatido porque...'",
        "Editorial de jornal: dissertacao-argumentativa. Verbete de enciclopedia: dissertacao-expositiva.",
      ],
      pasTips: [
        "O PAS pode pedir para identificar o tipo textual predominante. 'Predominante' e a palavra-chave — o texto pode ter mais de um tipo.",
        "Nao confundir tipo textual (narracao, descricao...) com genero textual (cronica, reportagem, receita...). Genero e a 'forma social' do texto.",
      ],
    },
  },
  {
    id: "intertextualidade", discipline: "conceitos-de-texto", label: "Intertextualidade",
    description: "Parodia, parafrase, citacao, alusao e dialogo entre textos.",
    content: {
      concepts: [
        "Intertextualidade: relacao entre textos. Todo texto dialoga com outros — nenhum texto nasce do nada.",
        "Citacao: transcricao literal de trecho de outro texto, com aspas e referencia. Alusao: referencia indireta, sem transcrever.",
        "Parafrase: reescrita que mantem o sentido original com outras palavras. Parodia: reescrita que subverte o sentido original, geralmente com humor ou critica.",
        "Pastiche: imitacao do estilo de outro autor sem intencao critica. Epígrafe: citacao no inicio de um texto que antecipa o tema.",
      ],
      examples: [
        "Parodia: 'Minha terra tem palmeiras onde canta o sabia / Os passaros daqui nao cantam como os de la' vs. versao parodica: 'Minha terra tem palmares / onde gorjeia o mar'.",
        "Alusao: dizer 'foi um presente de grego' (alude ao cavalo de Troia sem contar a historia).",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre parodia (muda o sentido) e parafrase (mantem o sentido). Nao confundir.",
        "Cuidado: intertextualidade nao e plagio. Plagio e copia sem credito; intertextualidade e dialogo declarado ou reconhecivel.",
      ],
    },
  },
  {
    id: "generos-textuais", discipline: "conceitos-de-texto", label: "Generos textuais",
    description: "Artigo, reportagem, entrevista, editorial, HQ, infografico; suporte e finalidade.",
    content: {
      concepts: [
        "Genero textual e a forma concreta que um texto assume na sociedade, definida por funcao, estrutura e estilo. Ex.: carta, e-mail, tweet, reportagem, receita.",
        "Suporte e onde o texto circula: jornal, revista, site, outdoor, livro. O mesmo genero pode aparecer em suportes diferentes.",
        "Funcao comunicativa: informar (noticia), persuadir (editorial, propaganda), instruir (manual), entreter (piada, HQ).",
        "Generos se transformam com a tecnologia: carta → e-mail → mensagem de WhatsApp. Memes sao generos textuais contemporaneos.",
      ],
      examples: [
        "Reportagem: texto jornalistico aprofundado, com entrevistas e dados. Editorial: opiniao do jornal (nao assinado).",
        "HQ: linguagem verbal + visual; baloes, onomatopeias, quadros. Infografico: informacao visual + texto resumido.",
      ],
      pasTips: [
        "Nao confundir genero textual (cronica, editorial) com tipo textual (narracao, argumentacao). O PAS cobra essa distincao.",
        "O Cebraspe pode pedir a finalidade do genero. Leia: 'o texto tem como objetivo...' e identifique se e informar, persuadir, instruir etc.",
      ],
    },
  },

  // ======================== ARTES ========================
  {
    id: "arte-brasileira", discipline: "artes", label: "Arte brasileira",
    description: "Do rupestre ao contemporaneo: arte indigena, barroco, modernismo.",
    content: {
      concepts: [
        "Arte rupestre: pinturas e gravuras em rocha feitas por povos pre-historicos. No Brasil, destaque para Serra da Capivara (Piaui).",
        "Arte colonial/barroca: igrejas decoradas com ouro, talha e pintura. Aleijadinho (esculturas em Congonhas) e Mestre Ataide (pintura de teto).",
        "Modernismo (1922): Semana de Arte Moderna em Sao Paulo. Anita Malfatti, Tarsila do Amaral, Di Cavalcanti. Rompimento com a arte academica europeia.",
        "Arte contemporanea brasileira: Lygia Clark (arte participativa), Helio Oiticica (Parangoles), Adriana Varejao, Vik Muniz.",
      ],
      examples: [
        "Tarsila do Amaral — Abaporu: figura com pes e maos enormes, valorizando o trabalhador brasileiro. Icone do movimento antropofagico.",
        "Aleijadinho — Os Profetas de Congonhas: esculturas em pedra-sabao que expressam o barroco mineiro.",
      ],
      pasTips: [
        "O PAS cobra contexto historico das obras. Saiba situar: arte rupestre (pre-historia), barroco (sec. XVII-XVIII), modernismo (sec. XX).",
        "Nao confundir arte indigena (producao viva, contemporanea) com arte rupestre (registro pre-historico). Sao coisas diferentes.",
      ],
    },
  },
  {
    id: "musica-pas", discipline: "artes", label: "Musica no PAS",
    description: "Villa-Lobos, MPB, tropicalia e diversidade musical brasileira.",
    content: {
      concepts: [
        "Villa-Lobos: maior compositor erudito brasileiro. Bachianas Brasileiras fundem Bach com musica popular. O Canto dos Escravos usa melodias de origem africana.",
        "MPB: Movimento que mesclou bossa nova, samba, folk e poesia. Chico Buarque, Caetano Veloso, Gilberto Gil, Milton Nascimento.",
        "Tropicalia (1967-68): mistura de MPB com rock, pop e vanguarda. Alegoria, ironia, guitarra eletrica. Os Mutantes, Tom Ze.",
        "Musica de protesto: durante a ditadura militar, musicas com duplo sentido para burlar a censura.",
      ],
      examples: [
        "Saga da Amazonia (Vital Farias): musica de protesto sobre a destruicao da floresta. Obra do PAS.",
        "Tropicalia: 'Alegria, Alegria' (Caetano) mistura rock com critica social — 'sem lenco, sem documento'.",
      ],
      pasTips: [
        "O PAS cobra as obras musicais do programa. Ouca as musicas e leia as letras — nao basta saber o nome.",
        "Cuidado: Tropicalia nao e MPB tradicional. A Tropicalia incorpora elementos internacionais, o que gerou polemica.",
      ],
    },
  },
  {
    id: "artes-cenicas", discipline: "artes", label: "Artes cenicas",
    description: "Teatro brasileiro, Auto da Compadecida, dramatizacao e performance.",
    content: {
      concepts: [
        "Teatro e arte performatica: texto dramatico (escrito) + encenacao (ao vivo). Tragedia (conflito e desfecho fatal) vs. comedia (humor e desfecho feliz).",
        "Auto: genero teatral medieval/popular com tematica religiosa ou moralizante. No Brasil, Ariano Suassuna renova o auto com elementos nordestinos.",
        "A Pena e a Lei (Suassuna): auto em 3 atos inspirado no teatro popular do Nordeste. Mistura sagrado e profano, comedia e critica social.",
        "Teatro de Arena e Teatro Oficina: renovaram o teatro brasileiro nos anos 1960, com Boal (Teatro do Oprimido) e Ze Celso.",
      ],
      examples: [
        "Na Pena e a Lei, personagens como Chico e Cabo Rosinha encarnam tipos populares nordestinos — heroi esperto vs. autoridade corrupta.",
        "Teatro do Oprimido (Boal): o publico participa da peca e pode mudar o rumo da historia — teatro como instrumento de transformacao social.",
      ],
      pasTips: [
        "O PAS cobra A Pena e a Lei. Saiba que e um auto (genero) e identifique seus elementos: humor, religiosidade, critica social.",
        "Nao confundir tragedia grega (destino, hybris) com drama moderno (conflito psicologico).",
      ],
    },
  },
  {
    id: "patrimonio-cultural", discipline: "artes", label: "Patrimonio cultural",
    description: "Patrimonio material e imaterial, IPHAN, tombamento e preservacao.",
    content: {
      concepts: [
        "Patrimonio cultural material: bens fisicos — edificios, monumentos, sitios arqueologicos, obras de arte. Protegidos por tombamento.",
        "Patrimonio cultural imaterial: praticas, saberes, celebracoes, formas de expressao. Ex.: samba de roda, capoeira, modo de fazer queijo artesanal.",
        "IPHAN (Instituto do Patrimonio Historico e Artistico Nacional): orgao federal responsavel por identificar, documentar e proteger o patrimonio brasileiro.",
        "Tombamento nao congela o bem — permite uso, mas proibe descaracterizacao. O proprietario mantem a posse.",
      ],
      examples: [
        "Patrimonio material: Ouro Preto (MG), Serra da Capivara (PI), Coliseu (Roma). Patrimonio imaterial: frevo, roda de capoeira, arte Kusiwa dos Wajapi.",
        "O Manto Tupinamba e um objeto de patrimonio indigena em disputa — questoes de restituicao cultural.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre material (tangivel) e imaterial (intangivel). Nao confundir.",
        "Tombamento nao e 'tomar posse do governo'. O bem continua do proprietario — ele so nao pode demolir ou descaracterizar.",
      ],
    },
  },
  {
    id: "arte-antiga", discipline: "artes", label: "Arte antiga e medieval",
    description: "Arte rupestre, arte egipcia, arte greco-romana, arte bizantina e romanica.",
    content: {
      concepts: [
        "Arte rupestre: expressao artistica mais antiga da humanidade. Pinturas em cavernas com cenas de caca, rituais e animais.",
        "Arte egipcia: hieratismo (figuras rigidas), lei da frontalidade (rosto de perfil, corpo de frente). Arte a servico da religiao e da eternidade.",
        "Arte grega: busca da beleza ideal, proporcao e harmonia. Escultura naturalista (corpo humano idealizado). Teatro: tragedia e comedia.",
        "Arte medieval: romanico (igrejas com arcos robustos e pouca luz) e gotico (catedrais altas, vitrais coloridos, arcos ogivais). Arte a servico da fe crista.",
      ],
      examples: [
        "Partenon (Atenas): templo grego com proporcoes matematicas perfeitas. Catedral de Notre-Dame: gotico, vitrais que 'ensinam' a Biblia aos analfabetos.",
        "Serra da Capivara (Brasil): mais de 30.000 pinturas rupestres com ate 25.000 anos.",
      ],
      pasTips: [
        "O PAS pode cobrar a funcao social da arte em cada periodo. Arte egipcia = eternidade/religiao; grega = beleza/razao; medieval = fe/educacao.",
        "Nao confundir romanico (robusto, escuro, sec. XI-XII) com gotico (alto, luminoso, sec. XII-XV).",
      ],
    },
  },
  {
    id: "arte-africana-indigena", discipline: "artes", label: "Arte africana e indigena",
    description: "Manto tupinamba, arte plumaria, mascaras africanas, grafismo indigena.",
    content: {
      concepts: [
        "Arte africana: mascaras rituais, esculturas em madeira, arte textil (kente), arte em bronze (Benin). Funcao ritual, religiosa e social — nao apenas 'decorativa'.",
        "Arte indigena brasileira: arte plumaria (cocares, mantos), pintura corporal (grafismos com significado social), ceramica marajoara, cestaria.",
        "Manto Tupinamba: capa cerimonial feita de penas de ibis vermelha. Simbolo de poder. Poucos exemplares sobreviveram em museus europeus.",
        "Arte Kusiwa dos Wajapi: padroes geometricos pintados no corpo que representam relacoes com a natureza e o cosmos. Patrimonio imaterial da humanidade (UNESCO).",
      ],
      examples: [
        "Mascaras africanas inspiraram Picasso e o cubismo — dialogo intercultural, nao copia.",
        "Grafismo indigena nao e 'enfeite': cada padrao tem significado (guerra, luto, festa, posicao social).",
      ],
      pasTips: [
        "O PAS cobra que arte africana e indigena nao sao 'artesanato primitivo'. Sao sistemas esteticos complexos com funcoes sociais.",
        "Cuidado com etnocentrismo nas questoes: tratar arte nao ocidental como inferior e uma armadilha que a banca explora.",
      ],
    },
  },

  // ======================== GEOGRAFIA ========================
  {
    id: "cartografia", discipline: "geografia", label: "Cartografia",
    description: "Escalas, projecoes, coordenadas e representacao espacial.",
    content: {
      concepts: [
        "Escala: relacao entre a distancia no mapa e a distancia real. Escala grande (1:10.000) = mais detalhes, area menor. Escala pequena (1:1.000.000) = menos detalhes, area maior.",
        "Projecao cartografica: forma de representar a Terra (esferica) numa superficie plana. Toda projecao gera distorcoes. Mercator (preserva formas, distorce areas), Peters (preserva areas, distorce formas).",
        "Coordenadas geograficas: latitude (norte/sul, 0° a 90°) e longitude (leste/oeste, 0° a 180°). O cruzamento localiza qualquer ponto na Terra.",
        "Curvas de nivel: linhas que conectam pontos de mesma altitude. Quanto mais juntas, mais ingreme o terreno.",
      ],
      examples: [
        "Na projecao de Mercator, a Groelandia parece do tamanho da Africa, mas a Africa e 14 vezes maior — distorcao de area.",
        "GPS usa coordenadas geograficas para localizar sua posicao exata no planeta.",
      ],
      pasTips: [
        "O PAS cobra a diferenca entre escala grande e pequena. MACETE: numero grande no denominador = escala pequena. Parece ao contrario, mas e assim.",
        "Cuidado com a armadilha: 'projecao de Mercator e neutra'. Nenhuma projecao e neutra — toda representacao envolve escolhas e distorcoes.",
      ],
    },
  },
  {
    id: "biomas-cerrado", discipline: "geografia", label: "Biomas e Cerrado",
    description: "Biomas brasileiros com enfase no Cerrado: vegetacao, clima, ameacas.",
    content: {
      concepts: [
        "Bioma: conjunto de ecossistemas com vegetacao, clima e fauna semelhantes. Brasil tem 6 biomas: Amazonia, Cerrado, Mata Atlantica, Caatinga, Pampa, Pantanal.",
        "Cerrado: segundo maior bioma brasileiro. Vegetacao de arvores tortuosas com cascas grossas, raizes profundas (adaptacao ao fogo e a seca). Solo acido.",
        "Berco das aguas: o Cerrado abriga nascentes de grandes bacias (Amazonas, Tocantins, Sao Francisco, Parana). Desmata-lo afeta o abastecimento de agua do pais.",
        "Ameacas: o Cerrado e o bioma mais desmatado para agropecuaria (soja e gado). Ja perdeu mais de 50% da cobertura original. E o 'patinho feio' da conservacao — menos protegido que a Amazonia.",
      ],
      examples: [
        "O Cerrado tem mais de 12.000 especies de plantas, muitas encontradas so nele (endemicas). Pequi, buriti e baru sao frutos tipicos.",
        "Brasilia esta no Cerrado. A expansao urbana e a capital federal impactam o bioma diretamente.",
      ],
      pasTips: [
        "O PAS cobra a importancia hidrica do Cerrado. Se o item diz 'o Cerrado nao tem importancia para os recursos hidricos do Brasil', esta ERRADO.",
        "Cuidado: Cerrado nao e 'mato ralo sem importancia'. E hotspot de biodiversidade — um dos biomas mais ricos e ameacados do planeta.",
      ],
    },
  },
  {
    id: "urbanizacao", discipline: "geografia", label: "Urbanizacao",
    description: "Processo de urbanizacao brasileira, metropoles e problemas urbanos.",
    content: {
      concepts: [
        "Urbanizacao brasileira: rapida e desigual. Entre 1950 e 2000, o Brasil passou de majoritariamente rural para 80%+ urbano. Resultado: exodo rural, crescimento desordenado.",
        "Metropolizacao: formacao de grandes aglomeracoes urbanas (regioes metropolitanas). Sao Paulo, Rio de Janeiro, Brasilia.",
        "Problemas urbanos: favelizacao, falta de saneamento, mobilidade precaria, violencia, desigualdade espacial (centro rico vs. periferia pobre).",
        "Segregacao socioespacial: a divisao da cidade reflete as desigualdades sociais. Quem pode pagar mora em areas com infraestrutura; quem nao pode, na periferia.",
      ],
      examples: [
        "O exodo rural brasileiro foi impulsionado pela mecanizacao do campo (menos empregos rurais) e pela industrializacao das cidades.",
        "Favelas nas encostas do Rio de Janeiro: ocupacao em areas de risco por falta de moradia acessivel.",
      ],
      pasTips: [
        "O PAS pode cobrar que urbanizacao brasileira nao foi planejada como a europeia. Foi rapida, desigual e gerou problemas especificos.",
        "Cuidado: 'urbanizacao e sinonimo de progresso' e uma visao simplificada. Urbanizacao desordenada gera mais problemas do que resolve.",
      ],
    },
  },
  {
    id: "questao-ambiental", discipline: "geografia", label: "Questao ambiental",
    description: "Desmatamento, recursos hidricos, mudancas climaticas e sustentabilidade.",
    content: {
      concepts: [
        "Desmatamento: retirada da cobertura vegetal para agropecuaria, mineracao, urbanizacao. No Brasil, afeta Amazonia e Cerrado principalmente.",
        "Mudancas climaticas: aquecimento global causado por emissoes de gases de efeito estufa (CO2, metano). Consequencias: secas, enchentes, perda de biodiversidade.",
        "Desenvolvimento sustentavel: atender as necessidades do presente sem comprometer as geracoes futuras. Concilia economia, sociedade e meio ambiente.",
        "Conflitos ambientais: povos tradicionais (indigenas, quilombolas, ribeirinhos) vs. grandes projetos (barragens, mineradoras, agronegocio).",
      ],
      examples: [
        "Garimpo em terras Yanomami: contaminacao por mercurio, destruicao da floresta, violencia contra indigenas.",
        "Transposicao do Rio Sao Francisco: projeto para levar agua ao Nordeste semiarido — gera debate entre necessidade social e impacto ambiental.",
      ],
      pasTips: [
        "O PAS cobra a relacao entre desmatamento e mudancas climaticas. Florestas sao sumidouros de carbono: desmatar libera CO2.",
        "Cuidado com a armadilha: 'desenvolvimento economico e incompativel com preservacao ambiental'. O conceito de sustentabilidade propoe conciliar os dois.",
      ],
    },
  },
  {
    id: "populacao", discipline: "geografia", label: "Populacao",
    description: "Crescimento demografico, piramide etaria, migracoes e transicao demografica no Brasil.",
    content: {
      concepts: [
        "Transicao demografica: passagem de altas taxas de natalidade e mortalidade para taxas baixas. O Brasil esta em estagio avancado — populacao envelhecendo.",
        "Piramide etaria: grafico que mostra a distribuicao da populacao por idade e sexo. Base larga = populacao jovem. Topo largo = populacao envelhecida.",
        "Migracoes internas brasileiras: Nordeste → Sudeste (sec. XX), exodo rural, migracao de retorno. Fatores: seca, busca de emprego, oportunidades.",
        "Dividendo demografico: periodo em que ha mais pessoas em idade de trabalhar do que dependentes (criancas e idosos). O Brasil esta nessa janela agora.",
      ],
      examples: [
        "A piramide etaria brasileira de 1960 tinha base larga (muitas criancas). A de 2020 esta mais 'retangular' (menos criancas, mais adultos e idosos).",
        "Nordestinos migraram para Sao Paulo nas decadas de 1950-70 para trabalhar na industria — maior fluxo migratorio da historia do Brasil.",
      ],
      pasTips: [
        "O PAS cobra leitura de piramide etaria. Treine interpretar: base estreitando = queda da natalidade. Topo alargando = aumento da expectativa de vida.",
        "Cuidado: 'o Brasil e um pais jovem' ja nao e tao verdade. A populacao esta envelhecendo rapido.",
      ],
    },
  },
  {
    id: "recursos-hidricos", discipline: "geografia", label: "Recursos hidricos",
    description: "Bacias hidrograficas brasileiras, crise hidrica, Sao Francisco e transposicao.",
    content: {
      concepts: [
        "O Brasil tem 12% da agua doce do planeta, mas distribuida desigualmente: 70% na Amazonia (onde vivem 7% dos brasileiros).",
        "Principais bacias: Amazonica (maior do mundo), Tocantins-Araguaia, Sao Francisco ('rio da integracao nacional'), Parana (Itaipu).",
        "Crise hidrica: nao e falta de agua absoluta, e ma distribuicao, poluicao e desperdicio. Sao Paulo enfrentou crise grave em 2014-15.",
        "Transposicao do Rio Sao Francisco: projeto de levar agua para o semiarido nordestino. Debate: necessidade social vs. impactos ambientais e custo.",
      ],
      examples: [
        "O Aquifero Guarani, um dos maiores do mundo, abastece 4 paises (Brasil, Argentina, Paraguai, Uruguai).",
        "Poluicao do Rio Tiete em Sao Paulo: esgoto nao tratado transforma o rio num esgoto a ceu aberto.",
      ],
      pasTips: [
        "O PAS pode dizer que 'o Brasil nao tem problemas hidricos por ter muita agua'. ERRADO — a ma distribuicao gera escassez em varias regioes.",
        "Cuidado: o Sao Francisco nasce em Minas Gerais (nao na Bahia) e desgua entre Sergipe e Alagoas.",
      ],
    },
  },
  {
    id: "clima-vegetacao", discipline: "geografia", label: "Clima e vegetacao",
    description: "Climas do Brasil, massas de ar, relacao clima-bioma e mudancas climaticas.",
    content: {
      concepts: [
        "Clima equatorial: quente e umido o ano todo (Amazonia). Tropical: duas estacoes (seca e chuvosa) — predomina no Brasil. Subtropical: quatro estacoes mais definidas (Sul).",
        "Semiarido: chuvas escassas e irregulares (sertao nordestino). Tropical de altitude: temperaturas mais baixas por causa da altitude (Sao Paulo, Belo Horizonte).",
        "Massas de ar: Equatorial continental (quente/umida), Tropical atlantica (quente/umida), Polar atlantica (fria/umida — friagem). Seus encontros geram frentes e chuvas.",
        "Relacao clima-bioma: o clima determina a vegetacao. Equatorial → floresta densa. Semiarido → caatinga. Subtropical → mata de araucaria.",
      ],
      examples: [
        "A massa Polar Atlantica avanca no inverno e provoca geadas no Sul e friagem ate na Amazonia.",
        "O desmatamento da Amazonia pode reduzir as chuvas no Sudeste — os 'rios voadores' (umidade transportada pela floresta).",
      ],
      pasTips: [
        "O PAS cobra a relacao entre desmatamento e mudanca climatica local. Desmatar a Amazonia afeta o regime de chuvas do Brasil inteiro.",
        "Cuidado: 'clima' (padrao de longo prazo) e diferente de 'tempo' (condicao atmosferica momentanea). Nao confundir.",
      ],
    },
  },

  // ======================== HISTORIA ========================
  {
    id: "pre-historia-brasil", discipline: "historia", label: "Pre-historia e povos originarios",
    description: "Ocupacao do territorio, sambaquis, arte rupestre e diversidade indigena.",
    content: {
      concepts: [
        "O territorio brasileiro foi ocupado ha pelo menos 12.000 anos (alguns sitios indicam ate 25.000+, como Serra da Capivara).",
        "Sambaquis: monticulos de conchas, ossos e artefatos deixados por povos do litoral. Indicam ocupacao sedentaria, hierarquia social e rituais funerarios.",
        "Diversidade indigena: na chegada dos portugueses, havia mais de 1.000 povos e 1.300 linguas. Nao eram 'um so povo', mas sociedades diversas.",
        "Os povos indigenas nao viviam num 'estado natural' — tinham agricultura (mandioca, milho), organizacao politica, arte, religiao e conhecimentos sofisticados.",
      ],
      examples: [
        "Serra da Capivara (PI): maior concentracao de arte rupestre das Americas. Patrimonio da UNESCO.",
        "Os Tupinamba dominavam grande parte do litoral e tinham uma complexa cultura guerreira, ritual e agricola.",
      ],
      pasTips: [
        "O PAS cobra que povos indigenas nao eram 'primitivos' ou 'atrasados'. Essa visao e etnocentrica.",
        "Cuidado: 'os indios viviam em harmonia total com a natureza' e uma idealizacao. Eles transformavam o ambiente (agricultura, queimadas controladas).",
      ],
    },
  },
  {
    id: "colonizacao", discipline: "historia", label: "Colonizacao",
    description: "Periodo colonial brasileiro: capitanias, plantation, Igreja e sociedade.",
    content: {
      concepts: [
        "Colonizacao portuguesa do Brasil (1500-1822): extracao de pau-brasil, plantation de cana-de-acucar, mineracao de ouro.",
        "Sistema de capitanias hereditarias (1534): divisao do territorio em lotes doados a nobres portugueses. Maioria fracassou; Sao Vicente e Pernambuco prosperaram.",
        "Plantation: grande propriedade monocultora voltada a exportacao, baseada em trabalho escravo. Modelo que definiu a economia e a sociedade colonial.",
        "Igreja Catolica: papel central na colonizacao — catequese indigena, educacao (jesuitas), controle moral. Alianca entre Cruz e Coroa.",
      ],
      examples: [
        "Engenhos de acucar no Nordeste: casa-grande (senhor), senzala (escravizados), capela — microcosmo da sociedade colonial.",
        "Carta de Pero Vaz de Caminha (1500): primeiro documento sobre o Brasil — descreve os indigenas pelo olhar europeu.",
      ],
      pasTips: [
        "O PAS cobra que a colonizacao nao foi 'pacifica'. Envolveu genocidio indigena, escravidao e violencia sistematica.",
        "Cuidado com troca de sujeito: 'os portugueses descobriram o Brasil'. Para os indigenas, nao foi 'descoberta', foi invasao.",
      ],
    },
  },
  {
    id: "independencia", discipline: "historia", label: "Independencia",
    description: "Processo de independencia, Primeiro Reinado e formacao do Estado.",
    content: {
      concepts: [
        "A independencia do Brasil (1822) foi um processo, nao um evento isolado. Envolveu a vinda da familia real (1808), a abertura dos portos e pressoes internas e externas.",
        "D. Pedro I proclamou a independencia em 7 de setembro de 1822. Mas a separacao de Portugal foi negociada, nao uma revolucao popular.",
        "O Brasil se tornou uma monarquia (unico na America Latina). Manteve a escravidao, a grande propriedade e a exclusao politica da maioria.",
        "Constituicao de 1824: outorgada por D. Pedro I. Poder Moderador (acima dos outros poderes), voto censitario (so para ricos), cidadania restrita.",
      ],
      examples: [
        "A independencia manteve as estruturas coloniais: mesma elite, mesma economia agroexportadora, mesma escravidao.",
        "Revoltas pos-independencia (Confederacao do Equador, Balaiada, Cabanagem) mostram que nem todos aceitaram o novo governo.",
      ],
      pasTips: [
        "O PAS cobra que a independencia brasileira foi conservadora — mudou o governo, mas nao a estrutura social.",
        "Cuidado: 'o povo brasileiro lutou unido pela independencia' e mito. Foi conduzida pela elite e por D. Pedro I.",
      ],
    },
  },
  {
    id: "escravidao-resistencia", discipline: "historia", label: "Escravidao e resistencia",
    description: "Trafico, trabalho escravo, quilombos e movimentos abolicionistas.",
    content: {
      concepts: [
        "O Brasil foi o pais que mais recebeu africanos escravizados (cerca de 4,8 milhoes) e o ultimo das Americas a abolir a escravidao (1888).",
        "Trafico negreiro: comercio forcado de pessoas africanas atraves do Atlantico. Eram tratados como mercadorias — comprados, vendidos, marcados a ferro.",
        "Resistencia: fugas, quilombos, revoltas (Revolta dos Males, Balaiada), sabotagem, preservacao cultural (capoeira, candomble, linguas africanas).",
        "Palmares: maior quilombo do Brasil (sec. XVII), liderado por Zumbi. Durou quase um seculo, com organizacao politica e economica propria.",
      ],
      examples: [
        "Quilombo dos Palmares: na Serra da Barriga (Alagoas), chegou a abrigar 20.000 pessoas. Zumbi e simbolo de resistencia negra.",
        "A capoeira era uma forma de luta disfarçada de danca — resistencia cultural e fisica ao mesmo tempo.",
      ],
      pasTips: [
        "O PAS cobra que escravizados nao eram 'passivos'. Resistiram de muitas formas. Se o item diz que 'aceitaram a escravidao', esta ERRADO.",
        "Cuidado: a Lei Aurea (1888) libertou sem dar terra, educacao ou emprego. A abolicao foi 'incompleta'.",
      ],
    },
  },
  {
    id: "antiguidade-classica", discipline: "historia", label: "Antiguidade classica",
    description: "Grecia (democracia, filosofia, teatro) e Roma (republica, imperio, direito, expansao).",
    content: {
      concepts: [
        "Democracia ateniense: participacao direta dos cidadaos (homens, livres, nascidos em Atenas). Excluia mulheres, escravos e estrangeiros.",
        "Filosofia grega: de Tales (arche) a Socrates (etica), Platao (mundo das ideias) e Aristoteles (logica, politica, etica). Base do pensamento ocidental.",
        "Roma: da monarquia a republica (Senado, magistraturas) ao imperio (Augusto). Direito romano influencia ate hoje. Pax Romana: periodo de relativa paz.",
        "Legado: democracia, filosofia, teatro (tragedia e comedia), direito, engenharia (aquedutos, estradas), linguas neolatinas.",
      ],
      examples: [
        "O Coliseu de Roma: anfiteatro para 50.000 pessoas, palco de gladiadores e espetaculos. Simbolo do poder imperial.",
        "A democracia ateniense era direta (cidadaos votavam as leis), diferente da nossa (representativa — elegemos representantes).",
      ],
      pasTips: [
        "O PAS cobra que a democracia ateniense era excludente. Nao dizer que 'todos participavam' — era uma minoria privilegiada.",
        "Cuidado com troca: Platao (mundo das ideias, filosofos-reis) vs. Aristoteles (logica, observacao empirica). Nao confundir.",
      ],
    },
  },
  {
    id: "medieval", discipline: "historia", label: "Idade Media",
    description: "Feudalismo, Igreja, Cruzadas, renascimento comercial e urbano.",
    content: {
      concepts: [
        "Feudalismo: sistema baseado em relacoes de suserania e vassalagem. Feudo (terra) em troca de lealdade militar. Economia agricola, autoconsumo.",
        "Igreja Catolica: maior instituicao da Idade Media. Controlava a educacao, a cultura e tinha enorme poder politico. Papas rivalizavam com reis.",
        "Cruzadas (sec. XI-XIII): expedições militares-religiosas para 'libertar' Jerusalem dos muculmanos. Consequencias: contato com o Oriente, estimulo ao comercio.",
        "Renascimento comercial e urbano (sec. XII-XIII): feiras, rotas comerciais, surgimento de burgos (cidades) e da burguesia. Inicio da crise do feudalismo.",
      ],
      examples: [
        "O servo estava preso a terra — nao era escravo, mas nao podia sair do feudo sem permissao do senhor.",
        "A Primeira Cruzada (1096) foi convocada pelo papa Urbano II no Concilio de Clermont — obra do PAS.",
      ],
      pasTips: [
        "O PAS cobra que a Idade Media nao foi 'Idade das Trevas'. Houve producao cultural, universidades, filosofia (escolastica).",
        "Cuidado: servo nao e igual a escravo. O servo tinha alguns direitos (nao podia ser vendido, tinha lote de terra).",
      ],
    },
  },
  {
    id: "africa-precolonial", discipline: "historia", label: "Africa pre-colonial",
    description: "Reinos e civilizacoes africanas: Mali, Songhai, Etiopia, Zimbabue; rotas comerciais.",
    content: {
      concepts: [
        "A Africa antes da colonizacao europeia nao era um continente 'sem historia'. Tinha reinos poderosos, cidades, universidades, rotas comerciais.",
        "Reino do Mali (sec. XIII-XVI): Mansa Musa, um dos homens mais ricos da historia. Timbuktu era centro de aprendizado islamico.",
        "Imperio Songhai: maior imperio da Africa Ocidental. Askia Muhammad expandiu e organizou o Estado com provincias e exercito profissional.",
        "Grande Zimbabue: cidade de pedra no sudeste africano (sec. XI-XV). Centro comercial que conectava o interior da Africa ao Oceano Indico.",
      ],
      examples: [
        "Mansa Musa fez uma peregrinacao a Meca distribuindo tanto ouro que desvalorizou o metal no Egito por anos.",
        "A Universidade de Sankore em Timbuktu tinha 25.000 estudantes no sec. XV — uma das maiores do mundo na epoca.",
      ],
      pasTips: [
        "O PAS cobra a existencia de civilizacoes africanas complexas antes da colonizacao. Se o item diz que 'a Africa nao tinha organizacao politica', esta ERRADO.",
        "Cuidado com etnocentrismo: julgar a Africa pelo padrao europeu e exatamente o erro que a questao quer identificar.",
      ],
    },
  },
];

/* --------------------------------- OBRAS ---------------------------------- */
/* Lista oficial: PAS 1 Subprograma 2026-2028 (Cebraspe/UnB).                */
/* Selecao das obras mais relevantes para os topicos do app.                  */

export const WORKS: Work[] = [
  // ======================= TEXTOS E TEXTOS MULTIMODAIS =======================
  {
    id: "apologia",
    title: "Apologia de Socrates",
    author: "Platao",
    year: "c. 399-390 a.C.",
    discipline: "filosofia",
    genre: "Dialogo/discurso filosofico",
    summary: [
      "Platao reconstroi a defesa que Socrates fez diante do tribunal de Atenas, em 399 a.C. Socrates nao deixou nada escrito: o que sabemos dele chega sobretudo por Platao e Xenofonte.",
      "Acusado de corromper a juventude e de nao reconhecer os deuses da cidade, Socrates explica a origem de sua ma fama: o oraculo de Delfos disse que ninguem era mais sabio do que ele.",
      "Intrigado, Socrates interroga politicos, poetas e artesaos e descobre que eles julgam saber o que nao sabem. Sua sabedoria consiste em reconhecer a propria ignorancia.",
      "Condenado a morte, nao renuncia a filosofia: uma vida sem exame nao vale a pena ser vivida.",
    ],
    keyIdeas: [
      "Autor: Platao. Personagem que discursa: Socrates",
      "Oraculo de Delfos -> investigacao -> sabio e quem sabe que nao sabe",
      "Filosofia como exame de si e dos outros (missao, moscardo)",
      "Coerencia: prefere morrer a deixar de filosofar",
    ],
    watchOut: [
      "Dizer que Socrates escreveu a Apologia (foi Platao).",
      "Dizer que Socrates se declarou detentor de saber completo.",
      "Inverter a ordem: ele nao se achava sabio antes do oraculo.",
    ],
    topics: ["apologia", "pensamento-critico", "existencia"],
  },
  {
    id: "bauman-redes",
    title: "As redes sociais sao uma armadilha",
    author: "Zygmunt Bauman",
    year: "2016",
    discipline: "sociologia",
    genre: "Entrevista (jornal El Pais)",
    summary: [
      "O sociologo polones, conhecido pelo conceito de modernidade liquida, analisa a vida nas redes sociais.",
      "Para Bauman, as redes sao uteis e prazerosas, mas funcionam como armadilha: nelas e facil adicionar ou deletar contatos, o que permite evitar o confronto com quem pensa diferente.",
      "Ele distingue comunidade e rede: voce pertence a comunidade, mas a rede pertence a voce.",
    ],
    keyIdeas: [
      "Redes: uteis e prazerosas, MAS armadilha",
      "Comunidade (voce pertence a ela) x rede (ela pertence a voce)",
      "Zona de conforto, eco da propria voz, fuga do dialogo com o diferente",
    ],
    watchOut: [
      "Afirmar que Bauman celebra as redes como espaco de dialogo (conceito invertido).",
      "Afirmar que ele propoe abolir a internet (absoluto).",
      "Trocar comunidade por rede na frase 'a rede pertence a voce'.",
    ],
    topics: ["bauman"],
  },
  {
    id: "krenak-ideias",
    title: "Ideias para adiar o fim do mundo",
    author: "Ailton Krenak",
    year: "2019",
    discipline: "sociologia",
    genre: "Ensaio (palestras)",
    summary: [
      "O pensador e lider indigena Ailton Krenak questiona a ideia de uma humanidade que se considera separada da Terra e trata rios, montanhas e florestas como recursos.",
      "Essa humanidade homogenea exclui outros modos de existir, como os de povos indigenas e ribeirinhos, que mantem vinculos de parentesco com a natureza.",
      "Adiar o fim do mundo e preservar a pluralidade: poder sempre contar mais uma historia.",
    ],
    keyIdeas: [
      "Critica a separacao humanidade x natureza",
      "Homogeneizacao e exclusao de outros modos de vida",
      "Natureza como parente, nao como recurso",
      "Adiar o fim do mundo = manter a diversidade de existencias",
    ],
    watchOut: [
      "Dizer que Krenak defende o progresso como exploracao plena da Terra (conceito invertido).",
      "Dizer que ele propoe que todos adotem um unico modo de vida (e o contrario: pluralidade).",
    ],
    topics: ["krenak", "decolonialidade", "cultura"],
  },
  {
    id: "lelia-amefricanidade",
    title: "A categoria politico-cultural de amefricanidade",
    author: "Lelia Gonzalez",
    year: "1988",
    discipline: "sociologia",
    genre: "Ensaio",
    summary: [
      "Lelia Gonzalez propoe a categoria de amefricanidade para pensar a formacao historico-cultural das Americas a partir das experiencias africanas e indigenas.",
      "Critica a ideia de America Latina como identidade centrada na heranca europeia e propoe Amefrica Ladina.",
      "Identifica no Brasil um racismo por denegacao, disfarcado pelo mito da democracia racial.",
    ],
    keyIdeas: [
      "Amefricanidade: categoria politico-cultural (nao biologica)",
      "Amefrica Ladina x America Latina eurocentrada",
      "Racismo por denegacao x racismo aberto (segregacao explicita)",
      "Pretugues: presenca africana no portugues do Brasil",
    ],
    watchOut: [
      "Dizer que a amefricanidade e heranca apenas biologica.",
      "Dizer que Lelia descreve o racismo brasileiro como aberto e legalizado.",
      "Dizer que ela reforca a identidade europeia do continente (conceito invertido).",
    ],
    topics: ["lelia-gonzalez", "marcadores-sociais", "decolonialidade"],
  },
  {
    id: "urbano-clermont",
    title: "Discurso no Concilio de Clermont",
    author: "Papa Urbano II",
    year: "1095",
    discipline: "historia",
    genre: "Discurso (cronicas de Fulquerio de Chartres)",
    summary: [
      "No Concilio de Clermont, o papa Urbano II convocou os cristaos do Ocidente a marchar rumo a Jerusalem, origem da Primeira Cruzada.",
      "O discurso promete a remissao dos pecados e pede que os cavaleiros parem de lutar entre si para combater o inimigo externo.",
      "As versoes descrevem os povos do Oriente de modo desumanizador, construindo o outro como barbaro.",
    ],
    keyIdeas: [
      "1095, Clermont -> Primeira Cruzada",
      "Promessa de remissao dos pecados",
      "Construcao do outro como barbaro: etnocentrismo que legitima violencia",
      "Motivacoes entrelacadas: religiosas, politicas e sociais",
    ],
    watchOut: [
      "Atribuir o discurso a outro sujeito (Lutero, Carlos Magno).",
      "Chamar a postura do discurso de relativismo cultural (e etnocentrismo).",
      "Dizer que a motivacao era exclusivamente economica ou religiosa.",
    ],
    topics: ["urbano-ii", "cultura"],
  },
  {
    id: "garimpo-yanomami",
    title: "Garimpo de ouro na Amazonia: a origem da crise sanitaria Yanomami",
    author: "Paulo Cesar Basta",
    year: "2023",
    discipline: "geografia",
    genre: "Artigo cientifico/reportagem",
    summary: [
      "O texto analisa como o garimpo ilegal de ouro na Terra Indigena Yanomami provocou uma crise sanitaria: contaminacao por mercurio, destruicao de rios e desnutricao.",
      "O autor relaciona o desmatamento e a invasao garimpeira a violacoes de direitos dos povos originarios e ao colapso de seus sistemas alimentares tradicionais.",
    ],
    keyIdeas: [
      "Garimpo ilegal -> mercurio nos rios -> contaminacao da cadeia alimentar",
      "Crise sanitaria: desnutricao, malaria, violencia contra os Yanomami",
      "Relacao entre questao ambiental e direitos dos povos indigenas",
    ],
    watchOut: [
      "Dizer que o garimpo afeta apenas o meio ambiente, sem consequencias humanas.",
      "Atribuir a crise a causas naturais e nao a acao humana (causa-efeito).",
    ],
    topics: ["questao-ambiental", "pre-historia-brasil"],
  },
  {
    id: "art5-constituicao",
    title: "Incisos I a XII do Artigo 5o da Constituicao Federal",
    author: "Constituicao da Republica Federativa do Brasil",
    year: "1988",
    discipline: "sociologia",
    genre: "Texto legal",
    summary: [
      "Os primeiros doze incisos do Art. 5o da Constituicao Federal de 1988 estabelecem direitos e garantias fundamentais: igualdade perante a lei, liberdade de expressao, inviolabilidade da intimidade, entre outros.",
      "O caput afirma que todos sao iguais perante a lei, sem distincao de qualquer natureza, e garante a inviolabilidade do direito a vida, a liberdade, a igualdade, a seguranca e a propriedade.",
    ],
    keyIdeas: [
      "Igualdade formal: homens e mulheres sao iguais em direitos e obrigacoes (inciso I)",
      "Principio da legalidade: ninguem sera obrigado a fazer ou deixar de fazer algo senao em virtude de lei (II)",
      "Proibicao da tortura e do tratamento desumano (III)",
      "Liberdade de expressao (IV) e direito de resposta (V)",
    ],
    watchOut: [
      "Confundir igualdade formal (perante a lei) com igualdade material (de fato).",
      "Dizer que a liberdade de expressao e absoluta e nao admite limites (absoluta).",
    ],
    topics: ["marcadores-sociais", "cultura"],
  },
  {
    id: "cerrado-morrendo",
    title: "O Cerrado esta morrendo",
    author: "Varios autores, Revista Darcy n. 21",
    year: "2019",
    discipline: "geografia",
    genre: "Reportagem / revista universitaria",
    summary: [
      "Reportagem da Revista Darcy (publicacao da UnB) que documenta a destruicao acelerada do bioma Cerrado pelo avanco do agronegocio, pecuaria e urbanizacao.",
      "O texto destaca que o Cerrado e um dos biomas mais ameacados do Brasil, com apenas cerca de metade de sua area original preservada, e que abriga nascentes de grandes bacias hidrograficas.",
    ],
    keyIdeas: [
      "Cerrado: segundo maior bioma do Brasil, berco das aguas (nascentes do Tocantins, Sao Francisco, Parana)",
      "Desmatamento acelerado pelo agronegocio e expansao da fronteira agricola",
      "Biodiversidade ameacada: muitas especies endemicas",
    ],
    watchOut: [
      "Dizer que o Cerrado e um bioma pobre em biodiversidade (e um dos mais ricos).",
      "Dizer que o desmatamento do Cerrado nao afeta recursos hidricos (afeta diretamente).",
    ],
    topics: ["biomas-cerrado", "questao-ambiental"],
  },
  // ======================= LITERATURAS =======================
  {
    id: "gregorio-vicios",
    title: "Aos vicios",
    author: "Gregorio de Matos",
    year: "sec. XVII",
    discipline: "literatura",
    genre: "Poesia satirica (barroco)",
    summary: [
      "Soneto satirico em que Gregorio de Matos ataca os vicios da sociedade colonial baiana: hipocrisia, vaidade, corrupcao e falsa religiosidade.",
      "O poeta usa ironia mordaz e linguagem crua para denunciar a elite local que se apresenta como virtuosa mas age de forma imoral.",
    ],
    keyIdeas: [
      "Satira: critica social pela ironia e pelo humor acido",
      "Barroco brasileiro: contrastes, antiteses (vicio x virtude)",
      "Gregorio = Boca do Inferno: poeta que atacava todos os grupos sociais da Bahia colonial",
    ],
    watchOut: [
      "Confundir poesia satirica com poesia lirica (a satirica critica, a lirica expressa sentimentos).",
      "Dizer que Gregorio elogiava a sociedade colonial (ele a atacava).",
    ],
    topics: ["poesia-pas", "generos-literarios"],
  },
  {
    id: "gregorio-caramurus",
    title: "Aos caramurus da Bahia",
    author: "Gregorio de Matos",
    year: "sec. XVII",
    discipline: "literatura",
    genre: "Poesia satirica (barroco)",
    summary: [
      "Gregorio de Matos satiriza os caramurus — os descendentes dos primeiros colonizadores portugueses na Bahia — que se gabavam de nobreza e origens ilustres.",
      "O poeta desmascara a hipocrisia dessas familias, mostrando que suas origens eram humildes e que sua riqueza vinha da exploracao colonial.",
    ],
    keyIdeas: [
      "Caramurus: elite colonial que se dizia nobre mas tinha origens humildes",
      "Desmistificacao da aristocracia colonial pela satira",
      "Uso de linguagem popular e referencia a miscigenacao para provocar",
    ],
    watchOut: [
      "Dizer que Gregorio celebrava os caramurus como herois (ele os ridicularizava).",
      "Confundir caramurus com indigenas (caramurus eram descendentes de portugueses).",
    ],
    topics: ["poesia-pas", "colonizacao"],
  },
  {
    id: "sermao-bom-ladrao",
    title: "Sermao do Bom Ladrao (trechos)",
    author: "Padre Antonio Vieira",
    year: "1655",
    discipline: "literatura",
    genre: "Sermao (oratoria sacra / barroco)",
    summary: [
      "Vieira usa a figura do Bom Ladrao (Dimas, crucificado ao lado de Cristo) para fazer uma denuncia politica: compara os ladroes comuns com os ladroes grandes — governantes e poderosos que roubam paises inteiros.",
      "O argumento central e que quem rouba pouco e enforcado, mas quem rouba muito e homenageado. A diferenca entre o ladrao e o governante injusto esta apenas na escala.",
    ],
    keyIdeas: [
      "Genero: sermao — discurso religioso com funcao persuasiva",
      "Tese: os maiores ladroes sao os que governam (critica ao poder colonial)",
      "Estilo barroco: argumentacao engenhosa, antiteses, citacoes biblicas",
      "Vieira: orador habilissimo que usava o pulpito para critica social",
    ],
    watchOut: [
      "Dizer que Vieira defendia os ladroes comuns (ele os usa como contraste).",
      "Dizer que o sermao e apenas religioso, sem dimensao politica (e profundamente politico).",
      "Confundir Vieira com Gregorio de Matos (Vieira e prosador/orador; Gregorio e poeta).",
    ],
    topics: ["generos-literarios", "narrativa-pas", "colonizacao"],
  },
  {
    id: "camoes-mudam-se",
    title: "Mudam-se os tempos, mudam-se as vontades",
    author: "Luis de Camoes",
    year: "sec. XVI",
    discipline: "literatura",
    genre: "Soneto (Renascimento portugues)",
    summary: [
      "Soneto classico em que Camoes reflete sobre a passagem do tempo e a mutabilidade de tudo: sentimentos, desejos, o proprio mundo e o eu lirico.",
      "O poeta conclui que a unica constante e a propria mudanca — tudo muda, inclusive a experiencia da mudanca.",
    ],
    keyIdeas: [
      "Tema central: mutabilidade universal (tudo muda)",
      "Estrutura: soneto (2 quartetos + 2 tercetos), decassilabos",
      "Paradoxo final: a mudanca e a unica constante",
      "Camoes: maior poeta da lingua portuguesa, autor de Os Lusiadas",
    ],
    watchOut: [
      "Dizer que o poema celebra a estabilidade ou a permanencia (e sobre mudanca).",
      "Confundir eu lirico com o autor (o eu lirico e a voz do poema, nao necessariamente Camoes).",
    ],
    topics: ["poesia-pas", "figuras-linguagem"],
  },
  {
    id: "carta-caminha",
    title: "Carta a el-Rei Dom Manoel sobre o achamento do Brasil (trechos)",
    author: "Pero Vaz de Caminha",
    year: "1500",
    discipline: "literatura",
    genre: "Carta / literatura informativa (Quinhentismo)",
    summary: [
      "Pero Vaz de Caminha, escrivao da frota de Cabral, relata ao rei de Portugal o primeiro contato com a terra e os povos que aqui viviam.",
      "A carta descreve a paisagem, os costumes dos indigenas e contem um olhar europeu que oscila entre a admiracao e a visao colonizadora: os nativos sao descritos como inocentes e prontos para a conversao.",
    ],
    keyIdeas: [
      "Primeiro documento escrito sobre o Brasil (1500)",
      "Olhar europeu sobre o indigena: exotismo, inocencia, corpo nu",
      "Intencao colonizadora: destaca a possibilidade de catequese e exploracao",
      "Genero: carta de achamento (literatura informativa, nao ficcional)",
    ],
    watchOut: [
      "Dizer que Caminha retrata os indigenas como iguais aos europeus (ha hierarquia implicita).",
      "Dizer que a carta e literatura ficcional (e documento historico).",
      "Dizer que Caminha era o capitao da frota (era o escrivao; o capitao era Cabral).",
    ],
    topics: ["generos-literarios", "colonizacao"],
  },
  {
    id: "epopeia-gilgamesh",
    title: "A Epopeia de Gilgamesh",
    author: "Anonimo (Mesopotamia)",
    year: "c. 2100 a.C.",
    discipline: "literatura",
    genre: "Epopeia (literatura antiga)",
    summary: [
      "Considerada a obra literaria mais antiga da humanidade, conta a historia de Gilgamesh, rei de Uruk (Mesopotamia), que busca a imortalidade apos a morte de seu amigo Enkidu.",
      "A narrativa aborda temas universais: amizade, perda, a condicao mortal do ser humano e os limites do poder diante da morte.",
    ],
    keyIdeas: [
      "Obra mais antiga da literatura mundial (escrita cuneiforme, sumeria/acadiana)",
      "Gilgamesh: heroi epico que enfrenta seus proprios limites",
      "Tema central: busca da imortalidade e aceitacao da finitude",
      "Genero epopeia: narrativa heroica, em verso, com feitos grandiosos",
    ],
    watchOut: [
      "Dizer que Gilgamesh conquista a imortalidade (ele fracassa e aceita a condicao mortal).",
      "Dizer que e uma obra grega (e mesopotamica, anterior a Iliada e a Odisseia).",
    ],
    topics: ["generos-literarios", "existencia"],
  },
  {
    id: "cancao-peregrina",
    title: "Cancao Peregrina",
    author: "Graca Grauna",
    year: "1999",
    discipline: "literatura",
    genre: "Poesia indigena contemporanea",
    summary: [
      "Poema da escritora potiguara Graca Grauna que expressa a condicao de deslocamento e resistencia dos povos indigenas no Brasil contemporaneo.",
      "A voz poetica transita entre a dor da exclusao e a forca de pertencer a uma terra e a uma memoria ancestral que resiste a colonizacao.",
    ],
    keyIdeas: [
      "Literatura indigena contemporanea: voz propria, nao mediada pelo nao-indigena",
      "Peregrinacao: deslocamento forcado, diasporas indigenas, luta por territorio",
      "Resistencia pela palavra: a poesia como reafirmacao da identidade",
    ],
    watchOut: [
      "Dizer que a poesia indigena e apenas oral ou folclorica (Graca Grauna e autora publicada).",
      "Tratar a voz do poema como nostalgica sem acao (ha resistencia ativa).",
    ],
    topics: ["poesia-pas", "decolonialidade"],
  },
  {
    id: "divina-comedia-hq",
    title: "A Divina Comedia (HQ)",
    author: "Dante Alighieri (adaptacao em quadrinhos)",
    year: "sec. XIV / adapt. contemporanea",
    discipline: "literatura",
    genre: "Historia em quadrinhos (adaptacao de classico)",
    summary: [
      "Adaptacao em HQ do poema epico de Dante, que narra a viagem do autor pelo Inferno, Purgatorio e Paraiso, guiado por Virgilio e depois por Beatriz.",
      "A obra original e um marco da literatura universal, escrita no seculo XIV em italiano (nao em latim), e reflete sobre pecado, justica divina e redencao.",
    ],
    keyIdeas: [
      "Genero: HQ como adaptacao de classico (dialogo entre linguagens)",
      "Dante viaja pelo Inferno (9 circulos), Purgatorio e Paraiso",
      "Texto multimodal: combina narrativa verbal e visual",
      "Temas: justica, pecado, livre-arbitrio, amor (Beatriz)",
    ],
    watchOut: [
      "Dizer que Dante escreveu em latim (escreveu em italiano vulgar, decisao revolucionaria).",
      "Confundir a HQ com a obra original (a HQ e uma adaptacao, com linguagem propria).",
    ],
    topics: ["generos-literarios", "intertextualidade"],
  },
  // ======================= TEATRO =======================
  {
    id: "medeia",
    title: "Medeia",
    author: "Euripides",
    year: "431 a.C.",
    discipline: "literatura",
    genre: "Tragedia grega",
    summary: [
      "Tragedia de Euripides que narra a vinganca de Medeia apos ser abandonada por Jasao, que a troca por uma princesa de Corinto.",
      "Medeia, estrangeira e feiticeira, mata a nova esposa de Jasao e os proprios filhos para destrui-lo completamente. A peca questiona a condicao da mulher, do estrangeiro e os limites da paixao.",
    ],
    keyIdeas: [
      "Tragedia: genero dramatico que mostra a queda do heroi por uma falha (hybris)",
      "Medeia: protagonista complexa — vitima e algoz ao mesmo tempo",
      "Questoes de genero e alteridade: mulher, estrangeira, barbaro x civilizado",
      "Euripides: tragediografo que dava voz a marginalizados (mulheres, escravos)",
    ],
    watchOut: [
      "Dizer que Medeia e apenas vilã (Euripides a constroi como vitima tambem).",
      "Confundir tragedia com drama qualquer (tragedia grega tem estrutura e funcao especificas: coro, catarse).",
    ],
    topics: ["generos-literarios", "artes-cenicas"],
  },
  {
    id: "pena-e-lei",
    title: "A pena e a lei",
    author: "Ariano Suassuna",
    year: "1959",
    discipline: "literatura",
    genre: "Peca teatral (comedia / auto popular)",
    summary: [
      "Peca em tres atos de Ariano Suassuna que mistura elementos do auto medieval, do teatro de mamulengos e do cordel nordestino.",
      "A obra satiriza as relacoes de poder no sertao e o contraste entre a justica dos homens (a pena — castigo) e a lei divina (misericordia). Personagens-tipo representam o povo, o coronel, o padre e a autoridade.",
    ],
    keyIdeas: [
      "Titulo: pena (castigo humano) x lei (justica divina) — tensao entre as duas",
      "Teatro popular brasileiro: raizes no auto medieval, no cordel e no mamulengo",
      "Personagens-tipo do sertao: coronel, padre, cangaceiro, retirante",
      "Suassuna: Movimento Armorial — valorizar a arte popular nordestina",
    ],
    watchOut: [
      "Confundir com o Auto da Compadecida (sao obras diferentes do mesmo autor).",
      "Dizer que Suassuna critica a religiosidade popular (ele a valoriza).",
    ],
    topics: ["artes-cenicas", "generos-literarios"],
  },
  // ======================= MUSICAS =======================
  {
    id: "canto-escravos",
    title: "Canto dos Escravos - Canto I",
    author: "Clementina de Jesus",
    year: "1982",
    discipline: "artes",
    genre: "Musica (canto afro-brasileiro)",
    summary: [
      "Gravacao de cantos de trabalho e de resistencia originarios de comunidades negras de Minas Gerais, interpretados por Clementina de Jesus com voz crua, sem acompanhamento orquestral.",
      "Os cantos preservam a memoria da escravidao e a forca cultural africana no Brasil: ritmos, melodias e palavras de origem banto que sobreviveram seculos.",
    ],
    keyIdeas: [
      "Patrimonio imaterial: cantos transmitidos oralmente por geracoes",
      "Clementina de Jesus: voz fundamental da musica negra brasileira",
      "Resistencia cultural: a musica como forma de preservar identidade sob opressao",
    ],
    watchOut: [
      "Dizer que os cantos sao composicoes de Clementina (ela interpreta tradicoes coletivas anonimas).",
      "Tratar como simples folclore, ignorando a dimensao de resistencia (troca-sujeito).",
    ],
    topics: ["musica-pas", "escravidao-resistencia"],
  },
  {
    id: "saga-amazonia",
    title: "Saga da Amazonia (versao Socorro Lira)",
    author: "Vital Farias",
    year: "1984 / regravacao",
    discipline: "artes",
    genre: "Musica (MPB / nordestina)",
    summary: [
      "Cancao narrativa que conta a historia da destruicao da floresta amazonica pelo avanco da colonizacao, do garimpo e do desmatamento.",
      "A letra acompanha a transformacao da paisagem e a expulsao dos povos que nela viviam, usando linguagem poetica e tom de denuncia.",
    ],
    keyIdeas: [
      "Musica de protesto/denuncia ambiental e social",
      "Narrativa cronologica da destruicao: da floresta intacta ao desmatamento",
      "Dialogo com questoes ambientais e direitos dos povos da floresta",
    ],
    watchOut: [
      "Dizer que a musica celebra o progresso na Amazonia (e denuncia).",
      "Confundir o compositor (Vital Farias) com a interprete da versao do PAS (Socorro Lira).",
    ],
    topics: ["musica-pas", "questao-ambiental"],
  },
  {
    id: "obrigado-darcy",
    title: "Obrigado Darcy (O Brasil que vai alem)",
    author: "Emicida",
    year: "2020",
    discipline: "artes",
    genre: "Musica (rap / hip-hop brasileiro)",
    summary: [
      "Emicida homenageia o antropologo Darcy Ribeiro e sua visao de um Brasil plural, desigual e potente. A letra celebra a diversidade cultural brasileira e denuncia as desigualdades persistentes.",
      "A musica mistura referencias a historia, a cultura popular e a luta antirracista, num estilo que combina rap com melodia e samples de musica brasileira.",
    ],
    keyIdeas: [
      "Homenagem a Darcy Ribeiro: pensador da identidade e da educacao brasileira",
      "Diversidade como forca: o Brasil que vai alem dos estereotipos",
      "Rap como genero de reflexao social e politica",
    ],
    watchOut: [
      "Dizer que Emicida rejeita a cultura brasileira (ele a celebra, criticando as desigualdades).",
      "Confundir Darcy Ribeiro com outro intelectual (troca-sujeito).",
    ],
    topics: ["musica-pas", "marcadores-sociais"],
  },
  {
    id: "palmares-1999",
    title: "Palmares 1999",
    author: "Natiruts",
    year: "1999",
    discipline: "artes",
    genre: "Musica (reggae brasiliense)",
    summary: [
      "Musica do Natiruts (banda de reggae de Brasilia) que atualiza o simbolo de Palmares — maior quilombo da historia do Brasil — para o contexto contemporaneo.",
      "A letra conecta a resistencia historica de Zumbi a luta contra o racismo nos anos 1990, afirmando identidade negra e igualdade.",
    ],
    keyIdeas: [
      "Palmares e Zumbi: simbolos de resistencia negra no Brasil",
      "Atualizacao historica: do quilombo colonial a luta antirracista contemporanea",
      "Reggae brasiliense: genero musical de Brasilia com raizes jamaicanas",
    ],
    watchOut: [
      "Dizer que a musica trata apenas do passado historico (ela faz ponte com o presente).",
      "Dizer que Palmares foi um movimento pacifico (houve resistencia armada).",
    ],
    topics: ["musica-pas", "escravidao-resistencia"],
  },
  // ======================= ARTES VISUAIS =======================
  {
    id: "serra-capivara",
    title: "Toca da Entrada do Baixao da Vaca, Serra da Capivara",
    author: "Arte rupestre (anonimo pre-historico)",
    year: "c. 12 000-6 000 a.C.",
    discipline: "artes",
    genre: "Arte rupestre / pintura parietal",
    summary: [
      "Sitio arqueologico no Parque Nacional da Serra da Capivara (Piaui), Patrimonio da Humanidade pela UNESCO, com pinturas rupestres que estao entre as mais antigas das Americas.",
      "As pinturas retratam cenas de caca, danca, rituais e animais, testemunhando a presenca humana no territorio brasileiro ha milhares de anos.",
    ],
    keyIdeas: [
      "Arte rupestre: primeira forma de expressao artistica humana no Brasil",
      "Serra da Capivara: Patrimonio Mundial, pesquisas de Niede Guidon",
      "Ocupacao humana antiga nas Americas: evidencias que desafiam teorias tradicionais",
    ],
    watchOut: [
      "Dizer que nao havia seres humanos no Brasil antes da chegada dos europeus.",
      "Dizer que arte rupestre e primitiva ou sem significado (ha organizacao e simbolismo).",
    ],
    topics: ["arte-brasileira", "pre-historia-brasil"],
  },
  {
    id: "manto-tupinamba",
    title: "Manto tupinamba",
    author: "Arte plumaria tupinamba",
    year: "sec. XVI-XVII",
    discipline: "artes",
    genre: "Arte plumaria / indumentaria ritual indigena",
    summary: [
      "Manto cerimonial feito com penas vermelhas de guara (ibis-escarlate), usado por lideres tupinamba em rituais. E uma das pecas indigenas mais raras do mundo.",
      "O exemplar do Museu Nacional do Rio de Janeiro (destruido no incendio de 2018, mas outros existem na Europa) e simbolo da sofisticacao artistica dos povos originarios e da pilhagem colonial.",
    ],
    keyIdeas: [
      "Arte plumaria: tecnica sofisticada que exige conhecimento da natureza",
      "Funcao ritual: o manto conferia poder e prestigio ao lider",
      "Patrimonio indigena em museus europeus: questao da repatriacao",
    ],
    watchOut: [
      "Dizer que os tupinamba nao tinham producao artistica elaborada (o manto prova o contrario).",
      "Tratar o manto como mero artesanato, ignorando sua funcao ritual e simbolica.",
    ],
    topics: ["arte-brasileira", "pre-historia-brasil", "patrimonio-cultural"],
  },
  {
    id: "coliseu",
    title: "Coliseu ou Anfiteatro Flaviano",
    author: "Arquitetura romana",
    year: "70-80 d.C.",
    discipline: "artes",
    genre: "Arquitetura monumental (Roma Antiga)",
    summary: [
      "O Coliseu de Roma e o maior anfiteatro ja construido, capaz de abrigar cerca de 50 mil espectadores para jogos de gladiadores, caca a animais e espetaculos publicos.",
      "Construido pela dinastia Flavia, representa o poder do Imperio Romano e a engenharia avancada (arcos, concreto, sistema de galerias). Tambem levanta questoes sobre violencia como espetaculo.",
    ],
    keyIdeas: [
      "Anfiteatro: forma eliptica (arena central + arquibancada), diferente do teatro grego (semicirculo)",
      "Engenharia romana: arcos, abobadas, concreto — inovacoes que permitiram escala monumental",
      "Funcao politica: panem et circenses (pao e circo) — entretenimento como controle social",
    ],
    watchOut: [
      "Dizer que o Coliseu e um teatro (e um anfiteatro — diferenca tecnica importante).",
      "Dizer que foi construido por escravos gregos (foi pela dinastia Flavia com trabalho diverso, incluindo escravos judaicos).",
    ],
    topics: ["patrimonio-cultural", "arte-brasileira"],
  },
  // ======================= AUDIOVISUAIS =======================
  {
    id: "guerras-brasil",
    title: "Guerras do Brasil - Episodio 1: as guerras de conquista",
    author: "Luiz Bolognesi (direcao)",
    year: "2018",
    discipline: "historia",
    genre: "Documentario (serie Netflix)",
    summary: [
      "Primeiro episodio da serie documental que reinterpreta a historia do Brasil a partir de seus conflitos. Foca nas guerras de conquista entre europeus e povos indigenas no seculo XVI.",
      "O documentario da voz a historiadores e liderancas indigenas, contrastando a narrativa oficial de 'descobrimento pacifico' com a realidade de violencia, escravizacao e resistencia.",
    ],
    keyIdeas: [
      "Conquista, nao descobrimento: revisao critica da narrativa oficial",
      "Resistencia indigena: os povos originarios nao foram passivos",
      "Multiplas vozes: historiadores, indigenas, fontes primarias",
    ],
    watchOut: [
      "Dizer que o documentario apresenta a colonizacao como pacifica (e o contrario).",
      "Dizer que os indigenas nao resistiram a conquista (houve intensa resistencia).",
    ],
    topics: ["colonizacao", "pre-historia-brasil"],
  },
  {
    id: "falas-terra",
    title: "Falas da Terra",
    author: "Antonia Prado, Felipe Herzog, Daniel Munduruku e outros",
    year: "2021",
    discipline: "historia",
    genre: "Documentario (Globo Filmes)",
    summary: [
      "Documentario que reune depoimentos de liderancas indigenas de diversas etnias sobre suas lutas, culturas e visoes de mundo.",
      "O filme da protagonismo as vozes indigenas, que falam em primeira pessoa sobre territorio, espiritualidade, resistencia e a relacao com a terra.",
    ],
    keyIdeas: [
      "Protagonismo indigena: sao os proprios indigenas que contam suas historias",
      "Diversidade de etnias e culturas indigenas no Brasil",
      "Terra como sujeito, nao como recurso: cosmologia indigena",
    ],
    watchOut: [
      "Tratar os povos indigenas como um grupo homogeneo (ha centenas de etnias distintas).",
      "Dizer que o documentario e narrado por nao-indigenas (as 'falas' sao deles).",
    ],
    topics: ["decolonialidade", "pre-historia-brasil"],
  },
  {
    id: "terraplanismo-tedx",
    title: "Terraplanismo, pos-verdade e as promessas nao cumpridas da modernidade",
    author: "Mariana Alvim",
    year: "2019",
    discipline: "conceitos-de-texto",
    genre: "Palestra TEDx",
    summary: [
      "Palestra que analisa o fenomeno do terraplanismo como sintoma de uma crise de confianca nas instituicoes e na ciencia, ligada ao conceito de pos-verdade.",
      "A palestrante argumenta que a modernidade prometeu progresso, racionalidade e igualdade, mas nao cumpriu plenamente essas promessas, abrindo espaco para teorias conspiratorias e negacionismo.",
    ],
    keyIdeas: [
      "Pos-verdade: emocoes e crencas pessoais pesam mais que fatos objetivos",
      "Terraplanismo como sintoma, nao como causa: desconfianca nas instituicoes",
      "Modernidade: promessas de progresso e racionalidade parcialmente nao cumpridas",
    ],
    watchOut: [
      "Dizer que a palestra defende o terraplanismo (ela o analisa como fenomeno social).",
      "Dizer que a pos-verdade e um problema apenas de pessoas sem instrucao (atinge todos os grupos).",
    ],
    topics: ["interpretacao", "pensamento-critico"],
  },
];

/* ========================================================================== */
/*                   BANCO DE QUESTOES (80 itens: 15+15+10x5)                 */
/* ========================================================================== */

export const QUESTIONS: Question[] = [
  // ======================= FILOSOFIA (15) =======================
  {
    id: "fil-01", discipline: "filosofia", topic: "existencia", type: "A",
    baseText: "Diferentemente de outros seres, o ser humano pergunta pelo sentido da propria existencia: quem sou, o que devo fazer, o que posso esperar. Essa interrogacao acompanha a filosofia desde a Antiguidade e atravessa a vida comum.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Depreende-se do texto que a existencia humana so se torna problema filosofico quando o individuo enfrenta situacoes extremas, como a morte, e nunca no cotidiano.",
    answer: "E",
    explanation: "O texto diz que a interrogacao 'acompanha' a filosofia e 'atravessa a vida comum'. Nao ha restricao a situacoes extremas.",
    traps: ["absoluta"],
    trapExplanation: "'So' e 'nunca' fecham a afirmacao de modo que o texto nao autoriza.",
    difficulty: 1,
  },
  {
    id: "fil-02", discipline: "filosofia", topic: "existencia", type: "A",
    baseText: "Para Jean-Paul Sartre, a existencia precede a essencia: o ser humano primeiro existe, encontra-se no mundo, e so depois se define pelas escolhas que faz.",
    baseSource: "Adaptado de J.-P. Sartre, O existencialismo e um humanismo.",
    statement: "Segundo essa perspectiva, cada ser humano nasce com uma essencia fixa, definida previamente pela natureza, que determina aquilo que ele sera.",
    answer: "E",
    explanation: "Para Sartre, nao ha essencia previa: o ser humano se faz pelas proprias escolhas. A essencia e construida depois da existencia.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item usa o vocabulario do texto (essencia, existencia) para afirmar o oposto: poe a essencia antes da existencia.",
    difficulty: 2,
  },
  {
    id: "fil-03", discipline: "filosofia", topic: "existencia", type: "C",
    baseText: "A consciencia da propria finitude leva o ser humano a interrogar o sentido de suas escolhas: saber que o tempo e limitado torna urgente perguntar o que vale a pena.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Assinale a opcao que interpreta corretamente a relacao estabelecida no texto.",
    options: [
      "A consciencia da finitude e apresentada como algo que motiva a reflexao sobre o sentido das escolhas.",
      "A interrogacao sobre o sentido das escolhas e a causa de o ser humano ser finito.",
      "Somente seres que ignoram a propria morte sao capazes de filosofar.",
      "A finitude impede qualquer reflexao sobre escolhas, pois tudo termina com a morte.",
    ],
    answer: "A",
    explanation: "No texto, a consciencia da finitude (causa) leva a interrogacao sobre o sentido das escolhas (efeito).",
    traps: ["causa-efeito", "absoluta"],
    trapExplanation: "B inverte causa e efeito; C (somente) e D (qualquer) usam absolutos que contradizem o texto.",
    difficulty: 1,
  },
  {
    id: "fil-04", discipline: "filosofia", topic: "pensamento-critico", type: "A",
    baseText: "Pensar criticamente e examinar razoes, identificar pressupostos e avaliar evidencias antes de aceitar uma afirmacao — inclusive as nossas proprias.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "De acordo com essa concepcao, o pensamento critico exige que se rejeite sempre qualquer afirmacao proveniente de uma autoridade.",
    answer: "E",
    explanation: "Pensamento critico e examinar e avaliar, nao rejeitar por principio. Uma afirmacao de autoridade pode ser aceita se bem fundamentada.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Sempre' e 'qualquer' transformam exame em rejeicao automatica, o que e dogmatismo as avessas.",
    difficulty: 1,
  },
  {
    id: "fil-05", discipline: "filosofia", topic: "pensamento-critico", type: "A",
    baseText: "A filosofia nao despreza o senso comum, mas o problematiza: converte certezas cotidianas em perguntas e exige que elas apresentem suas razoes.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Infere-se do texto que a atitude filosofica nao consiste em abandonar o senso comum, mas em transformar certezas cotidianas em objeto de investigacao.",
    answer: "C",
    explanation: "E exatamente a ideia do texto: problematizar nao e desprezar. O senso comum vira ponto de partida da investigacao.",
    traps: ["conceito-invertido"],
    trapExplanation: "A armadilha esta na expectativa do aluno: muitos acham que filosofia despreza o senso comum. O item esta correto justamente por negar isso.",
    difficulty: 1,
  },
  {
    id: "fil-06", discipline: "filosofia", topic: "pensamento-critico", type: "C",
    baseText: "Diante de uma noticia viral, o leitor critico pergunta: quem afirma? Com base em que? Outras fontes confirmam? O numero de compartilhamentos nao responde a nenhuma dessas perguntas.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Com base no texto, assinale a opcao correta.",
    options: [
      "O leitor critico nunca deve compartilhar informacoes, pois nenhuma fonte e confiavel.",
      "Uma noticia e verdadeira sempre que e compartilhada por muitas pessoas.",
      "O leitor critico avalia a origem e as evidencias de uma informacao antes de aceita-la.",
      "O pensamento critico consiste em desconfiar exclusivamente de fontes oficiais.",
    ],
    answer: "C",
    explanation: "As tres perguntas do texto (quem, com base em que, outras fontes) sao criterios de avaliacao de origem e evidencia.",
    traps: ["absoluta"],
    trapExplanation: "A (nunca), B (sempre) e D (exclusivamente) usam absolutos que distorcem a ideia de exame criterioso.",
    difficulty: 1,
  },
  {
    id: "fil-07", discipline: "filosofia", topic: "argumentacao", type: "A",
    baseText: "Todo argumento tem premissas (pontos de partida) e uma conclusao (o que se pretende provar). Se as premissas, caso fossem verdadeiras, garantissem a conclusao, o argumento e valido — mesmo que alguma premissa seja, de fato, falsa.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "De acordo com o texto, um argumento cujas premissas sao todas falsas e necessariamente invalido.",
    answer: "E",
    explanation: "Validade se refere a estrutura: se as premissas garantiriam a conclusao caso fossem verdadeiras. Premissas falsas nao anulam a validade formal.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item confunde validade (forma) com verdade (conteudo), um erro classico de logica que o texto distingue.",
    difficulty: 2,
  },
  {
    id: "fil-08", discipline: "filosofia", topic: "argumentacao", type: "A",
    baseText: "Uma falacia e um raciocinio que parece convincente, mas viola regras logicas. Exemplo classico: Todo politico e corrupto; logo, se e politico, e corrupto.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O raciocinio apresentado como exemplo constitui uma falacia porque generaliza de forma precipitada a partir de uma premissa universal indevida.",
    answer: "C",
    explanation: "A premissa 'todo politico e corrupto' e uma generalizacao apressada (usa 'todo' sem base suficiente). A conclusao segue formalmente, mas a premissa e falaciosa.",
    traps: ["absoluta"],
    trapExplanation: "O candidato pode achar que 'todo' na premissa a torna automaticamente correta por parecer logica; a armadilha e aceitar a universalidade sem questionar.",
    difficulty: 2,
  },
  {
    id: "fil-09", discipline: "filosofia", topic: "apologia", workId: "apologia", type: "A",
    baseText: "Na Apologia, Socrates afirma que, apos a revelacao do oraculo de Delfos, passou a interrogar aqueles que se consideravam sabios — politicos, poetas e artesaos — e descobriu que nenhum deles tinha a sabedoria que pensava ter.",
    baseSource: "Adaptado de Platao, Apologia de Socrates.",
    statement: "Depreende-se do texto que Socrates, apos ouvir o oraculo, passou a considerar-se o mais sabio e deixou de dialogar com outras pessoas.",
    answer: "E",
    explanation: "Socrates ficou perplexo e foi investigar; a investigacao era justamente dialogar. Ele nunca se declarou o mais sabio.",
    traps: ["conceito-invertido", "causa-efeito"],
    trapExplanation: "Inverte o efeito do oraculo: em vez de estimula-lo a investigar, o item diz que ele parou de dialogar.",
    difficulty: 2,
  },
  {
    id: "fil-10", discipline: "filosofia", topic: "apologia", workId: "apologia", type: "C",
    baseText: "Socrates se compara a um moscardo (tavao) que pica um cavalo grande e vagaroso para mante-lo desperto. Para ele, a cidade de Atenas e o cavalo, e sua missao e nao deixar que ela adormeca.",
    baseSource: "Adaptado de Platao, Apologia de Socrates.",
    statement: "A comparacao entre Socrates e o moscardo significa que:",
    options: [
      "Socrates se considerava um incomodo inutil para a democracia ateniense.",
      "A filosofia deveria ser praticada exclusivamente por governantes.",
      "Socrates via seu papel como o de estimular os cidadaos a examinar suas certezas.",
      "A missao de Socrates era destruir as instituicoes de Atenas por considera-las corruptas.",
    ],
    answer: "C",
    explanation: "O moscardo desperta, nao destroi. Socrates via a filosofia como estimulo a reflexao.",
    traps: ["conceito-invertido"],
    trapExplanation: "A (incomodo inutil) e D (destruir) exageram ou distorcem; B troca o sujeito (modelo platonico, nao socratico).",
    difficulty: 1,
  },
  {
    id: "fil-11", discipline: "filosofia", topic: "reducionismo", type: "A",
    baseText: "Explicar o ser humano por um unico fator — apenas genes, apenas economia, apenas cultura — e reducionismo. Cada fator contribui, mas nenhum, sozinho, da conta da complexidade humana.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O texto sustenta que o ser humano pode ser plenamente explicado pela genetica, sendo as demais dimensoes meramente acessorias.",
    answer: "E",
    explanation: "O texto diz exatamente o oposto: nenhum fator, sozinho, da conta. A genetica e um fator, nao a explicacao plena.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Plenamente' e 'meramente acessorias' transformam o texto em reducionismo biologico — exatamente o que ele critica.",
    difficulty: 1,
  },
  {
    id: "fil-12", discipline: "filosofia", topic: "reducionismo", type: "A",
    baseText: "O determinismo economico afirma que a posicao do individuo na estrutura produtiva define tudo o que ele pensa e faz. Essa visao simplifica a relacao entre economia e cultura.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Segundo o texto, o determinismo economico e criticado porque reduz a complexidade humana a um so fator explicativo.",
    answer: "C",
    explanation: "E isso que 'simplifica' significa aqui: fazer da economia a causa unica e reducionismo.",
    traps: ["conceito-invertido"],
    trapExplanation: "Candidatos que confundem 'determinismo' com 'determinacao' podem achar que o texto elogia a abordagem. Mas 'simplifica' e claramente negativo.",
    difficulty: 2,
  },
  {
    id: "fil-13", discipline: "filosofia", topic: "argumentacao", type: "C",
    baseText: "Na falacia ad hominem, em vez de refutar o argumento, ataca-se quem o apresentou. Exemplo: Voce nao pode falar de saude publica porque nem e medico. A fala ignora o merito da proposta.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O raciocinio exemplificado no texto e falacioso porque:",
    options: [
      "Apresenta premissas verdadeiras e conclusao verdadeira, sem erro logico.",
      "Desvia o debate do conteudo do argumento para a pessoa que o apresenta.",
      "Prova que somente medicos podem opinar sobre saude publica.",
      "Generaliza a partir de um unico caso estatistico.",
    ],
    answer: "B",
    explanation: "A ad hominem desvirtua a discussao: ataca a pessoa em vez de avaliar o merito do que ela diz.",
    traps: ["troca-sujeito"],
    trapExplanation: "C repete a falacia como se fosse a resposta correta; A nega que haja erro; D descreve outra falacia.",
    difficulty: 2,
  },
  {
    id: "fil-14", discipline: "filosofia", topic: "apologia", workId: "apologia", type: "A",
    baseText: "Ao final do julgamento, Socrates e condenado a morte. Mesmo diante da sentenca, afirma que uma vida sem exame nao vale a pena ser vivida e recusa renunciar a filosofia para salvar a propria vida.",
    baseSource: "Adaptado de Platao, Apologia de Socrates.",
    statement: "O trecho mostra que Socrates, apos a condenacao, decidiu abandonar a filosofia e negociar com os juizes para obter uma pena mais branda.",
    answer: "E",
    explanation: "E o contrario: Socrates prefere a morte a abandonar a filosofia.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a atitude de Socrates: onde ele e coerente e firme, o item propoe que ele capitulou.",
    difficulty: 1,
  },
  {
    id: "fil-15", discipline: "filosofia", topic: "existencia", type: "A",
    baseText: "Para Hannah Arendt, a condicao humana e marcada pela pluralidade: somos todos humanos, mas nenhum e identico a outro. Essa singularidade e o que torna possivel a acao politica e o dialogo.",
    baseSource: "Adaptado de H. Arendt, A condicao humana.",
    statement: "Segundo Arendt, a acao politica so e possivel porque os seres humanos compartilham uma natureza absolutamente identica entre si.",
    answer: "E",
    explanation: "Arendt diz o oposto: e a pluralidade (diferenca entre os individuos) que possibilita a acao politica.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Absolutamente identica' nega a pluralidade, que e o conceito central do trecho.",
    difficulty: 2,
  },
  // ======================= SOCIOLOGIA (15) =======================
  {
    id: "soc-01", discipline: "sociologia", topic: "cultura", type: "A",
    baseText: "Para a Antropologia, cultura e o conjunto de praticas, simbolos e significados compartilhados por um grupo. Nao se limita a cultura erudita: o modo de cozinhar, dancar e contar historias tambem e cultura.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Depreende-se do texto que, na perspectiva antropologica, apenas sociedades com escrita formal possuem cultura.",
    answer: "E",
    explanation: "O conceito antropologico de cultura e universal: todo grupo humano produz cultura, com ou sem escrita.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Apenas' reduz cultura a um criterio (escrita); o texto diz explicitamente que cozinhar e dancar sao cultura.",
    difficulty: 1,
  },
  {
    id: "soc-02", discipline: "sociologia", topic: "cultura", type: "A",
    baseText: "Etnocentrismo e a tendencia de julgar outras culturas segundo os valores e padroes da propria. Para o etnocentrista, o diferente e atrasado ou inferior.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O etnocentrismo pressupoe que valores e padroes de um grupo sirvam de medida para julgar todos os demais, frequentemente classificando o diferente como inferior.",
    answer: "C",
    explanation: "E exatamente isso: usar o proprio padrao como medida universal e inferiorizar o outro.",
    traps: ["etnocentrismo-relativismo"],
    trapExplanation: "O candidato pode confundir etnocentrismo (julgar pelo proprio padrao) com relativismo (entender o outro pelo padrao dele).",
    difficulty: 1,
  },
  {
    id: "soc-03", discipline: "sociologia", topic: "cultura", type: "C",
    baseText: "Relativismo cultural propoe compreender as praticas de um povo a partir da logica interna daquela cultura, sem usar outra cultura como regua. Isso nao significa aprovar toda pratica; significa entender o contexto.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Assinale a opcao que melhor define relativismo cultural, de acordo com o texto.",
    options: [
      "Aprovar todas as praticas de qualquer cultura, sem nenhum tipo de reflexao etica.",
      "Compreender as praticas de uma cultura a partir de sua propria logica interna, sem usar outra como medida.",
      "Rejeitar qualquer diferenca cultural em nome de valores universais.",
      "Considerar que a cultura europeia deve servir de parametro para as demais.",
    ],
    answer: "B",
    explanation: "O texto distingue compreender (relativismo) de aprovar incondicionalmente. Compreender o contexto e o cerne.",
    traps: ["etnocentrismo-relativismo", "absoluta"],
    trapExplanation: "A exagera relativismo para aprovacao total (caricatura); C e D descrevem etnocentrismo.",
    difficulty: 1,
  },
  {
    id: "soc-04", discipline: "sociologia", topic: "marcadores-sociais", type: "A",
    baseText: "Desigualdades sociais nao operam isoladamente: classe, raca, genero e religiao se articulam. Uma mulher negra e pobre enfrenta opressoes entrecruzadas que nao se reduzem a uma so categoria.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Depreende-se do texto que a discriminacao racial e a unica responsavel pelas desigualdades enfrentadas por mulheres negras e pobres.",
    answer: "E",
    explanation: "O texto fala em opressoes entrecruzadas: classe, raca e genero atuam juntas. Nao ha fator unico.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Unica' reduz a um fator o que o texto descreve como multiplo e articulado.",
    difficulty: 1,
  },
  {
    id: "soc-05", discipline: "sociologia", topic: "marcadores-sociais", type: "C",
    baseText: "O conceito de interseccionalidade destaca que marcadores sociais como genero, raca e classe se cruzam e produzem experiencias de opressao que nao podem ser compreendidas separadamente.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O conceito de interseccionalidade implica que:",
    options: [
      "A opressao se resume a uma unica dimensao — a mais visivel — em cada sociedade.",
      "Raca, genero e classe sao categorias estanques que nunca interagem entre si.",
      "A experiencia de opressao resulta do cruzamento de multiplos marcadores sociais.",
      "Questoes de classe sao sempre mais importantes do que questoes de raca e genero.",
    ],
    answer: "C",
    explanation: "Interseccionalidade = cruzamento. Nenhuma categoria e estanque nem unica.",
    traps: ["absoluta"],
    trapExplanation: "A (unica), B (nunca) e D (sempre) usam absolutos que contradizem o conceito de cruzamento.",
    difficulty: 2,
  },
  {
    id: "soc-06", discipline: "sociologia", topic: "decolonialidade", type: "A",
    baseText: "A colonialidade do saber impoe o conhecimento europeu como universal e legitimo, desqualificando saberes indigenas, africanos e asiaticos como crendices ou folclore.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O texto defende que o conhecimento europeu seja a unica referencia para a producao de saber valido em todo o mundo.",
    answer: "E",
    explanation: "O texto critica a colonialidade do saber, e nao a defende. Desqualificar outros saberes e o problema denunciado.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item apresenta a posicao criticada pelo texto como se fosse a posicao defendida.",
    difficulty: 1,
  },
  {
    id: "soc-07", discipline: "sociologia", topic: "decolonialidade", type: "A",
    baseText: "A pluralidade epistemica reconhece que ha diferentes formas validas de conhecer o mundo. Para autores decoloniais, isso nao significa rejeitar a ciencia moderna, mas situa-la como uma forma de saber entre outras.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "De acordo com o texto, a pluralidade epistemica pressupoe que a ciencia moderna deve ser abandonada e substituida por saberes tradicionais.",
    answer: "E",
    explanation: "O texto diz 'situar como uma forma entre outras', nao 'abandonar'. A ciencia e incluida, nao excluida.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Abandonada e substituida' cria uma exclusividade as avessas que o texto expressamente nega.",
    difficulty: 2,
  },
  {
    id: "soc-08", discipline: "sociologia", topic: "bauman", workId: "bauman-redes", type: "A",
    baseText: "Para Bauman, as redes sociais sao uteis e prazerosas, mas funcionam como armadilha: permitem criar uma zona de conforto em que se ouve apenas o eco da propria voz.",
    baseSource: "Adaptado de entrevista de Z. Bauman ao El Pais (2016).",
    statement: "Para Bauman, as redes sociais sao espacos de dialogo autentico, onde os usuarios sao sempre desafiados por opinioes diferentes das suas.",
    answer: "E",
    explanation: "Bauman diz o contrario: na rede se evita o diferente, e cria-se uma zona de conforto.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a tese de Bauman: troca 'armadilha' e 'zona de conforto' por 'dialogo autentico' e 'desafio'.",
    difficulty: 1,
  },
  {
    id: "soc-09", discipline: "sociologia", topic: "bauman", workId: "bauman-redes", type: "C",
    baseText: "Bauman distingue comunidade e rede: voce pertence a comunidade, mas a rede pertence a voce. Na comunidade, e preciso negociar; na rede, o controle e do individuo.",
    baseSource: "Adaptado de entrevista de Z. Bauman ao El Pais (2016).",
    statement: "Qual opcao reflete corretamente a distincao feita por Bauman?",
    options: [
      "Na comunidade, o individuo controla quem entra e sai; na rede, ele se submete as regras coletivas.",
      "Comunidade e rede sao sinonimos na era digital, pois cumprem a mesma funcao social.",
      "Na comunidade, e preciso conviver e negociar; na rede, o individuo tem controle sobre seus contatos.",
      "As redes sociais substituiram plenamente as comunidades tradicionais, sem nenhuma perda social.",
    ],
    answer: "C",
    explanation: "Bauman diz: comunidade = pertencimento e negociacao; rede = controle individual sobre contatos.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A inverte os conceitos; B iguala o que Bauman diferencia; D usa 'plenamente' e 'sem nenhuma'.",
    difficulty: 2,
  },
  {
    id: "soc-10", discipline: "sociologia", topic: "krenak", workId: "krenak-ideias", type: "A",
    baseText: "Krenak critica a ideia de uma humanidade que se separa da Terra e trata a natureza como recurso a ser explorado. Para povos indigenas, o rio nao e recurso: e parente.",
    baseSource: "Adaptado de A. Krenak, Ideias para adiar o fim do mundo (2019).",
    statement: "Para Krenak, a visao indigena de natureza como parente reforca a separacao entre ser humano e meio ambiente.",
    answer: "E",
    explanation: "E o contrario: natureza como parente nega a separacao. Reforca o vinculo, e nao a distancia.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item usa o conceito correto (natureza como parente) mas inverte a consequencia (reforca separacao x vinculo).",
    difficulty: 1,
  },
  {
    id: "soc-11", discipline: "sociologia", topic: "krenak", workId: "krenak-ideias", type: "A",
    baseText: "Adiar o fim do mundo, para Krenak, e preservar a pluralidade de existencias: poder sempre contar mais uma historia. Quando todos vivem do mesmo modo, o mundo ja acabou.",
    baseSource: "Adaptado de A. Krenak, Ideias para adiar o fim do mundo (2019).",
    statement: "Para Krenak, adiar o fim do mundo implica garantir que todas as sociedades adotem um unico modelo de existencia sustentavel.",
    answer: "E",
    explanation: "E o oposto: adiar o fim do mundo e preservar a diversidade de modos de existir, nao impor um modelo unico.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Unico modelo' contradiz 'pluralidade de existencias' — e exatamente o que Krenak critica.",
    difficulty: 1,
  },
  {
    id: "soc-12", discipline: "sociologia", topic: "lelia-gonzalez", workId: "lelia-amefricanidade", type: "A",
    baseText: "Lelia Gonzalez identifica no Brasil um racismo por denegacao, disfarcado pelo mito da democracia racial. Diferente do racismo aberto (como a segregacao legal nos EUA), o racismo brasileiro se nega como tal.",
    baseSource: "Adaptado de L. Gonzalez, A categoria politico-cultural de amefricanidade (1988).",
    statement: "Lelia Gonzalez afirma que o racismo no Brasil e aberto e institucionalizado por leis de segregacao, tal como foi nos Estados Unidos.",
    answer: "E",
    explanation: "Lelia distingue dois modelos: o racismo aberto e legalizado (EUA) e o racismo por denegacao (Brasil). O brasileiro se disfarca.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item atribui ao Brasil o modelo de segregacao explicita (EUA), quando Lelia diz que aqui o racismo e denegado.",
    difficulty: 2,
  },
  {
    id: "soc-13", discipline: "sociologia", topic: "lelia-gonzalez", workId: "lelia-amefricanidade", type: "C",
    baseText: "Para Lelia Gonzalez, a categoria de amefricanidade valoriza a heranca africana e indigena nas Americas, em oposicao a America Latina centrada na heranca europeia.",
    baseSource: "Adaptado de L. Gonzalez (1988).",
    statement: "A proposta de amefricanidade de Lelia Gonzalez:",
    options: [
      "Busca reforcar a identidade latina/europeia do continente americano.",
      "Propoe o conceito de Amefrica Ladina para valorizar as raizes africanas e indigenas.",
      "Defende que a formacao cultural das Americas e exclusivamente europeia.",
      "Ignora as contribuicoes dos povos originarios e se concentra apenas na heranca africana.",
    ],
    answer: "B",
    explanation: "Lelia propoe Amefrica Ladina justamente para descentrar a Europa e valorizar raizes afro-indigenas.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A e C reforcam eurocentrismo; D usa 'exclusivamente' e 'apenas' para reduzir a amefricanidade.",
    difficulty: 2,
  },
  {
    id: "soc-14", discipline: "sociologia", topic: "urbano-ii", workId: "urbano-clermont", type: "A",
    baseText: "Em 1095, no Concilio de Clermont, foi feita a convocacao para que cristaos do Ocidente partissem rumo a Jerusalem, com a promessa de remissao dos pecados.",
    baseSource: "Adaptado de versoes do Discurso de Clermont (Fulquerio de Chartres).",
    statement: "O discurso de Clermont, que convocou a Primeira Cruzada, foi proferido por Martinho Lutero no contexto da Reforma Protestante.",
    answer: "E",
    explanation: "Quem discursou foi o papa Urbano II, em 1095. Lutero e a Reforma sao do seculo XVI.",
    traps: ["troca-sujeito"],
    trapExplanation: "Troca de sujeito (e de epoca): mantem o evento correto e muda quem o realizou.",
    difficulty: 1,
  },
  {
    id: "soc-15", discipline: "sociologia", topic: "urbano-ii", workId: "urbano-clermont", type: "C",
    baseText: "Nas versoes do discurso de Clermont, os povos que ocupavam Jerusalem sao descritos como raca estranha e barbara, enquanto os cristaos sao chamados a lutar como povo escolhido por Deus.",
    baseSource: "Adaptado de versoes do Discurso de Clermont (1095).",
    statement: "Do ponto de vista sociologico, assinale a opcao correta.",
    options: [
      "O discurso exemplifica o relativismo cultural, ao reconhecer o valor das praticas dos povos do Oriente.",
      "Ao desumanizar o outro e exaltar o proprio grupo, o discurso expressa uma visao etnocentrica que legitima a violencia.",
      "O discurso tinha finalidade exclusivamente economica, sem motivacao religiosa.",
      "O discurso propoe a convivencia pacifica entre cristaos e muculmanos em Jerusalem.",
    ],
    answer: "B",
    explanation: "Exaltar o proprio grupo e desumanizar o outro e etnocentrismo; no discurso, isso serve para justificar a guerra.",
    traps: ["etnocentrismo-relativismo", "absoluta"],
    trapExplanation: "A troca etnocentrismo por relativismo; C usa 'exclusivamente' para apagar a dimensao religiosa explicita.",
    difficulty: 2,
  },
  // ======================= LITERATURA (10) =======================
  {
    id: "lit-01", discipline: "literatura", topic: "generos-literarios", type: "A",
    baseText: "O genero dramatico caracteriza-se pela presenca de dialogos entre personagens, com indicacoes cenicas (rubricas), sendo escrito para representacao em palco. Diferencia-se do genero narrativo por nao depender de um narrador.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "De acordo com o texto, o genero dramatico sempre possui um narrador que conduz a historia, tal como ocorre no genero narrativo.",
    answer: "E",
    explanation: "O texto diz que o dramatico se diferencia do narrativo justamente por nao depender de um narrador.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item atribui ao genero dramatico a caracteristica que o texto aponta como propria do narrativo.",
    difficulty: 1,
  },
  {
    id: "lit-02", discipline: "literatura", topic: "generos-literarios", type: "A",
    baseText: "O Auto da Compadecida, de Ariano Suassuna, retoma a tradicao medieval do auto — peca de fundo religioso ou moralizante — e a funde com o humor popular nordestino, o cordel e o mamulengo.",
    baseSource: "Adaptado de estudos sobre Ariano Suassuna.",
    statement: "O Auto da Compadecida pertence ao genero narrativo realista, sem qualquer elemento fantastico ou religioso.",
    answer: "E",
    explanation: "A peca e um auto (genero dramatico com fundo religioso) e contem elementos fantasticos, como o julgamento divino no terceiro ato.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Sem qualquer' e absoluto; 'narrativo realista' inverte o genero (e dramatico) e ignora o fantastico.",
    difficulty: 1,
  },
  {
    id: "lit-03", discipline: "literatura", topic: "figuras-linguagem", type: "C",
    baseText: "Na frase 'Seus olhos eram dois oceanos de tristeza', o autor emprega uma comparacao implicita, sem conectivo, entre olhos e oceanos para transmitir a intensidade do sentimento.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A figura de linguagem presente na frase e:",
    options: [
      "Metonimia, pois substitui o todo pela parte.",
      "Metafora, pois estabelece uma comparacao implicita sem conectivo.",
      "Hiperbole, pois se trata de um exagero proposital para causar efeito comico.",
      "Ironia, pois diz o contrario do que realmente pretende comunicar.",
    ],
    answer: "B",
    explanation: "Metafora e comparacao implicita (sem 'como', 'tal qual'). O texto-base ja indica isso.",
    traps: ["troca-sujeito"],
    trapExplanation: "A (metonimia), C (hiperbole) e D (ironia) descrevem outras figuras; o candidato pode trocar a definicao.",
    difficulty: 1,
  },
  {
    id: "lit-04", discipline: "literatura", topic: "figuras-linguagem", type: "A",
    baseText: "A antitese consiste na aproximacao de palavras ou ideias de sentido oposto para criar contraste. Ja o paradoxo reune ideias contraditorias que, juntas, fazem sentido.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Antitese e paradoxo sao figuras identicas, pois ambas trabalham exclusivamente com contradicao logica sem que haja diferenca de efeito.",
    answer: "E",
    explanation: "Antitese e contraste entre opostos; paradoxo e contradicao aparente que gera sentido. Nao sao identicas.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Identicas' e 'exclusivamente' nivelam o que o texto diferencia.",
    difficulty: 2,
  },
  {
    id: "lit-05", discipline: "literatura", topic: "poesia-pas", type: "A",
    baseText: "Em Morte e Vida Severina, Joao Cabral de Melo Neto emprega uma linguagem seca e precisa, sem ornamentos, coerente com a aridez do sertao e a dureza da vida do retirante.",
    baseSource: "Adaptado de estudos sobre Joao Cabral de Melo Neto.",
    statement: "A linguagem de Morte e Vida Severina e ornamentada e rebuscada, tipica do parnasianismo, visando demonstrar erudicao formal.",
    answer: "E",
    explanation: "Joao Cabral e conhecido pela linguagem enxuta, objetiva. O texto diz 'seca e precisa, sem ornamentos'.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a caracteristica central da obra (secura -> ornamentacao) e atribui ao poeta um estilo que nao e o dele.",
    difficulty: 1,
  },
  {
    id: "lit-06", discipline: "literatura", topic: "poesia-pas", type: "C",
    baseText: "O titulo Morte e Vida Severina inverte a ordem natural 'vida e morte'. Essa inversao reflete o tema da obra: no sertao nordestino, a morte precede a vida e a acompanha desde o nascimento.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A inversao no titulo da obra tem como principal efeito de sentido:",
    options: [
      "Indicar que a obra celebra a vida no sertao como mais importante que a morte.",
      "Criar uma rima entre 'morte' e 'vida' para efeito sonoro.",
      "Destacar que, naquela realidade, a morte e presenca constante que antecede e permeia a vida.",
      "Sugerir que o poema trata apenas de rituais funebres nordestinos.",
    ],
    answer: "C",
    explanation: "A inversao coloca 'morte' antes de 'vida' para mostrar que, na condicao severina, a morte e onipresente.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A inverte o tom (celebracao); D usa 'apenas' para reduzir a obra a um aspecto.",
    difficulty: 2,
  },
  {
    id: "lit-07", discipline: "literatura", topic: "narrativa-pas", type: "A",
    baseText: "O narrador em primeira pessoa participa da historia como personagem, o que limita o campo de visao ao que ele pode observar, pensar ou sentir. Ja o narrador onisciente, em terceira pessoa, conhece os pensamentos de todos os personagens.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O narrador em primeira pessoa tem acesso irrestrito aos pensamentos de todos os personagens da narrativa.",
    answer: "E",
    explanation: "O narrador em primeira pessoa tem visao limitada. Acesso irrestrito e do narrador onisciente.",
    traps: ["troca-sujeito"],
    trapExplanation: "O item atribui ao narrador em primeira pessoa a caracteristica do narrador onisciente.",
    difficulty: 1,
  },
  {
    id: "lit-08", discipline: "literatura", topic: "narrativa-pas", type: "C",
    baseText: "No Auto da Compadecida, Joao Grilo usa a astucia para sobreviver num mundo de poderosos hipocritas. Pobre e faminto, ele engana padre, bispo e padeiro. No julgamento final, a Compadecida intercede por ele.",
    baseSource: "Adaptado de Ariano Suassuna, Auto da Compadecida (1955).",
    statement: "Joao Grilo pode ser classificado como:",
    options: [
      "Heroi epico, pois luta em batalhas e vence pela forca fisica.",
      "Anti-heroi picaresco, que usa a esperteza para sobreviver num contexto de injustica social.",
      "Vilao da trama, pois seus enganos causam a ruina dos demais personagens.",
      "Personagem plano e estatico, sem qualquer evolucao ao longo da peca.",
    ],
    answer: "B",
    explanation: "Joao Grilo e o picaro classico: esperto, pobre, usa a malandragem para sobreviver — nao e heroi nem vilao.",
    traps: ["conceito-invertido"],
    trapExplanation: "A o trata como heroi epico (forca fisica); C inverte seu papel (vilao); D ignora o arco do julgamento.",
    difficulty: 2,
  },
  {
    id: "lit-09", discipline: "literatura", topic: "figuras-linguagem", type: "A",
    baseText: "A ironia consiste em dizer o contrario do que se pensa, geralmente para criticar ou provocar humor. Na frase 'Que belo aluno: faltou a todas as aulas!', o elogio e fingido.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "No exemplo dado, o falante realmente elogia o aluno por seu desempenho exemplar.",
    answer: "E",
    explanation: "E ironia: 'belo aluno' e dito em sentido contrario. O aluno faltou a todas as aulas — logo, nao e elogio real.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item finge que a ironia e literal. O candidato que nao percebe a ironia pode aceitar o elogio como verdadeiro.",
    difficulty: 1,
  },
  {
    id: "lit-10", discipline: "literatura", topic: "generos-literarios", type: "A",
    baseText: "O genero lirico expressa o mundo interior do eu lirico — emocoes, sentimentos, reflexoes. Diferente da narrativa, que conta uma historia, e do drama, que encena conflitos, a lirica volta-se para a subjetividade.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O genero lirico se caracteriza pela narracao de fatos encadeados em um enredo com comeco, meio e fim.",
    answer: "E",
    explanation: "A descricao do item e do genero narrativo, nao do lirico. O lirico expressa subjetividade, e nao narra enredo.",
    traps: ["troca-sujeito"],
    trapExplanation: "O item atribui ao lirico a definicao de narrativo, trocando o sujeito entre os generos.",
    difficulty: 1,
  },
  // ======================= CONCEITOS DE TEXTO (10) =======================
  {
    id: "txt-01", discipline: "conceitos-de-texto", topic: "interpretacao", type: "A",
    baseText: "Compreender um texto e captar o que ele diz explicitamente. Interpretar e ir alem: fazer inferencias, relacionar com outros conhecimentos e perceber implicitos que o autor nao declarou.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Depreende-se do texto que compreensao e interpretacao sao operacoes identicas, pois ambas se limitam ao que o texto diz explicitamente.",
    answer: "E",
    explanation: "O texto distingue: compreender = explicito; interpretar = ir alem (inferencias, implicitos). Nao sao identicas.",
    traps: ["conceito-invertido"],
    trapExplanation: "'Identicas' e 'se limitam' nivelam o que o texto diferencia. Interpretacao vai alem do explicito.",
    difficulty: 1,
  },
  {
    id: "txt-02", discipline: "conceitos-de-texto", topic: "interpretacao", type: "A",
    baseText: "A ideia central de um texto e a tese ou mensagem principal que o autor sustenta ao longo do desenvolvimento. Ideias secundarias servem de apoio, exemplificacao ou detalhamento da ideia central.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "As ideias secundarias contradizem necessariamente a ideia central, funcionando como contra-argumentos que enfraquecem a tese do autor.",
    answer: "E",
    explanation: "Ideias secundarias apoiam, exemplificam ou detalham a central — nao a contradizem.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Necessariamente' e 'contradizem' invertem a funcao das ideias secundarias (apoio -> oposicao).",
    difficulty: 1,
  },
  {
    id: "txt-03", discipline: "conceitos-de-texto", topic: "coesao-coerencia", type: "C",
    baseText: "Coesao textual refere-se aos mecanismos linguisticos que conectam as partes de um texto: pronomes, conjuncoes, sinonimos e repeticoes. Coerencia e a unidade de sentido: as ideias devem ser compativeis entre si e progredir logicamente.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A principal diferenca entre coesao e coerencia e:",
    options: [
      "Coesao diz respeito a aparencia visual do texto (fonte, margens), e coerencia, ao conteudo.",
      "Coesao refere-se as ligacoes linguisticas entre as partes; coerencia, a unidade logica de sentido.",
      "Coesao e coerencia sao sinonimos usados em contextos diferentes.",
      "Coerencia se aplica apenas a textos literarios; coesao, a textos cientificos.",
    ],
    answer: "B",
    explanation: "Coesao = mecanismos linguisticos de ligacao; coerencia = unidade logica de sentido. Sao complementares, nao sinonimos.",
    traps: ["conceito-invertido"],
    trapExplanation: "A define coesao como estetica visual (errado); C diz que sao sinonimos; D restringe a generos especificos.",
    difficulty: 1,
  },
  {
    id: "txt-04", discipline: "conceitos-de-texto", topic: "coesao-coerencia", type: "A",
    baseText: "O pronome 'isso', em 'O desmatamento cresce. Isso preocupa ambientalistas', retoma a informacao anterior e conecta as duas frases. Esse mecanismo e chamado de referencia anaforica.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "No exemplo, o pronome 'isso' introduz uma informacao nova, sem qualquer relacao com a frase anterior.",
    answer: "E",
    explanation: "'Isso' e anafora: retoma 'o desmatamento cresce'. Nao introduz informacao nova — conecta ao que ja foi dito.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a funcao do pronome: de retomada (anafora) para introducao de informacao nova.",
    difficulty: 1,
  },
  {
    id: "txt-05", discipline: "conceitos-de-texto", topic: "tipologia-textual", type: "A",
    baseText: "A dissertacao argumentativa tem como objetivo defender uma tese com base em argumentos. Diferente da narracao, que conta fatos, e da descricao, que caracteriza seres e ambientes, a dissertacao visa convencer.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A dissertacao argumentativa se caracteriza por contar uma sequencia de fatos com personagens, conflito e desfecho.",
    answer: "E",
    explanation: "Essa e a definicao de narracao, nao de dissertacao. Dissertacao defende uma tese com argumentos.",
    traps: ["troca-sujeito"],
    trapExplanation: "O item atribui a dissertacao a definicao da narracao, trocando a tipologia textual.",
    difficulty: 1,
  },
  {
    id: "txt-06", discipline: "conceitos-de-texto", topic: "tipologia-textual", type: "C",
    baseText: "Uma receita de bolo e um exemplo de texto injuntivo: seu objetivo e instruir o leitor a executar uma acao, usando verbos no imperativo ('misture', 'adicione') e organizando etapas em sequencia.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O texto injuntivo se caracteriza por:",
    options: [
      "Narrar fatos em ordem cronologica, com climax e desfecho.",
      "Descrever objetos e paisagens com riqueza de detalhes sensoriais.",
      "Instruir o leitor a realizar acoes, geralmente com verbos no imperativo.",
      "Defender uma tese com base em dados estatisticos e citacoes de autoridade.",
    ],
    answer: "C",
    explanation: "Texto injuntivo = instrucao / orientacao. Receitas, manuais e tutoriais sao exemplos classicos.",
    traps: ["troca-sujeito"],
    trapExplanation: "A (narracao), B (descricao) e D (dissertacao) descrevem outras tipologias atribuidas ao injuntivo.",
    difficulty: 1,
  },
  {
    id: "txt-07", discipline: "conceitos-de-texto", topic: "intertextualidade", type: "A",
    baseText: "Intertextualidade e o dialogo entre textos. Na parafrase, o autor retoma as ideias de outro texto com palavras diferentes, mantendo o sentido. Na parodia, retoma para subverter, criticar ou fazer humor.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Parafrase e parodia sao formas de intertextualidade, mas enquanto a parafrase mantem o sentido original, a parodia o subverte.",
    answer: "C",
    explanation: "E exatamente a distincao feita pelo texto: parafrase mantem; parodia subverte.",
    traps: ["conceito-invertido"],
    trapExplanation: "A armadilha e para quem troca as definicoes: pode achar que parodia mantem e parafrase subverte.",
    difficulty: 2,
  },
  {
    id: "txt-08", discipline: "conceitos-de-texto", topic: "intertextualidade", type: "A",
    baseText: "Quando Chico Buarque escreve 'Pai, afasta de mim esse calice' na cancao Calice, faz alusao a frase biblica de Jesus no Jardim das Oliveiras. O duplo sentido (calice/cale-se) adiciona uma camada de protesto contra a censura da ditadura.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A intertextualidade em Calice se restringe a citacao literal do texto biblico, sem acrescimo de sentido politico.",
    answer: "E",
    explanation: "Ha alusao (nao citacao literal) e, alem disso, o trocadilho calice/cale-se acrescenta sentido politico de protesto.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Se restringe' e 'sem acrescimo' negam a camada politica que e o ponto central da analise.",
    difficulty: 2,
  },
  {
    id: "txt-09", discipline: "conceitos-de-texto", topic: "coesao-coerencia", type: "A",
    baseText: "A progressao tematica garante que o texto avance, acrescentando informacoes novas ao que ja foi dito. Sem progressao, o texto fica circular — repete ideias sem desenvolve-las.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Um texto coeso e coerente pode repetir indefinidamente as mesmas informacoes sem que isso comprometa a qualidade textual.",
    answer: "E",
    explanation: "Sem progressao tematica, o texto fica circular. A repeticao indefinida compromete a coerencia e a qualidade.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item nega a necessidade de progressao tematica, afirmando que a repeticao e aceitavel.",
    difficulty: 2,
  },
  {
    id: "txt-10", discipline: "conceitos-de-texto", topic: "interpretacao", type: "C",
    baseText: "Pressuposto e uma informacao implicita acionada por uma marca linguistica. Em 'Maria parou de fumar', esta pressuposto que Maria fumava antes. Ja subentendido depende do contexto e da intencao do falante.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Na frase 'Maria parou de fumar', o pressuposto e:",
    options: [
      "Maria nunca fumou.",
      "Maria fuma atualmente.",
      "Maria fumava antes e deixou de fumar.",
      "Alguem pediu para Maria parar de fumar.",
    ],
    answer: "C",
    explanation: "'Parou de' pressupoe que a acao existia antes e cessou. Logo: Maria fumava e deixou de fumar.",
    traps: ["conceito-invertido"],
    trapExplanation: "A (nunca fumou) nega o pressuposto; B (fuma atualmente) inverte o sentido de 'parou'; D e subentendido, nao pressuposto.",
    difficulty: 1,
  },
  // ======================= ARTES (10) =======================
  {
    id: "art-01", discipline: "artes", topic: "arte-brasileira", type: "A",
    baseText: "Aleijadinho (Antonio Francisco Lisboa) e o maior nome do barroco e do rococo em Minas Gerais. Suas esculturas dos Doze Profetas em pedra-sabao, no Santuario de Congonhas, sao patrimonio mundial da UNESCO.",
    baseSource: "Adaptado de estudos sobre arte colonial brasileira.",
    statement: "As esculturas dos Profetas de Congonhas foram feitas por artistas europeus enviados por Portugal e nao possuem qualquer influencia local.",
    answer: "E",
    explanation: "Os Profetas foram esculpidos por Aleijadinho, artista brasileiro nascido em Minas Gerais, com linguagem propria que fundiu barroco, rococo e expressao local.",
    traps: ["troca-sujeito", "absoluta"],
    trapExplanation: "Troca o autor (artistas europeus x Aleijadinho) e usa 'qualquer' para negar a influencia local que e central na obra.",
    difficulty: 1,
  },
  {
    id: "art-02", discipline: "artes", topic: "arte-brasileira", type: "A",
    baseText: "A arte rupestre encontrada em sitios como a Serra da Capivara (PI) representa uma das mais antigas manifestacoes artisticas das Americas, com pinturas que datam de milhares de anos antes da colonizacao europeia.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A arte rupestre no Brasil surgiu apenas apos o contato com os colonizadores europeus no seculo XVI.",
    answer: "E",
    explanation: "A arte rupestre brasileira e pre-colonial, com registros de milhares de anos. Nada tem a ver com o contato europeu.",
    traps: ["causa-efeito", "absoluta"],
    trapExplanation: "'Apenas apos' cria uma falsa causalidade (colonizacao -> arte rupestre) que contradiz a cronologia.",
    difficulty: 1,
  },
  {
    id: "art-03", discipline: "artes", topic: "musica-pas", type: "C",
    baseText: "Villa-Lobos compos as Bachianas Brasileiras, serie de nove suites que fundem a linguagem de Johann Sebastian Bach com melodias e ritmos populares brasileiros. A obra simboliza o nacionalismo musical modernista.",
    baseSource: "Adaptado de estudos sobre Heitor Villa-Lobos.",
    statement: "As Bachianas Brasileiras de Villa-Lobos representam:",
    options: [
      "A rejeicao total de qualquer influencia europeia na musica brasileira.",
      "Uma fusao entre a tradicao musical de Bach e elementos da musica popular brasileira.",
      "Uma copia fiel das composicoes de Bach, sem adaptacao ao contexto brasileiro.",
      "Uma obra de musica popular feita exclusivamente com instrumentos de percussao.",
    ],
    answer: "B",
    explanation: "As Bachianas sao o exemplo maximo de fusao: estrutura bachiana + melodias/ritmos brasileiros.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "A (rejeicao total) e C (copia fiel) sao opostos extremos; D usa 'exclusivamente' e ignora a orquestra.",
    difficulty: 1,
  },
  {
    id: "art-04", discipline: "artes", topic: "musica-pas", type: "A",
    baseText: "Villa-Lobos criou o canto orfeonico, projeto de educacao musical que levou o canto coral as escolas publicas brasileiras nas decadas de 1930 e 1940, durante o governo Vargas.",
    baseSource: "Adaptado de estudos sobre educacao musical no Brasil.",
    statement: "O canto orfeonico foi um projeto educacional idealizado por Mario de Andrade e implantado exclusivamente em escolas particulares de Sao Paulo.",
    answer: "E",
    explanation: "O canto orfeonico foi idealizado por Villa-Lobos (nao Mario de Andrade) e implantado em escolas publicas (nao particulares).",
    traps: ["troca-sujeito", "absoluta"],
    trapExplanation: "Troca o criador do projeto (Villa-Lobos x Mario de Andrade) e usa 'exclusivamente' para mudar o publico-alvo.",
    difficulty: 2,
  },
  {
    id: "art-05", discipline: "artes", topic: "artes-cenicas", type: "A",
    baseText: "O Cinema Novo brasileiro, liderado por cineastas como Glauber Rocha, propunha uma estetica da fome: filmes de baixo orcamento que retratassem a realidade social brasileira sem os padroes hollywoodianos.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A estetica da fome do Cinema Novo defendia que o cinema brasileiro deveria imitar os padroes de producao de Hollywood para alcancar qualidade.",
    answer: "E",
    explanation: "E o oposto: a estetica da fome recusava os padroes hollywoodianos e valorizava a precariedade como linguagem.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a proposta: onde o Cinema Novo se opoe a Hollywood, o item diz que o imitaria.",
    difficulty: 2,
  },
  {
    id: "art-06", discipline: "artes", topic: "artes-cenicas", type: "A",
    baseText: "O Teatro de Arena de Sao Paulo, nos anos 1950-60, levou temas sociais e politicos brasileiros ao palco. Augusto Boal, um de seus diretores, desenvolveu o Teatro do Oprimido, no qual o espectador pode intervir na cena.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O Teatro do Oprimido, de Augusto Boal, buscava que o espectador se tornasse tambem ator, participando ativamente da acao cenica.",
    answer: "C",
    explanation: "No Teatro do Oprimido, o espectador (chamado 'espect-ator') intervem na cena para buscar solucoes para problemas sociais encenados.",
    traps: ["conceito-invertido"],
    trapExplanation: "O candidato pode achar que teatro e sempre passivo para o publico. A armadilha e desconhecer que Boal rompeu essa barreira.",
    difficulty: 2,
  },
  {
    id: "art-07", discipline: "artes", topic: "patrimonio-cultural", type: "C",
    baseText: "Patrimonio cultural imaterial inclui praticas, saberes e celebracoes transmitidos de geracao em geracao: o samba de roda do Reconcavo Baiano, a capoeira, o frevo e o modo de fazer queijo de Minas sao exemplos registrados pelo IPHAN.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O patrimonio cultural imaterial se diferencia do material porque:",
    options: [
      "Refere-se exclusivamente a monumentos e edificacoes historicas.",
      "Inclui praticas, saberes e celebracoes transmitidos entre geracoes.",
      "E reconhecido apenas por organismos internacionais, sem participacao do IPHAN.",
      "Compreende somente obras de arte expostas em museus.",
    ],
    answer: "B",
    explanation: "Imaterial = praticas, saberes, celebracoes (intangivel). Material = edificacoes, objetos (tangivel).",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A e D descrevem patrimonio material; C usa 'apenas' para excluir o IPHAN.",
    difficulty: 1,
  },
  {
    id: "art-08", discipline: "artes", topic: "patrimonio-cultural", type: "A",
    baseText: "O tombamento e o instrumento legal que protege bens culturais materiais no Brasil, impedindo sua demolicao ou descaracterizacao sem autorizacao. E diferente do registro, voltado ao patrimonio imaterial.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O tombamento e o registro sao instrumentos identicos, aplicados indistintamente a qualquer tipo de patrimonio cultural.",
    answer: "E",
    explanation: "O texto distingue: tombamento protege bens materiais; registro protege bens imateriais. Nao sao identicos.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Identicos' e 'indistintamente' apagam a distincao material/imaterial que e o ponto central do texto.",
    difficulty: 1,
  },
  {
    id: "art-09", discipline: "artes", topic: "arte-brasileira", type: "A",
    baseText: "A Semana de Arte Moderna de 1922, realizada no Teatro Municipal de Sao Paulo, e considerada um marco do modernismo brasileiro. Artistas como Anita Malfatti, Di Cavalcanti e Villa-Lobos propunham uma arte nacional, livre dos modelos academicos europeus.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A Semana de Arte Moderna de 1922 defendia a manutencao dos padroes academicos europeus como ideal artistico para o Brasil.",
    answer: "E",
    explanation: "A Semana de 22 rompeu com os padroes academicos europeus. Propunha uma arte brasileira, nacional e inovadora.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte a proposta central do movimento: onde havia ruptura, afirma 'manutencao'.",
    difficulty: 1,
  },
  {
    id: "art-10", discipline: "artes", topic: "arte-brasileira", type: "C",
    baseText: "O barroco brasileiro, especialmente em Minas Gerais, desenvolveu caracteristicas proprias: uso da pedra-sabao, integracao com a paisagem local, expressividade intensa. Aleijadinho e o maior nome desse barroco mineiro.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O barroco mineiro se distingue do barroco europeu porque:",
    options: [
      "Copiava fielmente os modelos italianos, sem adaptacao ao contexto local.",
      "Utilizava exclusivamente materiais importados da Europa.",
      "Desenvolveu linguagem propria, com materiais locais (pedra-sabao) e expressividade adaptada ao contexto brasileiro.",
      "Rejeitava qualquer referencia religiosa, diferente do barroco europeu.",
    ],
    answer: "C",
    explanation: "O barroco mineiro manteve a base barroca (religiosidade, dramatismo) mas adaptou materiais e expressao ao contexto local.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "A (fielmente) e B (exclusivamente) negam a adaptacao local; D (qualquer) ignora que o barroco mineiro e profundamente religioso.",
    difficulty: 2,
  },
  // ======================= GEOGRAFIA (10) =======================
  {
    id: "geo-01", discipline: "geografia", topic: "cartografia", type: "A",
    baseText: "A escala de um mapa indica a relacao entre a distancia no mapa e a distancia real. Uma escala de 1:100.000 significa que 1 cm no mapa corresponde a 100.000 cm (1 km) no terreno.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Um mapa na escala 1:100.000 mostra mais detalhes do que um mapa na escala 1:1.000.000 da mesma area.",
    answer: "C",
    explanation: "Quanto menor o denominador, maior a escala e mais detalhes. 1:100.000 e escala maior que 1:1.000.000.",
    traps: ["causa-efeito"],
    trapExplanation: "Candidatos confundem 'numero maior no denominador' com 'mais detalhe'. A relacao e inversa.",
    difficulty: 1,
  },
  {
    id: "geo-02", discipline: "geografia", topic: "cartografia", type: "C",
    baseText: "As projecoes cartograficas transferem a superficie esferica da Terra para um plano. Toda projecao implica distorcoes: nao e possivel representar com total fidelidade forma, area, distancia e direcao simultaneamente.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Sobre projecoes cartograficas, e correto afirmar que:",
    options: [
      "A projecao de Mercator mantem as areas proporcionais, sendo ideal para comparar tamanhos de paises.",
      "Toda projecao implica algum tipo de distorcao, pois transfere uma esfera para um plano.",
      "A projecao de Peters elimina todas as distorcoes, representando a Terra com total fidelidade.",
      "As projecoes cartograficas sao irrelevantes na era dos GPS e satelites.",
    ],
    answer: "B",
    explanation: "E impossivel representar uma esfera num plano sem distorcoes. Toda projecao distorce algo.",
    traps: ["absoluta"],
    trapExplanation: "A inverte Mercator (mantem formas, nao areas); C usa 'todas' e 'total fidelidade'; D diz 'irrelevantes'.",
    difficulty: 2,
  },
  {
    id: "geo-03", discipline: "geografia", topic: "biomas-cerrado", type: "A",
    baseText: "O Cerrado e o segundo maior bioma do Brasil e abriga as nascentes de importantes bacias hidrograficas (Tocantins, Sao Francisco, Parana). Sua vegetacao e adaptada ao fogo natural e ao solo acido, com raizes profundas.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O Cerrado e um bioma sem importancia hidrica, pois sua vegetacao rasteira nao contribui para a recarga de aquiferos.",
    answer: "E",
    explanation: "O Cerrado e a caixa-d'agua do Brasil: abriga nascentes de grandes rios e as raizes profundas contribuem para a infiltracao e recarga de aquiferos.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Sem importancia' nega a funcao hidrica central do Cerrado. Vegetacao 'rasteira' e simplificacao; ha estratos diversos.",
    difficulty: 1,
  },
  {
    id: "geo-04", discipline: "geografia", topic: "biomas-cerrado", type: "A",
    baseText: "O avanco do agronegocio sobre o Cerrado transformou grandes areas de vegetacao nativa em lavouras de soja e pastagens. Estima-se que mais de 50% da cobertura original ja tenha sido perdida.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O desmatamento do Cerrado e consequencia exclusiva da expansao urbana das capitais do Centro-Oeste.",
    answer: "E",
    explanation: "O texto aponta o agronegocio (soja e pastagens) como principal vetor, nao a expansao urbana. E 'exclusiva' exagera.",
    traps: ["absoluta", "causa-efeito"],
    trapExplanation: "'Exclusiva' reduz a um fator; e a causa principal (agronegocio) e trocada por outra (expansao urbana).",
    difficulty: 1,
  },
  {
    id: "geo-05", discipline: "geografia", topic: "urbanizacao", type: "A",
    baseText: "A urbanizacao brasileira foi acelerada a partir dos anos 1950, impulsionada pela industrializacao e pelo exodo rural. Hoje, mais de 85% da populacao vive em areas urbanas, mas a distribuicao e desigual.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A urbanizacao brasileira ocorreu de forma lenta e gradual, com planejamento adequado, garantindo acesso igualitario a servicos em todas as cidades.",
    answer: "E",
    explanation: "A urbanizacao foi acelerada (nao lenta) e desigual (nao igualitaria). Muitas cidades cresceram sem planejamento.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Lenta', 'adequado' e 'igualitario' invertem as caracteristicas reais. 'Todas' e absoluto.",
    difficulty: 1,
  },
  {
    id: "geo-06", discipline: "geografia", topic: "urbanizacao", type: "C",
    baseText: "A segregacao socioespacial nas grandes cidades brasileiras se manifesta na concentracao de infraestrutura e servicos nas areas centrais e na precariedade das periferias, onde vivem as populacoes de menor renda.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A segregacao socioespacial descrita no texto resulta de:",
    options: [
      "Uma politica deliberada de distribuicao igualitaria de recursos entre centro e periferia.",
      "Desigualdades socioeconomicas que se expressam na organizacao desigual do espaco urbano.",
      "A preferencia espontanea da populacao de baixa renda por areas sem infraestrutura.",
      "Uma caracteristica natural das cidades, sem relacao com fatores economicos ou politicos.",
    ],
    answer: "B",
    explanation: "A segregacao reflete desigualdades socioeconomicas no espaco: quem tem menos renda mora onde ha menos infraestrutura.",
    traps: ["conceito-invertido", "causa-efeito"],
    trapExplanation: "A inverte (igualitaria); C inverte causa e efeito (preferencia x imposicao); D naturaliza o que e social.",
    difficulty: 2,
  },
  {
    id: "geo-07", discipline: "geografia", topic: "questao-ambiental", type: "A",
    baseText: "O efeito estufa e um fenomeno natural que mantem a temperatura da Terra em niveis habitaveis. O problema e a intensificacao desse efeito pela emissao excessiva de gases como CO2 e metano, o que provoca o aquecimento global.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "De acordo com o texto, o efeito estufa e um fenomeno exclusivamente causado pela acao humana e sempre prejudicial a vida na Terra.",
    answer: "E",
    explanation: "O efeito estufa e natural e necessario. O problema e sua intensificacao pela acao humana, nao sua existencia.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Exclusivamente' e 'sempre prejudicial' transformam um fenomeno natural positivo em algo inteiramente negativo.",
    difficulty: 1,
  },
  {
    id: "geo-08", discipline: "geografia", topic: "questao-ambiental", type: "C",
    baseText: "A crise hidrica que atinge diversas regioes do Brasil resulta de fatores combinados: desmatamento de nascentes, poluicao de rios, desperdicio e ma gestao dos recursos hidricos, agravados pelas mudancas climaticas.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A crise hidrica no Brasil:",
    options: [
      "Deve-se exclusivamente a falta de chuvas, sem qualquer relacao com a acao humana.",
      "E um problema restrito a regiao Nordeste, sem relevancia nas demais regioes do pais.",
      "Resulta da combinacao de fatores naturais e humanos, incluindo desmatamento, poluicao e ma gestao.",
      "Foi completamente solucionada pela construcao de grandes represas no seculo XX.",
    ],
    answer: "C",
    explanation: "O texto lista multiplos fatores (desmatamento, poluicao, desperdicio, gestao, clima). Nao ha fator unico.",
    traps: ["absoluta"],
    trapExplanation: "A (exclusivamente), B (restrito) e D (completamente) usam absolutos que contradizem o texto multifatorial.",
    difficulty: 1,
  },
  {
    id: "geo-09", discipline: "geografia", topic: "biomas-cerrado", type: "C",
    baseText: "O Cerrado apresenta vegetacao com troncos retorcidos, cascas grossas e raizes profundas. Essas adaptacoes estao relacionadas ao solo acido, a sazonalidade das chuvas e a ocorrencia natural de queimadas.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "As raizes profundas da vegetacao do Cerrado sao uma adaptacao que permite:",
    options: [
      "Proteger as plantas contra a neve durante o inverno.",
      "Captar agua em camadas mais profundas do solo durante a estacao seca.",
      "Absorver poluentes industriais presentes no ar.",
      "Impedir que o vento derrube as arvores durante furacoes tropicais.",
    ],
    answer: "B",
    explanation: "No Cerrado, a estacao seca dura meses. Raizes profundas captam agua em camadas inferiores do solo.",
    traps: ["causa-efeito"],
    trapExplanation: "As outras opcoes criam relacoes causais inexistentes (neve, poluentes, furacoes) com as raizes profundas.",
    difficulty: 1,
  },
  {
    id: "geo-10", discipline: "geografia", topic: "cartografia", type: "A",
    baseText: "As coordenadas geograficas (latitude e longitude) permitem localizar qualquer ponto da superficie terrestre. A latitude varia de 0 graus (Equador) a 90 graus (polos); a longitude, de 0 graus (Greenwich) a 180 graus.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A latitude e medida a partir do Meridiano de Greenwich, variando de 0 a 180 graus leste ou oeste.",
    answer: "E",
    explanation: "A descricao do item e de longitude, nao de latitude. Latitude e medida a partir do Equador (0 a 90 graus N/S).",
    traps: ["troca-sujeito"],
    trapExplanation: "O item atribui a latitude a definicao de longitude, trocando os conceitos cartograficos.",
    difficulty: 1,
  },
  // ======================= HISTORIA (10) =======================
  {
    id: "his-01", discipline: "historia", topic: "pre-historia-brasil", type: "A",
    baseText: "O Parque Nacional da Serra da Capivara, no Piaui, abriga um dos maiores acervos de arte rupestre das Americas, com pinturas datadas de mais de 25 mil anos, e evidencias de presenca humana muito anterior a chegada dos europeus.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "As pinturas rupestres da Serra da Capivara comprovam que a ocupacao humana no Brasil e anterior a chegada dos colonizadores europeus.",
    answer: "C",
    explanation: "Pinturas de mais de 25 mil anos mostram que havia presenca humana muito antes do seculo XVI.",
    traps: ["causa-efeito"],
    trapExplanation: "A armadilha e para quem acha que arte rupestre nao prova ocupacao humana — mas pinturas feitas por humanos sao prova direta.",
    difficulty: 1,
  },
  {
    id: "his-02", discipline: "historia", topic: "pre-historia-brasil", type: "A",
    baseText: "Antes da colonizacao, o territorio hoje chamado Brasil era habitado por centenas de povos indigenas com linguas, organizacoes sociais e culturas diversas — tupis, jes, aruaques, caraibas, entre outros.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Os povos indigenas que habitavam o territorio brasileiro antes de 1500 formavam uma unica nacao, com lingua e cultura homogeneas.",
    answer: "E",
    explanation: "Havia centenas de povos com grande diversidade linguistica e cultural. 'Unica nacao' e 'homogeneas' sao incorretos.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Unica' e 'homogeneas' negam a diversidade explicitamente descrita no texto.",
    difficulty: 1,
  },
  {
    id: "his-03", discipline: "historia", topic: "colonizacao", type: "A",
    baseText: "O sistema de capitanias hereditarias, implantado por D. Joao III em 1534, dividia o territorio colonial em faixas de terra doadas a capitaes-donatarios, que tinham o dever de coloniza-las as proprias custas.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O sistema de capitanias hereditarias foi bem-sucedido em todo o territorio, garantindo ocupacao uniforme e prospera de norte a sul.",
    answer: "E",
    explanation: "A maioria das capitanias fracassou. Apenas Sao Vicente e Pernambuco tiveram relativo sucesso.",
    traps: ["absoluta"],
    trapExplanation: "'Todo o territorio', 'uniforme' e 'prospera' generalizam de forma que nao corresponde a realidade historica.",
    difficulty: 1,
  },
  {
    id: "his-04", discipline: "historia", topic: "colonizacao", type: "C",
    baseText: "A economia colonial brasileira baseou-se na producao de generos tropicais para exportacao (acucar, tabaco, algodao), utilizando mao de obra escravizada e grandes propriedades monocultoras (latifundio).",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "O modelo economico colonial brasileiro se caracterizava por:",
    options: [
      "Pequenas propriedades policultoras voltadas para o mercado interno.",
      "Latifundio, monocultura de exportacao e trabalho escravizado.",
      "Industrializacao acelerada desde o seculo XVI, com fabricas no Nordeste.",
      "Ausencia completa de comercio exterior, pois toda a producao era consumida internamente.",
    ],
    answer: "B",
    explanation: "Latifundio + monocultura + exportacao + escravidao e o tripe classico da economia colonial.",
    traps: ["conceito-invertido"],
    trapExplanation: "A inverte todas as caracteristicas (pequena, poli, interno); C e D sao anacronismos ou absurdos.",
    difficulty: 1,
  },
  {
    id: "his-05", discipline: "historia", topic: "independencia", type: "A",
    baseText: "A independencia do Brasil, proclamada em 7 de setembro de 1822 por D. Pedro I, nao resultou em ruptura radical com a estrutura social colonial: a escravidao foi mantida, o latifundio continuou e a monarquia substituiu o dominio portugues.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A independencia do Brasil promoveu transformacoes sociais profundas, abolindo imediatamente a escravidao e redistribuindo as terras dos latifundios.",
    answer: "E",
    explanation: "A independencia foi politica, nao social. A escravidao durou ate 1888 e o latifundio se manteve.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item inverte: onde o texto diz 'nao houve ruptura radical', o item afirma 'transformacoes profundas'.",
    difficulty: 1,
  },
  {
    id: "his-06", discipline: "historia", topic: "independencia", type: "C",
    baseText: "O processo de independencia do Brasil foi peculiar: diferente dos vizinhos hispanicos, que se tornaram republicas apos guerras, o Brasil manteve a monarquia e a transicao foi conduzida por um principe da propria familia real portuguesa.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Uma particularidade do processo de independencia do Brasil foi:",
    options: [
      "A instauracao imediata de uma republica democratica, com voto universal.",
      "A manutencao da monarquia e a conducao da independencia por membro da familia real portuguesa.",
      "Uma longa guerra civil que dividiu o pais por mais de duas decadas.",
      "A total ruptura com Portugal, sem qualquer continuidade institucional.",
    ],
    answer: "B",
    explanation: "D. Pedro I, principe portugues, proclamou a independencia e se tornou imperador. Monarquia foi mantida.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A (imediata, universal) e D (total ruptura, sem qualquer) usam absolutos; C contradiz o carater relativamente pacifico.",
    difficulty: 2,
  },
  {
    id: "his-07", discipline: "historia", topic: "escravidao-resistencia", type: "A",
    baseText: "O Quilombo dos Palmares, localizado na Serra da Barriga (atual Alagoas), foi a maior comunidade de resistencia negra no Brasil colonial. Liderado por Zumbi, resistiu por quase um seculo as expedicoes militares enviadas para destrui-lo.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Os escravizados aceitavam passivamente sua condicao, sem qualquer forma de resistencia individual ou coletiva.",
    answer: "E",
    explanation: "Palmares e prova de resistencia coletiva organizada. Houve tambem fugas, revoltas, sabotagens e praticas culturais de resistencia.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation: "'Passivamente' e 'sem qualquer' negam toda a historia de resistencia que o texto exemplifica.",
    difficulty: 1,
  },
  {
    id: "his-08", discipline: "historia", topic: "escravidao-resistencia", type: "C",
    baseText: "A Lei Aurea, assinada pela Princesa Isabel em 13 de maio de 1888, aboliu a escravidao no Brasil. No entanto, nao foi acompanhada de politicas de integracao, educacao ou distribuicao de terras para a populacao recem-liberta.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "Uma consequencia da abolicao sem politicas de integracao foi:",
    options: [
      "A rapida ascensao social da populacao negra, que imediatamente alcancou igualdade economica.",
      "A marginalizacao da populacao negra, que ficou sem terra, sem educacao e sem renda.",
      "A imediata redistribuicao das terras dos antigos senhores para os ex-escravizados.",
      "A eliminacao completa do racismo no Brasil a partir de 1888.",
    ],
    answer: "B",
    explanation: "Sem terra, educacao nem renda, a populacao negra foi marginalizada. As desigualdades raciais persistem como legado.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "A (imediatamente), C (imediata) e D (completa, eliminacao) descrevem cenarios opostos a realidade.",
    difficulty: 2,
  },
  {
    id: "his-09", discipline: "historia", topic: "escravidao-resistencia", type: "A",
    baseText: "O trafico transatlantico de pessoas escravizadas durou mais de tres seculos e trouxe ao Brasil cerca de 4 milhoes de africanos, o maior contingente das Americas. O trafico foi proibido em 1850 pela Lei Eusebio de Queiros.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A Lei Eusebio de Queiros (1850) aboliu a escravidao no Brasil, libertando imediatamente todos os escravizados.",
    answer: "E",
    explanation: "A Lei Eusebio de Queiros proibiu o trafico transatlantico, nao a escravidao. A abolicao so veio em 1888 com a Lei Aurea.",
    traps: ["troca-sujeito"],
    trapExplanation: "Troca o objeto da lei: a Eusebio de Queiros proibiu o trafico; a Lei Aurea aboliu a escravidao.",
    difficulty: 2,
  },
  {
    id: "his-10", discipline: "historia", topic: "colonizacao", type: "A",
    baseText: "A catequizacao dos povos indigenas pelos jesuitas, a partir de 1549, tinha dupla funcao: converter os nativos ao cristianismo e 'civiliza-los' segundo padroes europeus, o que significava abandonar lingua, religiao e costumes proprios.",
    baseSource: "Texto-base elaborado para fins didaticos.",
    statement: "A catequizacao jesuitica respeitava integralmente as culturas indigenas, preservando suas linguas e praticas religiosas originais.",
    answer: "E",
    explanation: "A catequizacao impunha o cristianismo e os padroes europeus. Lingua e costumes proprios eram suprimidos, nao preservados.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation: "'Integralmente' e 'preservando' invertem a realidade: a catequizacao substituia, nao preservava.",
    difficulty: 1,
  },
];

/* ------------------------------- Utilitarios ------------------------------ */

export const topicById = (id: TopicId): Topic => {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) throw new Error(`Topico desconhecido: ${id}`);
  return t;
};

export const workById = (id: WorkId): Work | undefined => WORKS.find((w) => w.id === id);

export const isTopicId = (v: unknown): v is TopicId =>
  typeof v === "string" && TOPICS.some((t) => t.id === v);

export const questionsForWork = (id: WorkId): Question[] => {
  const work = workById(id);
  if (!work) return [];
  return QUESTIONS.filter((q) => q.workId === id || work.topics.includes(q.topic));
};

export const topicsWithContent = (): Topic[] =>
  TOPICS.filter((t) => t.content != null);

export const topicsByDiscipline = (d: Discipline): Topic[] =>
  TOPICS.filter((t) => t.discipline === d);

export const questionsForTopic = (id: TopicId): Question[] =>
  QUESTIONS.filter((q) => q.topic === id);

export const worksForTopic = (id: TopicId): Work[] =>
  WORKS.filter((w) => w.topics.includes(id));
