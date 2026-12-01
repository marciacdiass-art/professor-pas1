/**
 * Conteúdo PAS 1 (UnB/Cebraspe) — Filosofia + Sociologia.
 *
 * Fonte de domínio do app: tópicos da Matriz de Referência (Humanidades, 1ª etapa),
 * obras do subprograma 2026–2028 usadas no app e o banco inicial de 30 questões.
 *
 * ⚠️ Antes de cada ciclo, confira a lista de obras com a Matriz/edital vigente do PAS.
 * Textos-base são paráfrases didáticas curtas (adaptadas), salvo trechos breves entre aspas.
 * Validação automática: `npm run validate:content`.
 */

export type Discipline = "filosofia" | "sociologia";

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
  | "urbano-ii";

/** Armadilhas típicas do Cebraspe trabalhadas pelo banco. */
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
  /** Obra relacionada (para links da página de revisão). */
  workId?: WorkId;
  /** Texto-base curto (2–4 linhas), no estilo PAS. */
  baseText: string;
  /** Referência do texto-base. */
  baseSource: string;
  statement: string;
  /** Conceito correto, explicado de forma cirúrgica. */
  explanation: string;
  /** Armadilha(s) presentes no item. */
  traps: TrapType[];
  /** Como a armadilha opera neste item específico. */
  trapExplanation: string;
  difficulty: 1 | 2 | 3;
  /** true quando a questão foi gerada pelo Claude (não pertence ao banco estático). */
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

export type WorkId = "apologia" | "bauman-redes" | "krenak-ideias" | "lelia-amefricanidade" | "urbano-clermont";

export interface Topic {
  id: TopicId;
  discipline: Discipline;
  label: string;
  description: string;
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
  /** Pegadinhas mais prováveis sobre esta obra. */
  watchOut: string[];
  topics: TopicId[];
}

export const DISCIPLINE_LABEL: Record<Discipline, string> = {
  filosofia: "Filosofia",
  sociologia: "Sociologia",
};

export const TRAP_LABEL: Record<TrapType, { label: string; tip: string }> = {
  absoluta: {
    label: "Palavra absoluta",
    tip: "“Sempre”, “nunca”, “exclusivamente”, “somente”, “qualquer”. Desconfie — mas confira: às vezes o absoluto está correto.",
  },
  "causa-efeito": {
    label: "Causa ↔ efeito invertidos",
    tip: "O item troca o que provoca pelo que é provocado, ou cria causalidade onde só há sucessão.",
  },
  "troca-sujeito": {
    label: "Troca de sujeito",
    tip: "Atribui a ideia ou a ação a outro autor/personagem (ex.: Sócrates × Platão).",
  },
  "conceito-invertido": {
    label: "Conceito invertido",
    tip: "Usa o vocabulário certo para afirmar o contrário do que o autor defende.",
  },
  "etnocentrismo-relativismo": {
    label: "Etnocentrismo × relativismo",
    tip: "Troca um conceito pelo outro: julgar pelo próprio padrão (etnocentrismo) × compreender pelo padrão do outro (relativismo).",
  },
};

export const TOPICS: Topic[] = [
  { id: "existencia", discipline: "filosofia", label: "Existência humana como problema", description: "Sentido, finitude, liberdade e a pergunta “o que é o ser humano?”." },
  { id: "pensamento-critico", discipline: "filosofia", label: "Pensamento crítico", description: "Atitude filosófica, senso comum, exame de razões e evidências." },
  { id: "argumentacao", discipline: "filosofia", label: "Argumentação", description: "Premissas, conclusão, validade × verdade e falácias." },
  { id: "apologia", discipline: "filosofia", label: "Apologia de Sócrates", description: "Platão narra a defesa de Sócrates: oráculo, ignorância sábia, vida examinada." },
  { id: "reducionismo", discipline: "filosofia", label: "Crítica ao reducionismo", description: "Por que explicar o humano por um único fator é insuficiente." },
  { id: "cultura", discipline: "sociologia", label: "Cultura, etnocentrismo e relativismo", description: "Conceito antropológico de cultura e o olhar sobre o outro." },
  { id: "marcadores-sociais", discipline: "sociologia", label: "Marcadores sociais da diferença", description: "Classe, raça, gênero e religião articulados na produção de desigualdades." },
  { id: "decolonialidade", discipline: "sociologia", label: "Decolonialidade", description: "Colonialidade do poder e do saber; pluralidade epistêmica." },
  { id: "bauman", discipline: "sociologia", label: "Bauman — redes sociais", description: "“As redes sociais são uma armadilha”: comunidade × rede, zona de conforto." },
  { id: "krenak", discipline: "sociologia", label: "Krenak — adiar o fim do mundo", description: "Crítica à “humanidade” separada da Terra e à homogeneização." },
  { id: "lelia-gonzalez", discipline: "sociologia", label: "Lélia Gonzalez — amefricanidade", description: "Améfrica Ladina, racismo por denegação, pretuguês." },
  { id: "urbano-ii", discipline: "sociologia", label: "Urbano II — Discurso de Clermont", description: "Convocação da Primeira Cruzada e a construção do “outro” inimigo." },
];

