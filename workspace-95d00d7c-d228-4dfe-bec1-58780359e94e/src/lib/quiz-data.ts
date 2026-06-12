export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual percentual aproximado de empresas brasileiras implementou inovações no período 2015-2017?",
    options: ["15%", "25%", "34%", "50%"],
    correctAnswer: 2,
    explanation: "Segundo a PINTEC 2017, aproximadamente 34% das empresas implementaram inovações no período 2015-2017.",
    category: "Inovação Geral",
    difficulty: "easy",
  },
  {
    id: 2,
    question: "Qual região brasileira concentrou o maior número de empresas inovadoras no período 2015-2017?",
    options: ["Nordeste", "Sul", "Sudeste", "Centro-Oeste"],
    correctAnswer: 2,
    explanation: "O Sudeste concentrou o maior número de empresas inovadoras, com destaque para São Paulo.",
    category: "Regional",
    difficulty: "easy",
  },
  {
    id: 3,
    question: "Qual estado brasileiro possui o maior número absoluto de empresas inovadoras?",
    options: ["Minas Gerais", "Rio de Janeiro", "São Paulo", "Rio Grande do Sul"],
    correctAnswer: 2,
    explanation: "São Paulo lidera com mais de 10 mil empresas inovadoras no período 2015-2017.",
    category: "Regional",
    difficulty: "easy",
  },
  {
    id: 4,
    question: "Qual é a principal fonte de financiamento das atividades internas de P&D nas empresas brasileiras?",
    options: ["Recursos de terceiros", "Recursos próprios", "Governo federal", "Investidores estrangeiros"],
    correctAnswer: 1,
    explanation: "A grande maioria das empresas financia suas atividades de P&D com recursos próprios.",
    category: "Financiamento",
    difficulty: "medium",
  },
  {
    id: 5,
    question: "Qual tipo de inovação foi mais implementado pelas empresas brasileiras no período 2015-2017?",
    options: ["Inovação de processo", "Inovação de produto", "Inovação organizacional", "Inovação de marketing"],
    correctAnswer: 1,
    explanation: "A inovação de produto foi mais implementada que a de processo entre as empresas brasileiras.",
    category: "Tipos de Inovação",
    difficulty: "medium",
  },
  {
    id: 6,
    question: "Na PINTEC 2017, qual setor da indústria de transformação teve o maior número de empresas inovadoras?",
    options: ["Fabricação de veículos", "Fabricação de produtos alimentícios", "Fabricação de químicos", "Metalurgia"],
    correctAnswer: 1,
    explanation: "A fabricação de produtos alimentícios é um dos setores com maior número de empresas inovadoras.",
    category: "Setorial",
    difficulty: "medium",
  },
  {
    id: 7,
    question: "O que significa 'inovação nova para o mercado nacional' na classificação da PINTEC?",
    options: [
      "Inovação que é nova apenas para a empresa",
      "Inovação já existente no mercado mundial mas introduzida pela primeira vez no Brasil",
      "Inovação que é nova em todo o mundo",
      "Inovação que melhora um produto existente"
    ],
    correctAnswer: 1,
    explanation: "Inovação nova para o mercado nacional é aquela já existente no mercado mundial mas introduzida pela primeira vez no país.",
    category: "Conceitos",
    difficulty: "medium",
  },
  {
    id: 8,
    question: "Qual faixa de tamanho de empresa apresenta a maior taxa de inovação?",
    options: ["10-29 pessoas", "30-49 pessoas", "50-249 pessoas", "250 ou mais pessoas"],
    correctAnswer: 3,
    explanation: "Empresas maiores (250+ pessoas) tendem a ter maiores taxas de inovação.",
    category: "Tamanho Empresarial",
    difficulty: "medium",
  },
  {
    id: 9,
    question: "Qual percentual aproximado das despesas em atividades inovativas é destinado a atividades internas de P&D?",
    options: ["10%", "25%", "40%", "60%"],
    correctAnswer: 2,
    explanation: "As atividades internas de P&D representam uma parcela significativa dos dispêndios em inovação.",
    category: "Investimento",
    difficulty: "hard",
  },
  {
    id: 10,
    question: "Qual é o principal obstáculo apontado pelas empresas que não implementaram inovações?",
    options: [
      "Falta de pessoal qualificado",
      "Altos custos de inovação",
      "Falta de informação sobre tecnologia",
      "Risco econômico excessivo"
    ],
    correctAnswer: 1,
    explanation: "Os altos custos são frequentemente citados como o principal obstáculo à inovação no Brasil.",
    category: "Barreiras",
    difficulty: "hard",
  },
  {
    id: 11,
    question: "Em qual período a PINTEC 2017 coletou dados sobre inovação?",
    options: ["2014-2016", "2015-2017", "2016-2018", "2017-2019"],
    correctAnswer: 1,
    explanation: "A PINTEC 2017 coletou dados referentes ao período trienal 2015-2017.",
    category: "Metodologia",
    difficulty: "easy",
  },
  {
    id: 12,
    question: "Qual método de proteção estratégica (não formal) é mais utilizado por empresas inovadoras?",
    options: ["Patentes", "Sigilo industrial", "Complexidade do design", "Vantagem de pioneiro no mercado"],
    correctAnswer: 1,
    explanation: "O sigilo industrial é um dos métodos de proteção estratégica mais utilizados no Brasil.",
    category: "Propriedade Intelectual",
    difficulty: "hard",
  },
  {
    id: 13,
    question: "A PINTEC 2017 apontou que qual região tinha a menor taxa de inovação?",
    options: ["Sudeste", "Sul", "Norte", "Nordeste"],
    correctAnswer: 2,
    explanation: "A região Norte apresenta as menores taxas de inovação entre as grandes regiões brasileiras.",
    category: "Regional",
    difficulty: "medium",
  },
  {
    id: 14,
    question: "O que NÃO é considerado inovação segundo a PINTEC?",
    options: [
      "Novo produto para a empresa",
      "Simples cessação de um produto",
      "Novo processo de produção",
      "Nova estratégia de marketing"
    ],
    correctAnswer: 1,
    explanation: "A simples cessação de um produto não é considerada inovação pela PINTEC.",
    category: "Conceitos",
    difficulty: "easy",
  },
  {
    id: 15,
    question: "Qual setor apresenta as maiores despesas em atividades inovativas?",
    options: [
      "Indústrias extrativas",
      "Serviços de informação",
      "Fabricação de veículos automotores",
      "Fabricação de coque e derivados de petróleo"
    ],
    correctAnswer: 3,
    explanation: "A fabricação de coque e derivados de petróleo apresenta altos valores de dispêndios em inovação.",
    category: "Setorial",
    difficulty: "hard",
  },
  {
    id: 16,
    question: "As inovações organizacionais incluem qual das seguintes mudanças?",
    options: [
      "Novo produto lançado",
      "Novos métodos de organização de rotinas e procedimentos",
      "Novo processo de produção",
      "Novo design de embalagem"
    ],
    correctAnswer: 1,
    explanation: "Inovações organizacionais referem-se a novos métodos organizacionais nas práticas de negócio, organização do local de trabalho ou relações externas.",
    category: "Conceitos",
    difficulty: "easy",
  },
  {
    id: 17,
    question: "Qual das seguintes é uma fonte de informação considerada de alta importância para a inovação pelas empresas?",
    options: [
      "Concorrentes",
      "Fontes internas da empresa",
      "Universidades",
      "Institutos de pesquisa"
    ],
    correctAnswer: 1,
    explanation: "As fontes internas da empresa são geralmente consideradas as mais importantes para as atividades inovadoras.",
    category: "Redes de Inovação",
    difficulty: "medium",
  },
  {
    id: 18,
    question: "A cooperação entre empresas e universidades para inovação é mais frequente em qual tipo de empresa?",
    options: [
      "Microempresas (até 9 pessoas)",
      "Pequenas empresas (10-49 pessoas)",
      "Médias empresas (50-249 pessoas)",
      "Grandes empresas (250+ pessoas)"
    ],
    correctAnswer: 3,
    explanation: "Grandes empresas tendem a cooperar mais frequentemente com universidades e centros de pesquisa.",
    category: "Cooperação",
    difficulty: "hard",
  },
  {
    id: 19,
    question: "O que são 'inovações ambientais' segundo a PINTEC?",
    options: [
      "Inovações que reduzem custos",
      "Inovações que geram menor impacto ambiental",
      "Inovações na área de tecnologias verdes apenas",
      "Inovações em processos de reciclagem"
    ],
    correctAnswer: 1,
    explanation: "Inovações ambientais são aquelas que geram menor impacto ambiental, incluindo redução de poluição e uso sustentável de recursos.",
    category: "Conceitos",
    difficulty: "medium",
  },
  {
    id: 20,
    question: "Comparando PINTEC 2015 e PINTEC 2017, a taxa de inovação no Brasil:",
    options: [
      "Aumentou significativamente",
      "Permaneceu estável",
      "Diminuiu",
      "Dobrou"
    ],
    correctAnswer: 1,
    explanation: "A taxa de inovação no Brasil permaneceu relativamente estável entre os períodos analisados.",
    category: "Tendências",
    difficulty: "hard",
  },
];
