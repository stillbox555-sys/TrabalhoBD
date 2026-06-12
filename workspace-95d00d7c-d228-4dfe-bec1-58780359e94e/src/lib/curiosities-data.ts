export interface Curiosity {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  source: string;
}

export const curiosities: Curiosity[] = [
  {
    id: 1,
    title: "São Paulo é o motor da inovação",
    description: "O estado de São Paulo concentra mais de 30% de todas as empresas inovadoras do Brasil, com mais de 10 mil empresas que implementaram inovações no período 2015-2017.",
    icon: "🏭",
    category: "Regional",
    source: "PINTEC 2017 - Tabela 2.2",
  },
  {
    id: 2,
    title: "Recursos próprios dominam o P&D",
    description: "Mais de 80% do financiamento de atividades internas de P&D vem de recursos próprios das empresas, demonstrando a baixa dependência de fontes externas para inovação.",
    icon: "💰",
    category: "Financiamento",
    source: "PINTEC 2017 - Tabela 1.1.8",
  },
  {
    id: 3,
    title: "Indústria alimentícia lidera em volume",
    description: "A fabricação de produtos alimentícios é o setor com o maior número absoluto de empresas inovadoras na indústria de transformação brasileira.",
    icon: "🍽️",
    category: "Setorial",
    source: "PINTEC 2017 - Tabela 1.1.2",
  },
  {
    id: 4,
    title: "Empresas maiores inovam mais",
    description: "Empresas com 250 ou mais funcionários têm taxas de inovação significativamente maiores do que micro e pequenas empresas, mostrando a correlação entre tamanho e inovação.",
    icon: "📊",
    category: "Tamanho",
    source: "PINTEC 2017 - Tabela 1.2.2",
  },
  {
    id: 5,
    title: "Inovação de produto supera processo",
    description: "No período 2015-2017, mais empresas implementaram inovações de produto do que de processo, indicando que o foco brasileiro está mais em novos produtos do que em novas formas de produção.",
    icon: "📦",
    category: "Tipos",
    source: "PINTEC 2017 - Tabela 1.1.2",
  },
  {
    id: 6,
    title: "Sul é a segunda força inovadora",
    description: "A região Sul é a segunda com maior número de empresas inovadoras, com destaque para o Rio Grande do Sul e Santa Catarina, que juntos somam mais de 7 mil empresas inovadoras.",
    icon: "🏗️",
    category: "Regional",
    source: "PINTEC 2017 - Tabela 2.2",
  },
  {
    id: 7,
    title: "Máquinas e equipamentos lideram investimentos",
    description: "A aquisição de máquinas e equipamentos representa a maior parcela dos dispêndios em atividades inovativas, superando até mesmo os investimentos em P&D interno.",
    icon: "⚙️",
    category: "Investimento",
    source: "PINTEC 2017 - Tabela 1.1.7",
  },
  {
    id: 8,
    title: "Poucas inovações são mundiais",
    description: "A grande maioria das inovações brasileiras é 'nova para a empresa' mas já existente no mercado. Apenas uma pequena fração representa inovações 'novas para o mercado mundial'.",
    icon: "🌍",
    category: "Grau de Novidade",
    source: "PINTEC 2017 - Tabela 1.1.3",
  },
  {
    id: 9,
    title: "Norte tem menor inovação",
    description: "A região Norte apresenta a menor taxa de inovação entre todas as grandes regiões do Brasil, com apenas cerca de 1 mil empresas inovadoras.",
    icon: "🌳",
    category: "Regional",
    source: "PINTEC 2017 - Tabela 2.2",
  },
  {
    id: 10,
    title: "Inovação ambiental em crescimento",
    description: "Um número crescente de empresas está implementando inovações com impacto ambiental positivo, sendo a redução de uso de energia a mais citada.",
    icon: "🌿",
    category: "Ambiental",
    source: "PINTEC 2017 - Tabela 1.1.28",
  },
  {
    id: 11,
    title: "Sigilo é a principal proteção",
    description: "O sigilo industrial e a vantagem de ser pioneiro no mercado são mais utilizados como métodos de proteção do que patentes e registros formais.",
    icon: "🔒",
    category: "Propriedade Intelectual",
    source: "PINTEC 2017 - Tabela 1.1.5",
  },
  {
    id: 12,
    title: "P&D interno é mais comum que externo",
    description: "As empresas brasileiras investem significativamente mais em atividades internas de P&D do que na aquisição externa de pesquisa e desenvolvimento.",
    icon: "🔬",
    category: "P&D",
    source: "PINTEC 2017 - Tabela 1.1.7",
  },
  {
    id: 13,
    title: "Cooperação universitária é baixa",
    description: "Apesar da importância, a cooperação entre empresas e universidades para inovação ainda é relativamente baixa no Brasil, especialmente entre pequenas empresas.",
    icon: "🎓",
    category: "Cooperação",
    source: "PINTEC 2017 - Tabela 2.17",
  },
  {
    id: 14,
    title: "Custo é a maior barreira",
    description: "Os altos custos associados à inovação são o principal obstáculo apontado pelas empresas brasileiras que não implementaram inovações.",
    icon: "💸",
    category: "Barreiras",
    source: "PINTEC 2017 - Tabela 2.22",
  },
  {
    id: 15,
    title: "Biotecnologia é nicho",
    description: "A realização de atividades em biotecnologia é restrita a um número muito pequeno de empresas, concentradas principalmente no Sudeste e Sul do país.",
    icon: "🧬",
    category: "Tecnologia",
    source: "PINTEC 2017 - Tabela 2.27",
  },
  {
    id: 16,
    title: "Fontes internas são as mais importantes",
    description: "As fontes internas de informação são consideradas as mais importantes para as atividades inovadoras, seguidas por clientes e fornecedores.",
    icon: "💡",
    category: "Redes",
    source: "PINTEC 2017 - Tabela 2.15",
  },
];