export const WORKS: Work[] = [
  {
    id: "apologia",
    title: "Apologia de Sócrates",
    author: "Platão",
    year: "c. 399–390 a.C.",
    discipline: "filosofia",
    genre: "Diálogo/discurso filosófico",
    summary: [
      "Platão reconstrói a defesa que Sócrates fez diante do tribunal de Atenas, em 399 a.C. Sócrates não deixou nada escrito: o que sabemos dele chega sobretudo por Platão e Xenofonte.",
      "Acusado por Meleto (com Ânito e Lícon) de corromper a juventude e de não reconhecer os deuses da cidade, introduzindo novas divindades, Sócrates explica a origem de sua má fama: o oráculo de Delfos, consultado por Querefonte, disse que ninguém era mais sábio do que ele.",
      "Intrigado, Sócrates interroga políticos, poetas e artesãos e descobre que eles julgam saber o que não sabem. Sua sabedoria consiste em reconhecer a própria ignorância. Ele entende esse exame como uma missão e se compara a um moscardo (tavão) que desperta a cidade.",
      "Condenado à morte, não renuncia à filosofia: “uma vida sem exame não vale a pena ser vivida”.",
    ],
    keyIdeas: [
      "Autor: Platão · Personagem que discursa: Sócrates",
      "Oráculo de Delfos → investigação → “sábio é quem sabe que não sabe”",
      "Filosofia como exame de si e dos outros (missão, moscardo)",
      "Coerência: prefere morrer a deixar de filosofar",
      "Daimon: voz interior que o dissuadia de certas ações",
    ],
    watchOut: [
      "Dizer que Sócrates escreveu a Apologia (foi Platão).",
      "Dizer que Sócrates se declarou detentor de saber completo ou que cobrava como os sofistas.",
      "Inverter a ordem: ele não se achava o mais sábio antes do oráculo; ficou perplexo e foi investigar.",
    ],
    topics: ["apologia", "pensamento-critico", "existencia"],
  },
  {
    id: "bauman-redes",
    title: "“As redes sociais são uma armadilha” (entrevista)",
    author: "Zygmunt Bauman",
    year: "2016",
    discipline: "sociologia",
    genre: "Entrevista (jornal El País)",
    summary: [
      "O sociólogo polonês, conhecido pelo conceito de modernidade/sociedade líquida, analisa a vida nas redes sociais.",
      "Para Bauman, as redes são úteis e prazerosas, mas funcionam como armadilha: nelas é fácil adicionar ou deletar contatos, o que permite evitar o confronto com quem pensa diferente. Cria-se uma zona de conforto em que se ouve apenas o eco da própria voz.",
      "Ele distingue comunidade e rede: você pertence à comunidade, mas a rede pertence a você. Na comunidade, é preciso negociar, conviver com o diferente e desenvolver habilidades sociais; na rede, o controle é do indivíduo.",
    ],
    keyIdeas: [
      "Redes: úteis e prazerosas, MAS armadilha (não é uma celebração)",
      "Comunidade (você pertence a ela) × rede (ela pertence a você)",
      "Zona de conforto, eco da própria voz, fuga do diálogo com o diferente",
      "Laços frágeis e substituíveis — marca da modernidade líquida",
    ],
    watchOut: [
      "Afirmar que Bauman celebra as redes como espaço de diálogo (conceito invertido).",
      "Afirmar que ele propõe abolir a internet ou que toda tecnologia é sempre ruim (absoluto).",
      "Trocar comunidade por rede na frase “a rede pertence a você”.",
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
      "O pensador e líder indígena Ailton Krenak questiona a ideia de uma “humanidade” que se considera separada da Terra e trata rios, montanhas e florestas como recursos.",
      "Essa “humanidade” homogênea, consumidora e urbana exclui outros modos de existir — tratados como “sub-humanidade” — como os de povos indígenas, caiçaras e ribeirinhos, que mantêm vínculos de parentesco com a natureza (o rio Doce, Watu, é chamado de avô).",
      "Para os povos indígenas, o fim do mundo já começou com a colonização. Adiar o fim do mundo é preservar a pluralidade: “poder sempre contar mais uma história”, cantar, dançar, sonhar e “suspender o céu”.",
    ],
    keyIdeas: [
      "Crítica à separação humanidade × natureza",
      "Homogeneização e exclusão de outros modos de vida",
      "Natureza como parente, não como recurso",
      "Adiar o fim do mundo = manter a diversidade de histórias e de existências",
    ],
    watchOut: [
      "Dizer que Krenak defende o progresso como exploração plena da Terra (conceito invertido).",
      "Dizer que ele propõe que todos adotem um único modo de vida (é o contrário: pluralidade).",
    ],
    topics: ["krenak", "decolonialidade", "cultura"],
  },
  {
    id: "lelia-amefricanidade",
    title: "A categoria político-cultural de amefricanidade",
    author: "Lélia Gonzalez",
    year: "1988",
    discipline: "sociologia",
    genre: "Ensaio",
    summary: [
      "A intelectual e militante negra Lélia Gonzalez propõe a categoria de amefricanidade para pensar a formação histórico-cultural das Américas a partir das experiências africanas e indígenas, de resistência, reinterpretação e criação de novas formas culturais.",
      "Critica a ideia de “América Latina” como identidade centrada na herança europeia e propõe “Améfrica Ladina”. Identifica no Brasil um racismo “por denegação”, disfarçado pelo mito da democracia racial, diferente do racismo aberto e segregacionista de países anglo-saxões.",
      "Valoriza a marca africana na língua (o “pretuguês”) e na cultura, articulando raça, gênero e classe.",
    ],
    keyIdeas: [
      "Amefricanidade: categoria político-cultural (não biológica)",
      "Améfrica Ladina × “América Latina” eurocentrada",
      "Racismo por denegação × racismo aberto (segregação explícita)",
      "Pretuguês: presença africana no português do Brasil",
    ],
    watchOut: [
      "Dizer que a amefricanidade é herança apenas biológica.",
      "Dizer que Lélia descreve o racismo brasileiro como aberto e legalizado (isso é o modelo segregacionista).",
      "Dizer que ela reforça a identidade latina/europeia do continente (conceito invertido).",
    ],
    topics: ["lelia-gonzalez", "marcadores-sociais", "decolonialidade"],
  },
  {
    id: "urbano-clermont",
    title: "Discurso no Concílio de Clermont",
    author: "Papa Urbano II",
    year: "1095",
    discipline: "sociologia",
    genre: "Discurso (conhecido por versões de cronistas, como Fulquério de Chartres)",
    summary: [
      "No Concílio de Clermont (França), o papa Urbano II convocou os cristãos do Ocidente a socorrer os cristãos do Oriente, ameaçados pelos turcos, e a marchar rumo a Jerusalém — origem da Primeira Cruzada.",
      "O discurso promete a remissão dos pecados aos que partirem e pede que os cavaleiros parem de lutar entre si para combater o inimigo externo.",
      "As versões conhecidas descrevem os povos do Oriente de modo desumanizador (“raça” estranha, bárbara), construindo um “outro” inimigo e legitimando a guerra — um caso clássico para discutir etnocentrismo e alteridade.",
    ],
    keyIdeas: [
      "1095, Clermont → Primeira Cruzada",
      "Promessa de remissão dos pecados; “Deus o quer”",
      "Construção do outro como bárbaro: etnocentrismo que legitima violência",
      "Motivações entrelaçadas: religiosas, políticas e sociais",
    ],
    watchOut: [
      "Atribuir o discurso a outro sujeito (Lutero, Carlos Magno, um imperador).",
      "Chamar a postura do discurso de relativismo cultural (é etnocentrismo).",
      "Dizer que a motivação era exclusivamente econômica ou exclusivamente religiosa.",
    ],
    topics: ["urbano-ii", "cultura"],
  },
];

/* -------------------------------------------------------------------------- */
/*                         BANCO DE QUESTÕES (30 itens)                        */
/* -------------------------------------------------------------------------- */

export const QUESTIONS: Question[] = [
  /* ------------------------------ FILOSOFIA ------------------------------ */
  {
    id: "fil-01",
    discipline: "filosofia",
    topic: "existencia",
    type: "A",
    baseText:
      "Diferentemente de outros seres, o ser humano pergunta pelo sentido da própria existência: quem sou, o que devo fazer, o que posso esperar. Essa interrogação acompanha a filosofia desde a Antiguidade e atravessa a vida comum.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Depreende-se do texto que a existência humana só se torna problema filosófico quando o indivíduo enfrenta situações extremas, como a morte, e nunca no cotidiano.",
    answer: "E",
    explanation:
      "O texto diz que a interrogação sobre o sentido da existência “acompanha” a filosofia e “atravessa a vida comum”. Não há restrição a situações extremas.",
    traps: ["absoluta"],
    trapExplanation:
      "“Só” e “nunca” fecham a afirmação de modo que o texto não autoriza. O texto aponta continuidade, e não exclusividade.",
    difficulty: 1,
  },
  {
    id: "fil-02",
    discipline: "filosofia",
    topic: "existencia",
    type: "A",
    baseText:
      "Para Jean-Paul Sartre, “a existência precede a essência”: o ser humano primeiro existe, encontra-se no mundo, e só depois se define pelas escolhas que faz.",
    baseSource: "Adaptado de J.-P. Sartre, O existencialismo é um humanismo.",
    statement:
      "Segundo essa perspectiva, cada ser humano nasce com uma essência fixa, definida previamente pela natureza, que determina aquilo que ele será.",
    answer: "E",
    explanation:
      "Para Sartre, não há essência prévia: o ser humano se faz pelas próprias escolhas e é responsável por elas. A essência é construída depois da existência.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "O item usa o vocabulário do texto (essência, existência) para afirmar o oposto: põe a essência antes da existência.",
    difficulty: 2,
  },
  {
    id: "fil-03",
    discipline: "filosofia",
    topic: "existencia",
    type: "C",
    baseText:
      "A consciência da própria finitude leva o ser humano a interrogar o sentido de suas escolhas: saber que o tempo é limitado torna urgente perguntar o que vale a pena.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement: "Assinale a opção que interpreta corretamente a relação estabelecida no texto.",
    options: [
      "A consciência da finitude é apresentada como algo que motiva a reflexão sobre o sentido das escolhas.",
      "A interrogação sobre o sentido das escolhas é a causa de o ser humano ser finito.",
      "Somente seres que ignoram a própria morte são capazes de filosofar.",
      "A finitude impede qualquer reflexão sobre escolhas, pois tudo termina com a morte.",
    ],
    answer: "A",
    explanation:
      "No texto, a consciência da finitude (causa) leva à interrogação sobre o sentido das escolhas (efeito).",
    traps: ["causa-efeito", "absoluta"],
    trapExplanation:
      "A opção B inverte causa e efeito; C (“somente”) e D (“qualquer”) usam absolutos que contradizem o texto.",
    difficulty: 1,
  },
  {
    id: "fil-04",
    discipline: "filosofia",
    topic: "pensamento-critico",
    type: "A",
    baseText:
      "Pensar criticamente é examinar razões, identificar pressupostos e avaliar evidências antes de aceitar uma afirmação — inclusive as nossas próprias.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "De acordo com essa concepção, o pensamento crítico exige que se rejeite sempre qualquer afirmação proveniente de uma autoridade.",
    answer: "E",
    explanation:
      "Pensamento crítico é examinar e avaliar, não rejeitar por princípio. Uma afirmação de autoridade pode ser aceita se bem fundamentada.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation:
      "“Sempre” e “qualquer” transformam exame em rejeição automática, o que é dogmatismo às avessas, e não crítica.",
    difficulty: 1,
  },
  {
    id: "fil-05",
    discipline: "filosofia",
    topic: "pensamento-critico",
    type: "A",
    baseText:
      "A filosofia não despreza o senso comum, mas o problematiza: converte certezas cotidianas em perguntas e exige que elas apresentem suas razões.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Infere-se do texto que a atitude filosófica não consiste em abandonar o senso comum, mas em transformar certezas cotidianas em objeto de investigação.",
    answer: "C",
    explanation:
      "É exatamente a ideia do texto: problematizar não é desprezar. O senso comum vira ponto de partida da investigação.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "A armadilha está na expectativa do aluno: muitos acham que filosofia “despreza” o senso comum. O item está correto justamente por negar isso.",
    difficulty: 1,
  },
  {
    id: "fil-06",
    discipline: "filosofia",
    topic: "pensamento-critico",
    type: "C",
    baseText:
      "Diante de uma notícia viral, o leitor crítico pergunta: quem afirma? Com base em quê? Outras fontes confirmam? O número de compartilhamentos não responde a nenhuma dessas perguntas.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement: "Com base no texto, assinale a opção correta.",
    options: [
      "O leitor crítico nunca deve compartilhar informações, pois nenhuma fonte é confiável.",
      "Uma notícia é verdadeira sempre que é compartilhada por muitas pessoas.",
      "O leitor crítico avalia a origem e as evidências de uma informação antes de aceitá-la.",
      "O pensamento crítico consiste em desconfiar exclusivamente de fontes oficiais.",
    ],
    answer: "C",
    explanation:
      "As três perguntas do texto (quem, com base em quê, outras fontes) são critérios de avaliação de origem e evidência.",
    traps: ["absoluta"],
    trapExplanation:
      "“Nunca”, “nenhuma”, “sempre” e “exclusivamente” aparecem nas opções erradas. A opção B ainda contém o apelo à popularidade, que o texto rejeita.",
    difficulty: 1,
  },
  {
    id: "fil-07",
    discipline: "filosofia",
    topic: "argumentacao",
    type: "A",
    baseText: "Todo mamífero voa. Os cães são mamíferos. Logo, os cães voam.",
    baseSource: "Exemplo clássico de silogismo.",
    statement:
      "O argumento apresentado é logicamente válido, embora sua conclusão seja falsa, o que se explica pelo fato de uma de suas premissas ser falsa.",
    answer: "C",
    explanation:
      "Validade diz respeito à forma: se as premissas fossem verdadeiras, a conclusão seria necessariamente verdadeira. A forma é válida; a primeira premissa é falsa, e por isso a conclusão é falsa.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "A banca explora a confusão entre validade (forma) e verdade (conteúdo). Quem acha que “válido = verdadeiro” marca Errado.",
    difficulty: 2,
  },
  {
    id: "fil-08",
    discipline: "filosofia",
    topic: "argumentacao",
    type: "A",
    baseText: "— Sua tese sobre o meio ambiente não vale nada. Afinal, você nem terminou a faculdade.",
    baseSource: "Diálogo elaborado para fins didáticos.",
    statement:
      "A fala ilustra a falácia do espantalho, pois distorce a tese do interlocutor para refutá-la com mais facilidade.",
    answer: "E",
    explanation:
      "É um argumento ad hominem: ataca a pessoa (sua formação), e não a tese. O espantalho deformaria o conteúdo da tese, o que não ocorre.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "O item troca o nome da falácia e apresenta uma definição correta de espantalho, mas aplicada ao caso errado.",
    difficulty: 2,
  },
  {
    id: "fil-09",
    discipline: "filosofia",
    topic: "argumentacao",
    type: "C",
    baseText:
      "Desde que comecei a usar este boné, meu time não perdeu mais nenhuma partida. Portanto, o boné é a causa das vitórias.",
    baseSource: "Exemplo elaborado para fins didáticos.",
    statement: "O raciocínio apresentado caracteriza",
    options: [
      "apelo à autoridade, pois se apoia na opinião de um especialista.",
      "falsa causa (post hoc), pois toma uma sucessão temporal como relação causal.",
      "argumento dedutivo válido, pois a conclusão decorre necessariamente das premissas.",
      "argumento ad hominem, pois ataca o adversário em vez de seus argumentos.",
    ],
    answer: "B",
    explanation:
      "“Depois disso, logo por causa disso” (post hoc ergo propter hoc): o fato de algo vir antes não prova que causou o que veio depois.",
    traps: ["causa-efeito"],
    trapExplanation:
      "Este é o modelo de toda armadilha de causalidade: sucessão ou correlação apresentada como causa.",
    difficulty: 1,
  },
  {
    id: "fil-10",
    discipline: "filosofia",
    topic: "apologia",
    workId: "apologia",
    type: "A",
    baseText:
      "Na Apologia, Sócrates relata que o oráculo de Delfos, consultado por Querefonte, declarou que ninguém era mais sábio do que ele.",
    baseSource: "Adaptado de Platão, Apologia de Sócrates.",
    statement:
      "A Apologia de Sócrates foi escrita pelo próprio Sócrates, que registrou por escrito a defesa que apresentou diante do tribunal ateniense.",
    answer: "E",
    explanation:
      "Sócrates não deixou obra escrita. A Apologia é de Platão, discípulo que reconstrói a defesa do mestre.",
    traps: ["troca-sujeito"],
    trapExplanation:
      "Troca de sujeito: o personagem que fala (Sócrates) é apresentado como autor do texto (Platão).",
    difficulty: 1,
  },
  {
    id: "fil-11",
    discipline: "filosofia",
    topic: "apologia",
    workId: "apologia",
    type: "A",
    baseText:
      "Platão apresenta Sócrates diante de mais de quinhentos juízes, respondendo às acusações de Meleto de corromper a juventude e de não reconhecer os deuses da cidade.",
    baseSource: "Adaptado de Platão, Apologia de Sócrates.",
    statement:
      "Embora a obra seja de autoria de Platão, a personagem que discursa em defesa própria perante os juízes atenienses é Sócrates.",
    answer: "C",
    explanation: "Autor: Platão. Personagem que discursa em defesa própria: Sócrates. O item distingue corretamente os dois.",
    traps: ["troca-sujeito"],
    trapExplanation:
      "O item testa a mesma confusão de sujeito, mas na direção correta. Quem decorou “Platão ≠ Sócrates” sem entender pode errar por desconfiança.",
    difficulty: 1,
  },
  {
    id: "fil-12",
    discipline: "filosofia",
    topic: "reducionismo",
    type: "C",
    baseText:
      "Afirmar que “o ser humano não passa de um animal em busca de prazer” ou que “somos apenas consumidores” são exemplos de visões reducionistas da existência humana.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement: "Assinale a opção que expressa uma crítica filosófica coerente a essas visões.",
    options: [
      "Elas estão corretas, pois toda explicação científica precisa reduzir o ser humano a um único fator.",
      "Elas são falsas porque o ser humano não possui nenhuma dimensão biológica ou econômica.",
      "A crítica ao reducionismo implica negar todas as contribuições da biologia e da economia.",
      "Elas são insuficientes por ignorarem dimensões como a linguagem, a cultura, a liberdade e a reflexão sobre valores.",
    ],
    answer: "D",
    explanation:
      "Criticar o reducionismo não é negar a biologia ou a economia, e sim recusar que um único fator explique toda a realidade humana.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation:
      "As opções B e C exageram a crítica (“nenhuma”, “todas”), caindo em outro reducionismo. A opção A inverte o conceito.",
    difficulty: 2,
  },
  {
    id: "fil-13",
    discipline: "filosofia",
    topic: "apologia",
    workId: "apologia",
    type: "C",
    baseText:
      "Diante da possibilidade de ser absolvido caso deixasse de filosofar, Sócrates responde que continuaria a examinar a si mesmo e aos outros, pois “uma vida sem exame não vale a pena ser vivida”.",
    baseSource: "Adaptado de Platão, Apologia de Sócrates.",
    statement: "Com base no texto, assinale a opção correta.",
    options: [
      "O exame constante de si e dos outros é apresentado como condição de uma vida digna de ser vivida.",
      "Sócrates aceitaria parar de filosofar em troca da absolvição, pois valorizava acima de tudo a própria vida.",
      "Sócrates afirmava possuir um saber completo sobre a virtude e, por isso, ensinava em troca de pagamento, como os sofistas.",
      "A frase defende que apenas os juízes de Atenas têm o direito de examinar a vida dos cidadãos.",
    ],
    answer: "A",
    explanation:
      "Para Sócrates, a filosofia (exame) dá valor à vida; por isso ele prefere a morte a abandoná-la.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation:
      "A opção B inverte a decisão de Sócrates; C atribui a ele o que criticava (sofistas, saber completo); D usa “apenas”.",
    difficulty: 2,
  },
  {
    id: "fil-14",
    discipline: "filosofia",
    topic: "apologia",
    workId: "apologia",
    type: "A",
    baseText:
      "Sócrates afirma que foi dado à cidade como um moscardo a um cavalo grande e preguiçoso: sua tarefa é despertá-la, persuadindo e repreendendo cada um sem cessar.",
    baseSource: "Adaptado de Platão, Apologia de Sócrates.",
    statement:
      "Na Apologia, Sócrates compreende o exame dos concidadãos como uma missão e afirma que não abandonaria a filosofia nem mesmo diante da ameaça de morte.",
    answer: "C",
    explanation:
      "A imagem do moscardo e a recusa em deixar de filosofar mostram a filosofia como missão, assumida até as últimas consequências.",
    traps: ["absoluta"],
    trapExplanation:
      "“Nem mesmo diante da morte” soa extremo, mas está correto. Palavra forte não é sinônimo de item errado; confira no texto.",
    difficulty: 2,
  },
  {
    id: "fil-15",
    discipline: "filosofia",
    topic: "reducionismo",
    type: "A",
    baseText:
      "Explicar o comportamento humano apenas pelos genes, apenas pelo mercado ou apenas pelo cérebro é reduzir uma realidade complexa a uma única dimensão.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Conforme o texto, o comportamento humano é determinado exclusivamente por fatores biológicos, sendo a cultura mero reflexo dos genes.",
    answer: "E",
    explanation:
      "O texto critica justamente explicações de fator único. Afirmar a determinação exclusivamente biológica é o reducionismo que ele condena.",
    traps: ["absoluta", "conceito-invertido"],
    trapExplanation:
      "O item transforma a crítica ao reducionismo em defesa dele, reforçada pelo absoluto “exclusivamente”.",
    difficulty: 1,
  },

  /* ------------------------------ SOCIOLOGIA ----------------------------- */
  {
    id: "soc-01",
    discipline: "sociologia",
    topic: "cultura",
    type: "A",
    baseText:
      "Ao visitar outro país, um turista declarou que os hábitos alimentares locais eram “primitivos” e “atrasados”, por serem diferentes dos de sua terra natal.",
    baseSource: "Situação elaborada para fins didáticos.",
    statement:
      "A postura do turista exemplifica o relativismo cultural, pois ele avalia a cultura alheia com base em seus próprios critérios.",
    answer: "E",
    explanation:
      "Julgar outra cultura pelos padrões da própria e classificá-la como inferior é etnocentrismo. O relativismo busca compreender a prática no contexto de quem a vive.",
    traps: ["etnocentrismo-relativismo"],
    trapExplanation:
      "A descrição (“avalia com base em seus próprios critérios”) é de etnocentrismo, mas o item dá a ela o nome de relativismo.",
    difficulty: 1,
  },
  {
    id: "soc-02",
    discipline: "sociologia",
    topic: "cultura",
    type: "A",
    baseText:
      "O relativismo cultural propõe compreender cada prática no interior do sistema de significados da cultura que a produziu, evitando hierarquizar culturas como superiores ou inferiores.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Como postura metodológica, o relativismo cultural procura compreender práticas a partir dos significados que elas têm para o próprio grupo, suspendendo julgamentos baseados nos valores do observador.",
    answer: "C",
    explanation:
      "Definição correta: compreender “de dentro” e suspender o julgamento etnocêntrico (o que não significa aceitar qualquer violação de direitos).",
    traps: ["etnocentrismo-relativismo"],
    trapExplanation:
      "Item correto que exige distinguir bem os dois conceitos. Quem os confunde tende a errar por desconfiança.",
    difficulty: 1,
  },
  {
    id: "soc-03",
    discipline: "sociologia",
    topic: "cultura",
    type: "C",
    baseText:
      "Em sentido antropológico, cultura é o conjunto de modos de vida, crenças, técnicas, valores e símbolos aprendidos e partilhados por um grupo.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement: "De acordo com esse conceito, assinale a opção correta.",
    options: [
      "Cultura refere-se exclusivamente às manifestações artísticas eruditas, como ópera e literatura clássica.",
      "Há povos sem cultura, pois nem todos desenvolveram a escrita.",
      "Cultura é transmitida biologicamente, pela herança genética.",
      "Todo grupo humano produz cultura, que é aprendida socialmente e transmitida entre gerações.",
    ],
    answer: "D",
    explanation: "Se cultura é o modo de vida aprendido e partilhado, todo grupo humano tem cultura, e ela é transmitida socialmente.",
    traps: ["conceito-invertido", "absoluta", "etnocentrismo-relativismo"],
    trapExplanation:
      "A opção A confunde cultura com “alta cultura” (“exclusivamente”); B é etnocêntrica; C troca aprendizagem social por herança biológica.",
    difficulty: 1,
  },
  {
    id: "soc-04",
    discipline: "sociologia",
    topic: "marcadores-sociais",
    type: "A",
    baseText:
      "Marcadores sociais da diferença, como classe, raça, gênero e religião, articulam-se e convertem diferenças em hierarquias, produzindo posições desiguais de acesso a direitos e oportunidades.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Conforme o texto, as desigualdades de renda são a causa da existência das diferenças de gênero e de raça, que deixariam de existir com a distribuição igualitária da riqueza.",
    answer: "E",
    explanation:
      "O texto diz o inverso: os marcadores convertem diferenças em hierarquias e produzem desigualdades. Além disso, raça e gênero não se reduzem à classe.",
    traps: ["causa-efeito"],
    trapExplanation:
      "Inversão de causa e efeito (desigualdade → diferença) somada a uma redução de todos os marcadores à classe.",
    difficulty: 2,
  },
  {
    id: "soc-05",
    discipline: "sociologia",
    topic: "marcadores-sociais",
    type: "A",
    baseText:
      "Uma mulher negra e pobre pode enfrentar barreiras que não são vividas nem por mulheres brancas pobres nem por homens negros de classe média.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Depreende-se do texto que os marcadores sociais atuam de forma articulada, de modo que essa experiência não pode ser compreendida considerando-se isoladamente apenas um deles.",
    answer: "C",
    explanation:
      "É a ideia de interseccionalidade: gênero, raça e classe se combinam e produzem experiências específicas.",
    traps: ["absoluta"],
    trapExplanation:
      "O “não pode… apenas” parece absoluto demais, mas é precisamente o que o texto sustenta. Avalie o conteúdo, não só a palavra.",
    difficulty: 2,
  },
  {
    id: "soc-06",
    discipline: "sociologia",
    topic: "decolonialidade",
    type: "A",
    baseText:
      "O pensamento decolonial sustenta que, mesmo após o fim das administrações coloniais, persiste uma colonialidade do poder e do saber, que hierarquiza povos e conhecimentos tomando a Europa como padrão.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement:
      "Segundo essa perspectiva, a colonialidade pode persistir mesmo após as independências políticas, manifestando-se, por exemplo, na desvalorização de saberes não europeus.",
    answer: "C",
    explanation:
      "Colonialismo (domínio político-administrativo) terminou em grande parte; a colonialidade (padrão de poder e saber) persiste. O item explora exatamente essa diferença.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "A confusão entre colonialismo (que acabou com as independências) e colonialidade (que persiste) leva muitos a marcar Errado.",
    difficulty: 2,
  },
  {
    id: "soc-07",
    discipline: "sociologia",
    topic: "decolonialidade",
    type: "C",
    baseText:
      "Pensadores decoloniais propõem questionar a ideia de que a Europa seria o ponto de chegada universal da civilização e reconhecer a pluralidade de saberes produzidos por diferentes povos.",
    baseSource: "Texto-base elaborado para fins didáticos.",
    statement: "Assinale a opção que corresponde à proposta descrita.",
    options: [
      "Tratar os saberes indígenas e afrodiaspóricos como meras crenças, inferiores à ciência europeia.",
      "Valorizar a pluralidade de saberes e questionar a ideia de que a Europa seria o padrão universal de civilização.",
      "Rejeitar qualquer conhecimento produzido na Europa, pois todo saber europeu é necessariamente falso.",
      "Defender que os povos colonizados assimilem os valores do colonizador para alcançar o progresso.",
    ],
    answer: "B",
    explanation:
      "A decolonialidade não inverte a hierarquia; ela recusa hierarquizar saberes e valoriza a pluralidade.",
    traps: ["etnocentrismo-relativismo", "absoluta"],
    trapExplanation:
      "As opções A e D são eurocêntricas (etnocentrismo); C cria um absoluto (“qualquer”, “todo”) que a proposta não defende.",
    difficulty: 2,
  },
  {
    id: "soc-08",
    discipline: "sociologia",
    topic: "bauman",
    workId: "bauman-redes",
    type: "A",
    baseText:
      "Em entrevista, Zygmunt Bauman afirmou que as redes sociais “são muito úteis” e “oferecem serviços muito prazerosos”, “mas são uma armadilha”: nelas é fácil adicionar ou deletar contatos e evitar quem pensa diferente.",
    baseSource: "Adaptado de entrevista de Z. Bauman ao El País (2016).",
    statement:
      "Bauman celebra as redes sociais como espaço privilegiado de diálogo entre diferentes, capaz de substituir com vantagens os vínculos comunitários.",
    answer: "E",
    explanation:
      "Para Bauman, as redes permitem evitar o confronto com o diferente e criam zonas de conforto. Por isso são uma armadilha, e não um espaço de diálogo.",
    traps: ["conceito-invertido"],
    trapExplanation:
      "Conceito invertido clássico: reconhecer a utilidade das redes não é celebrá-las. O item ignora o “mas” da frase.",
    difficulty: 1,
  },
  {
    id: "soc-09",
    discipline: "sociologia",
    topic: "bauman",
    workId: "bauman-redes",
    type: "C",
    baseText:
      "Para Bauman, a diferença entre comunidade e rede é que você pertence à comunidade, mas a rede pertence a você: é possível adicionar e excluir amigos, controlar com quem se relacionar.",
    baseSource: "Adaptado de entrevista de Z. Bauman ao El País (2016).",
    statement: "Com base no texto, assinale a opção correta.",
    options: [
      "Na comunidade, o indivíduo pertence ao grupo; na rede, é o indivíduo quem a controla, podendo desfazer vínculos quando quiser.",
      "A rede exige mais habilidades sociais que a comunidade, porque obriga ao convívio com o diferente.",
      "Comunidade e rede são, para Bauman, sinônimos, já que ambas criam laços sólidos e duradouros.",
      "Bauman defende abolir a internet, pois toda tecnologia é sempre prejudicial à vida social.",
    ],
    answer: "A",
    explanation:
      "Pertencer (comunidade) × possuir/controlar (rede). Por isso a rede dispensa as habilidades de convivência que a comunidade exige.",
    traps: ["conceito-invertido", "absoluta"],
    trapExplanation:
      "A opção B atribui à rede o que é da comunidade (inversão); D usa “abolir”, “toda” e “sempre”.",
    difficulty: 2,
  },
  {
    id: "soc-10",
    discipline: "sociologia",
    topic: "krenak",
    workId: "krenak-ideias",
    type: "A",
    baseText:
      "Em Ideias para adiar o fim do mundo, Ailton Krenak questiona a ideia de uma “humanidade” separada da Terra, que trata rios, montanhas e florestas como recursos à disposição.",
    baseSource: "Adaptado de A. Krenak, Ideias para adiar o fim do mundo (2019).",
    statement:
      "Krenak defende que o progresso consiste em separar a humanidade da natureza, transformando a Terra em recurso a ser plenamente explorado.",
    answer: "E",
    explanation:
      "Krenak critica justamente essa separação. Para ele, rios e montanhas são parentes, e a lógica do recurso ameaça a vida.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item apresenta como tese do autor aquilo que ele critica.",
    difficulty: 1,
  },
  {
    id: "soc-11",
    discipline: "sociologia",
    topic: "krenak",
    workId: "krenak-ideias",
    type: "A",
    baseText:
      "Krenak observa que a ideia de humanidade homogênea, consumidora e desconectada da Terra deixa à margem outros modos de existir, como os de povos indígenas, caiçaras e ribeirinhos.",
    baseSource: "Adaptado de A. Krenak, Ideias para adiar o fim do mundo (2019).",
    statement:
      "Para Krenak, adiar o fim do mundo significa preservar a pluralidade de modos de existência, de modo a poder sempre contar mais uma história.",
    answer: "C",
    explanation:
      "Krenak afirma que sua provocação sobre adiar o fim do mundo é “exatamente sempre poder contar mais uma história”, ou seja, manter a diversidade diante da homogeneização.",
    traps: ["absoluta"],
    trapExplanation:
      "Aqui o “sempre” pertence ao próprio autor. Palavras absolutas indicam risco, não erro automático.",
    difficulty: 2,
  },
  {
    id: "soc-12",
    discipline: "sociologia",
    topic: "lelia-gonzalez",
    workId: "lelia-amefricanidade",
    type: "A",
    baseText:
      "Lélia Gonzalez propõe a categoria de amefricanidade para nomear a experiência histórica dos povos negros e indígenas nas Américas, marcada pela resistência e pela criação cultural.",
    baseSource: "Adaptado de L. Gonzalez, A categoria político-cultural de amefricanidade (1988).",
    statement:
      "Ao propor a expressão “Améfrica Ladina”, a autora reforça a ideia de que a identidade do continente deve ser definida pela herança latina europeia.",
    answer: "E",
    explanation:
      "“Améfrica Ladina” desloca o centro da identidade continental para as heranças africanas e indígenas, criticando a visão eurocentrada de “América Latina”.",
    traps: ["conceito-invertido"],
    trapExplanation: "O item usa o termo criado pela autora para defender exatamente o eurocentrismo que ela critica.",
    difficulty: 2,
  },
  {
    id: "soc-13",
    discipline: "sociologia",
    topic: "lelia-gonzalez",
    workId: "lelia-amefricanidade",
    type: "C",
    baseText:
      "Lélia Gonzalez distingue o racismo aberto, típico de sociedades com segregação explícita, do racismo por denegação, que se esconde sob o discurso de igualdade e mistura entre as raças.",
    baseSource: "Adaptado de L. Gonzalez, A categoria político-cultural de amefricanidade (1988).",
    statement: "Com base no texto e na obra de Lélia Gonzalez, assinale a opção correta.",
    options: [
      "Para a autora, o racismo no Brasil é aberto e legalmente institucionalizado, como no regime segregacionista dos Estados Unidos.",
      "A amefricanidade designa apenas a herança biológica africana, sem relação com cultura ou política.",
      "A autora identifica no Brasil um racismo por denegação, disfarçado pelo mito da democracia racial, e valoriza a contribuição africana na cultura, como no “pretuguês”.",
      "Lélia Gonzalez defende o embranquecimento cultural como forma de integração nacional.",
    ],
    answer: "C",
    explanation:
      "Brasil: racismo por denegação (mito da democracia racial). Amefricanidade é categoria político-cultural, e o “pretuguês” marca a presença africana na língua.",
    traps: ["troca-sujeito", "conceito-invertido"],
    trapExplanation:
      "A opção A transfere ao Brasil o modelo de racismo aberto (troca do caso analisado); B e D invertem o conceito.",
    difficulty: 3,
  },
  {
    id: "soc-14",
    discipline: "sociologia",
    topic: "urbano-ii",
    workId: "urbano-clermont",
    type: "A",
    baseText:
      "Em 1095, no Concílio de Clermont, foi feita a convocação para que cristãos do Ocidente partissem em auxílio aos cristãos do Oriente e rumo a Jerusalém, com a promessa de remissão dos pecados.",
    baseSource: "Adaptado de versões do Discurso de Clermont (Fulquério de Chartres).",
    statement:
      "O discurso de Clermont, que convocou a Primeira Cruzada, foi proferido por Martinho Lutero no contexto da Reforma Protestante.",
    answer: "E",
    explanation:
      "Quem discursou foi o papa Urbano II, em 1095. Lutero e a Reforma são do século XVI.",
    traps: ["troca-sujeito"],
    trapExplanation: "Troca de sujeito (e de época): mantém o evento correto e muda quem o realizou.",
    difficulty: 1,
  },
  {
    id: "soc-15",
    discipline: "sociologia",
    topic: "urbano-ii",
    workId: "urbano-clermont",
    type: "C",
    baseText:
      "Nas versões do discurso de Clermont, os povos que ocupavam Jerusalém são descritos como “raça estranha” e bárbara, enquanto os cristãos são chamados a lutar como povo escolhido por Deus.",
    baseSource: "Adaptado de versões do Discurso de Clermont (1095).",
    statement: "Do ponto de vista sociológico, assinale a opção correta.",
    options: [
      "O discurso exemplifica o relativismo cultural, ao reconhecer o valor das práticas dos povos do Oriente.",
      "Ao desumanizar o outro e exaltar o próprio grupo, o discurso expressa uma visão etnocêntrica que legitima a violência.",
      "O discurso tinha finalidade exclusivamente econômica, sem motivação religiosa.",
      "O discurso propõe a convivência pacífica entre cristãos e muçulmanos em Jerusalém.",
    ],
    answer: "B",
    explanation:
      "Exaltar o próprio grupo e desumanizar o outro é etnocentrismo; no discurso, isso serve para justificar a guerra.",
    traps: ["etnocentrismo-relativismo", "absoluta"],
    trapExplanation:
      "A opção A troca etnocentrismo por relativismo; C usa “exclusivamente” para apagar a dimensão religiosa explícita.",
    difficulty: 2,
  },
];

/* ------------------------------- Utilitários ------------------------------ */

export const topicById = (id: TopicId): Topic => {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) throw new Error(`Tópico desconhecido: ${id}`);
  return t;
};

export const workById = (id: WorkId): Work | undefined => WORKS.find((w) => w.id === id);

export const isTopicId = (v: unknown): v is TopicId => typeof v === "string" && TOPICS.some((t) => t.id === v);

export const questionsForWork = (id: WorkId): Question[] => {
  const work = workById(id);
  if (!work) return [];
  return QUESTIONS.filter((q) => q.workId === id || work.topics.includes(q.topic));
};
