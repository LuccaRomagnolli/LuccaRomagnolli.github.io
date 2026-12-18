export type Lang = 'pt' | 'en';

export type NodeId = 'about' | 'stack' | 'vale' | 'vision' | 'agents' | 'log' | 'oss' | 'certs';

export type FileId = 'readme' | 'metrics' | 'stack' | 'models';

export type TopicGroup = 'quality' | 'data' | 'ship' | 'ai' | 'field';

export const NODE_ORDER: NodeId[] = [
  'about',
  'stack',
  'vale',
  'vision',
  'agents',
  'log',
  'oss',
  'certs',
];

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/luccaromagnolli',
  github: 'https://github.com/LuccaRomagnolli',
  vale: 'https://github.com/LuccaRomagnolli/Projeto-Vale',
  civil: 'https://github.com/LuccaRomagnolli/Civil-Engineering',
  cad: 'https://github.com/LuccaRomagnolli/awesome-cad-mcp',
  agentic: 'https://github.com/LuccaRomagnolli/Agentic-AI',
  ifb: 'https://github.com/LuccaRomagnolli/IFB-Project-Civil-Enginering',
} as const;

export const VALE = {
  equipment: 47,
  horizonHours: 4,
  cycles: 377907,
  features: 44,
  split: '70/15/15',
  precisionAt15: 81.3,
  recallAt15: 88.6,
  lift: 2.5,
  liftLabel: '2.50',
  cut: 15,
} as const;

export const QUOTE =
  'Engineering gave me the ability to read the problem. Data science gave me the tools to solve it.';

export interface NodeMeta {
  id: NodeId;
  sha: string;
  branch: string | null;
  path: string;
  files: { id: FileId; name: string }[];
}

export const NODES: Record<NodeId, NodeMeta> = {
  about: {
    id: 'about',
    sha: 'a3c2023',
    branch: 'civil-engineering',
    path: 'README.md',
    files: [{ id: 'readme', name: 'README.md' }],
  },
  stack: {
    id: 'stack',
    sha: '15c8a70',
    branch: 'data-science',
    path: 'stack.yml',
    files: [
      { id: 'readme', name: 'README.md' },
      { id: 'stack', name: 'stack.yml' },
    ],
  },
  vale: {
    id: 'vale',
    sha: '47f0e15',
    branch: 'predictive-maintenance',
    path: 'projects/projeto-vale/README.md',
    files: [
      { id: 'readme', name: 'README.md' },
      { id: 'metrics', name: 'metrics.json' },
      { id: 'stack', name: 'stack.yml' },
    ],
  },
  vision: {
    id: 'vision',
    sha: '6a0c5e2',
    branch: 'computer-vision',
    path: 'projects/civil-engineering/README.md',
    files: [
      { id: 'readme', name: 'README.md' },
      { id: 'models', name: 'models.yml' },
    ],
  },
  agents: {
    id: 'agents',
    sha: '3f8a1c6',
    branch: 'ai-agents',
    path: 'projects/manhattan-vistos/README.md',
    files: [{ id: 'readme', name: 'README.md' }],
  },
  log: {
    id: 'log',
    sha: 'e7b31aa',
    branch: 'digital-twins',
    path: 'experience.md',
    files: [{ id: 'readme', name: 'experience.md' }],
  },
  oss: {
    id: 'oss',
    sha: 'b21d904',
    branch: null,
    path: 'open-source/README.md',
    files: [{ id: 'readme', name: 'README.md' }],
  },
  certs: {
    id: 'certs',
    sha: '9c4e2d0',
    branch: null,
    path: 'certifications.json',
    files: [{ id: 'readme', name: 'certifications.json' }],
  },
};

export const BRANCHES: { id: string; node: NodeId | null }[] = [
  { id: 'main', node: null },
  { id: 'civil-engineering', node: 'about' },
  { id: 'data-science', node: 'stack' },
  { id: 'predictive-maintenance', node: 'vale' },
  { id: 'computer-vision', node: 'vision' },
  { id: 'ai-agents', node: 'agents' },
  { id: 'digital-twins', node: 'log' },
];

export function filePath(id: NodeId, file: FileId) {
  const node = NODES[id];
  const name = node.files.find((item) => item.id === file)?.name ?? node.files[0].name;
  const slash = node.path.lastIndexOf('/');
  const dir = slash >= 0 ? node.path.slice(0, slash + 1) : '';
  return dir + name;
}

export interface Topic {
  id: string;
  group: TopicGroup;
}

export const TOPICS: Topic[] = [
  { id: 'bridge', group: 'quality' },
  { id: 'e2e', group: 'quality' },
  { id: 'rigor', group: 'quality' },
  { id: 'bilingual', group: 'quality' },
  { id: 'rapid', group: 'quality' },
  { id: 'python', group: 'data' },
  { id: 'sql', group: 'data' },
  { id: 'pandas', group: 'data' },
  { id: 'sklearn', group: 'data' },
  { id: 'lgbm', group: 'data' },
  { id: 'xgb', group: 'data' },
  { id: 'optuna', group: 'data' },
  { id: 'shap', group: 'data' },
  { id: 'fastapi', group: 'ship' },
  { id: 'mlflow', group: 'ship' },
  { id: 'mlops', group: 'ship' },
  { id: 'git', group: 'ship' },
  { id: 'llm', group: 'ai' },
  { id: 'rag', group: 'ai' },
  { id: 'agents', group: 'ai' },
  { id: 'cv', group: 'ai' },
  { id: 'tf', group: 'field' },
  { id: 'twins', group: 'field' },
  { id: 'autocad', group: 'field' },
  { id: 'bim', group: 'field' },
  { id: 'arcgis', group: 'field' },
  { id: 'latex', group: 'field' },
];

export const RELATES: Record<string, string[]> = {
  bridge: ['python', 'cv', 'twins', 'autocad', 'bim', 'arcgis', 'tf'],
  e2e: ['fastapi', 'mlflow', 'mlops', 'git', 'python'],
  rigor: ['pandas', 'sklearn', 'lgbm', 'xgb', 'optuna', 'shap', 'python'],
  bilingual: [],
  rapid: ['llm', 'agents', 'latex'],
  python: ['bridge', 'e2e', 'rigor'],
  sql: [],
  pandas: ['rigor'],
  sklearn: ['rigor'],
  lgbm: ['rigor'],
  xgb: ['rigor'],
  optuna: ['rigor'],
  shap: ['rigor'],
  fastapi: ['e2e'],
  mlflow: ['e2e'],
  mlops: ['e2e'],
  git: ['e2e'],
  llm: ['rapid'],
  rag: [],
  agents: ['rapid'],
  cv: ['bridge'],
  tf: ['bridge'],
  twins: ['bridge'],
  autocad: ['bridge'],
  bim: ['bridge'],
  arcgis: ['bridge'],
  latex: ['rapid'],
};

export interface MetricRow {
  key: string;
  value: string;
  kind: 'num' | 'str' | 'bool' | 'list';
  bar: number | null;
}

export const METRIC_ROWS: MetricRow[] = [
  { key: 'equipment', value: String(VALE.equipment), kind: 'num', bar: null },
  { key: 'horizon_hours', value: String(VALE.horizonHours), kind: 'num', bar: null },
  { key: 'alert', value: '"Don\'t Go"', kind: 'str', bar: null },
  { key: 'operating_cycles', value: String(VALE.cycles), kind: 'num', bar: null },
  { key: 'past_only_features', value: String(VALE.features), kind: 'num', bar: null },
  { key: 'split', value: `"${VALE.split}"`, kind: 'str', bar: null },
  { key: 'temporal_embargo', value: 'true', kind: 'bool', bar: null },
  {
    key: 'families',
    value: '["LightGBM", "XGBoost", "HistGradientBoosting"]',
    kind: 'list',
    bar: null,
  },
  { key: 'tuning', value: '"Optuna"', kind: 'str', bar: null },
  { key: 'explainability', value: '"SHAP"', kind: 'str', bar: null },
  {
    key: 'delivery',
    value: '["Python", "FastAPI", "drift monitoring", "pytest", "mypy", "MLflow"]',
    kind: 'list',
    bar: null,
  },
  { key: 'precision_at_15', value: VALE.precisionAt15.toFixed(1), kind: 'num', bar: VALE.precisionAt15 },
  { key: 'recall_at_15', value: VALE.recallAt15.toFixed(1), kind: 'num', bar: VALE.recallAt15 },
  { key: 'lift', value: VALE.liftLabel, kind: 'num', bar: null },
];

export interface TreeNode {
  id: string;
  name: string;
  kind: 'dir' | 'file';
  depth: number;
  node?: NodeId;
  file?: FileId;
}

export const TREE: TreeNode[] = [
  { id: 'readme', name: 'README.md', kind: 'file', depth: 0, node: 'about', file: 'readme' },
  { id: 'projects', name: 'projects', kind: 'dir', depth: 0 },
  { id: 'vale-dir', name: 'projeto-vale', kind: 'dir', depth: 1 },
  { id: 'vale-readme', name: 'README.md', kind: 'file', depth: 2, node: 'vale', file: 'readme' },
  { id: 'vale-metrics', name: 'metrics.json', kind: 'file', depth: 2, node: 'vale', file: 'metrics' },
  { id: 'vale-stack', name: 'stack.yml', kind: 'file', depth: 2, node: 'vale', file: 'stack' },
  { id: 'vision-dir', name: 'civil-engineering', kind: 'dir', depth: 1 },
  { id: 'vision-readme', name: 'README.md', kind: 'file', depth: 2, node: 'vision', file: 'readme' },
  { id: 'vision-models', name: 'models.yml', kind: 'file', depth: 2, node: 'vision', file: 'models' },
  { id: 'agents-dir', name: 'manhattan-vistos', kind: 'dir', depth: 1 },
  { id: 'agents-readme', name: 'README.md', kind: 'file', depth: 2, node: 'agents', file: 'readme' },
  { id: 'oss-dir', name: 'open-source', kind: 'dir', depth: 0 },
  { id: 'oss-readme', name: 'README.md', kind: 'file', depth: 1, node: 'oss', file: 'readme' },
  { id: 'stack-file', name: 'stack.yml', kind: 'file', depth: 0, node: 'stack', file: 'stack' },
  { id: 'certs-file', name: 'certifications.json', kind: 'file', depth: 0, node: 'certs', file: 'readme' },
  { id: 'log-file', name: 'experience.md', kind: 'file', depth: 0, node: 'log', file: 'readme' },
];

export interface LinkItem {
  href: string;
  label: string;
}

export interface NodeCopy {
  short: string;
  title: string;
  message: string;
  period: string | null;
  problem: string;
  approach: string;
  result: string;
  links: LinkItem[];
}

export interface RepoCopy {
  id: string;
  name: string;
  href: string;
  node: NodeId;
  file: FileId;
  kind: string | null;
  summary: string;
}

export interface CertCopy {
  id: string;
  name: string;
  issuer: string;
  when: string | null;
}

export interface PostCopy {
  id: string;
  period: string;
  title: string;
  org: string | null;
  place: string | null;
  points: string[];
  jump: NodeId | null;
  jumpLabel: string | null;
}

export interface Copy {
  ui: {
    owner: string;
    repo: string;
    search: string;
    searchLabel: string;
    checks: string;
    checksDone: string;
    code: string;
    commits: string;
    close: string;
    problem: string;
    approach: string;
    result: string;
    pinned: string;
    topicsTitle: string;
    topicsLead: string;
    topicsHint: string;
    related: string;
    certsTitle: string;
    certsLead: string;
    certSelect: string;
    noDate: string;
    noCredential: string;
    experience: string;
    experienceLead: string;
    also: string;
    graphLead: string;
    heatLead: string;
    passedTitle: string;
    passedBody: string;
    command: string;
    commandLabel: string;
    noResults: string;
    groups: Record<'pages' | 'repos' | 'certs' | 'topics' | 'experience', string>;
    topicGroups: Record<TopicGroup | 'all', string>;
    defaultBranch: string;
    branchLabel: string;
    languages: string;
    levelNote: string;
    location: string;
    readme: string;
    headline: string;
    quoteGloss: string;
    openFile: string;
    metricNote: string;
    metricPick: string;
    baseline: string;
    reportedLift: string;
    liftNote: string;
    cutShow: string;
    cutHide: string;
    cutNote: string;
    modelNote: string;
    accuracy: string;
    profileCta: string;
    repoCta: string;
    fileLabel: string;
    pathLabel: string;
    skip: string;
    paletteHint: string;
    selectBackbone: string;
    stackLead: string;
    jsonLead: string;
  };
  nodes: Record<NodeId, NodeCopy>;
  repos: RepoCopy[];
  topics: Record<string, { label: string; note: string }>;
  metrics: Record<string, string>;
  certs: CertCopy[];
  posts: PostCopy[];
  languages: { id: string; name: string; level: string; width: number }[];
  backbones: { id: string; name: string }[];
}

const topicPt: Copy['topics'] = {
  bridge: {
    label: 'Ponte entre engenharia física e IA',
    note: 'Engenharia Civil na UnB, com machine learning, visão computacional, agentes e gêmeos digitais.',
  },
  e2e: {
    label: 'Entrega de ponta a ponta',
    note: 'No Projeto Vale: pipeline em Python, console FastAPI, monitoramento de drift, pytest, mypy e MLflow.',
  },
  rigor: {
    label: 'Rigor temporal sem vazamento',
    note: '44 features somente do passado e split 70/15/15 com embargo temporal no Projeto Vale.',
  },
  bilingual: {
    label: 'Colaboração em português e inglês',
    note: 'Português nativo e inglês avançado. Espanhol básico completa os idiomas informados.',
  },
  rapid: {
    label: 'Prototipagem rápida de IA',
    note: 'Contratos automatizados em LaTeX e um agente de IA em GPT na Manhattan Vistos e Assessoria Consular.',
  },
  python: {
    label: 'Python',
    note: 'Linguagem do pipeline do Projeto Vale e dos repositórios públicos descritos como Python.',
  },
  sql: { label: 'SQL', note: 'Item da stack. Nenhum uso específico está descrito aqui.' },
  pandas: { label: 'pandas', note: 'Parte da stack no contexto de modelagem do Projeto Vale.' },
  sklearn: {
    label: 'scikit-learn',
    note: 'HistGradientBoosting está entre as famílias do Projeto Vale. scikit-learn está na stack.',
  },
  lgbm: { label: 'LightGBM', note: 'Uma das famílias treinadas no Projeto Vale.' },
  xgb: { label: 'XGBoost', note: 'Uma das famílias treinadas no Projeto Vale.' },
  optuna: { label: 'Optuna', note: 'Ajuste de hiperparâmetros no Projeto Vale.' },
  shap: { label: 'SHAP', note: 'Explicabilidade no Projeto Vale.' },
  fastapi: { label: 'FastAPI', note: 'Console operacional do Projeto Vale.' },
  mlflow: { label: 'MLflow', note: 'Tracking de experimentos no Projeto Vale.' },
  mlops: {
    label: 'MLOps',
    note: 'Entrega do Projeto Vale com monitoramento de drift, testes e tracking.',
  },
  git: { label: 'Git', note: 'Item da stack e o meio dos repositórios públicos.' },
  llm: { label: 'LLMs', note: 'Item da stack. O agente da Manhattan Vistos é baseado em GPT.' },
  rag: { label: 'RAG', note: 'Item da stack. Nenhum projeto de RAG está descrito aqui.' },
  agents: { label: 'AI Agents', note: 'Agente de IA para coletar e qualificar dados de clientes.' },
  cv: { label: 'Computer Vision', note: 'Inspeção de defeitos em pavimento e concreto.' },
  tf: {
    label: 'TensorFlow/Keras',
    note: 'Base do transfer learning com MobileNetV2 e EfficientNetB0.',
  },
  twins: {
    label: 'Digital Twins',
    note: 'Foco da consultoria: soluções de IA e gêmeos digitais para projetos de capital e infraestrutura.',
  },
  autocad: {
    label: 'AutoCAD',
    note: 'Projetos hidrossanitários no estágio da CAESB. Também no escopo de awesome-cad-mcp.',
  },
  bim: { label: 'BIM', note: 'Item da stack e tema do diretório awesome-cad-mcp (CAD/BIM).' },
  arcgis: { label: 'ArcGIS Pro', note: 'Geoprocessamento no estágio da CAESB.' },
  latex: {
    label: 'LaTeX',
    note: 'Geração automatizada de contratos na Manhattan Vistos e Assessoria Consular.',
  },
};

const topicEn: Copy['topics'] = {
  bridge: {
    label: 'Bridging physical engineering and AI',
    note: 'Civil Engineering at UnB, with machine learning, computer vision, agents, and digital twins.',
  },
  e2e: {
    label: 'End-to-end delivery',
    note: 'On Projeto Vale: a Python pipeline, a FastAPI console, drift monitoring, pytest, mypy, and MLflow.',
  },
  rigor: {
    label: 'Leakage-free temporal rigor',
    note: '44 past-only features and a 70/15/15 temporal embargo split on Projeto Vale.',
  },
  bilingual: {
    label: 'Portuguese and English collaboration',
    note: 'Portuguese native and English advanced. Spanish basic completes the stated languages.',
  },
  rapid: {
    label: 'Rapid AI prototyping',
    note: 'Automated LaTeX contracts and a GPT AI agent at Manhattan Vistos e Assessoria Consular.',
  },
  python: {
    label: 'Python',
    note: 'Language of the Projeto Vale pipeline and of the public repositories described as Python.',
  },
  sql: { label: 'SQL', note: 'Stack item. No specific use is described here.' },
  pandas: { label: 'pandas', note: 'Part of the stack in the Projeto Vale modeling work.' },
  sklearn: {
    label: 'scikit-learn',
    note: 'HistGradientBoosting is one of the Projeto Vale families. scikit-learn is on the stack.',
  },
  lgbm: { label: 'LightGBM', note: 'One of the families trained on Projeto Vale.' },
  xgb: { label: 'XGBoost', note: 'One of the families trained on Projeto Vale.' },
  optuna: { label: 'Optuna', note: 'Hyperparameter search on Projeto Vale.' },
  shap: { label: 'SHAP', note: 'Explainability on Projeto Vale.' },
  fastapi: { label: 'FastAPI', note: 'Operational console for Projeto Vale.' },
  mlflow: { label: 'MLflow', note: 'Experiment tracking on Projeto Vale.' },
  mlops: {
    label: 'MLOps',
    note: 'Projeto Vale delivery with drift monitoring, tests, and tracking.',
  },
  git: { label: 'Git', note: 'Stack item, and the medium of the public repositories.' },
  llm: { label: 'LLMs', note: 'Stack item. The Manhattan Vistos agent is GPT-based.' },
  rag: { label: 'RAG', note: 'Stack item. No RAG project is described here.' },
  agents: { label: 'AI Agents', note: 'AI agent to collect and qualify client data.' },
  cv: { label: 'Computer Vision', note: 'Pavement and concrete defect inspection.' },
  tf: {
    label: 'TensorFlow/Keras',
    note: 'Base for transfer learning with MobileNetV2 and EfficientNetB0.',
  },
  twins: {
    label: 'Digital Twins',
    note: 'Consulting focus: AI and digital twin solutions for capital projects and infrastructure.',
  },
  autocad: {
    label: 'AutoCAD',
    note: 'Hydrosanitary designs during the CAESB internship. Also in the scope of awesome-cad-mcp.',
  },
  bim: { label: 'BIM', note: 'Stack item and a subject of awesome-cad-mcp (CAD/BIM).' },
  arcgis: { label: 'ArcGIS Pro', note: 'Geoprocessing during the CAESB internship.' },
  latex: {
    label: 'LaTeX',
    note: 'Automated contract generation at Manhattan Vistos e Assessoria Consular.',
  },
};

const metricsPt: Record<string, string> = {
  equipment: '47 equipamentos entram na priorização diária.',
  horizon_hours: 'O alerta crítico considerado vale para as 4 horas seguintes.',
  alert: 'O alerta crítico se chama “Don’t Go”.',
  operating_cycles: '377.907 ciclos operacionais compõem o treino.',
  past_only_features: '44 features usam só informação do passado.',
  split: 'Split 70/15/15 com embargo temporal.',
  temporal_embargo: 'O embargo temporal existe para evitar vazamento de futuro no treino.',
  families: 'LightGBM, XGBoost e HistGradientBoosting.',
  tuning: 'Optuna faz o ajuste de hiperparâmetros.',
  explainability: 'SHAP é a ferramenta de explicabilidade usada.',
  delivery: 'Python, FastAPI, monitoramento de drift, pytest, mypy e MLflow.',
  precision_at_15: 'Precision@15 reportada: 81,3%.',
  recall_at_15: 'Recall@15 reportado: 88,6%.',
  lift: 'Lift reportado: 2,50×. A barra compara esse valor com 1,00, que é ausência de ganho. Não é uma métrica medida à parte.',
};

const metricsEn: Record<string, string> = {
  equipment: '47 equipment units are included in the daily ranking.',
  horizon_hours: 'The critical alert is scored for the next 4 hours.',
  alert: 'The critical alert is named “Don’t Go”.',
  operating_cycles: 'Training uses 377,907 operating cycles.',
  past_only_features: '44 features use past information only.',
  split: '70/15/15 split with a temporal embargo.',
  temporal_embargo: 'The temporal embargo is there to keep future information out of training.',
  families: 'LightGBM, XGBoost, and HistGradientBoosting.',
  tuning: 'Optuna runs the hyperparameter search.',
  explainability: 'SHAP is the explainability tool used.',
  delivery: 'Python, FastAPI, drift monitoring, pytest, mypy, and MLflow.',
  precision_at_15: 'Reported Precision@15: 81.3%.',
  recall_at_15: 'Reported Recall@15: 88.6%.',
  lift: 'Reported lift: 2.50×. The bar compares that figure with 1.00, which means no gain. It is not a separately measured metric.',
};

const pt: Copy = {
  ui: {
    owner: 'LuccaRomagnolli',
    repo: 'portfolio',
    search: 'Buscar',
    searchLabel: 'Buscar nesta página',
    checks: 'verificados',
    checksDone: 'verificados',
    code: 'Código',
    commits: 'Commits',
    close: 'Fechar',
    problem: 'Problema',
    approach: 'Abordagem',
    result: 'Resultado verificado',
    pinned: 'Fixados',
    topicsTitle: 'Tópicos',
    topicsLead: 'Qualidades e stack. O filtro só esconde o que não está no grupo.',
    topicsHint: 'Escolha um tópico para ver de onde ele vem.',
    related: 'Ligado a',
    certsTitle: 'Certificados',
    certsLead: 'Quatro itens informados. Sem código de credencial.',
    certSelect: 'Selecione um certificado.',
    noDate: 'Mês não informado.',
    noCredential: 'Sem código de credencial nesta página.',
    experience: 'Experiência',
    experienceLead: 'Papel, período e o que foi descrito. Alguns intervalos se cruzam.',
    also: 'Também neste repositório',
    graphLead: 'Ordem de leitura, da engenharia civil aos gêmeos digitais. Os refs são desta página.',
    heatLead: 'Oito partes. O verde marca o que você já abriu.',
    passedTitle: '8/8 arquivos abertos',
    passedBody: 'A leitura desta página está completa. Os canais públicos são estes dois.',
    command: 'Buscar ou pular para…',
    commandLabel: 'Busca',
    noResults: 'Nada com esse texto.',
    groups: {
      pages: 'Arquivos',
      repos: 'Repositórios',
      certs: 'Certificados',
      topics: 'Tópicos',
      experience: 'Experiência',
    },
    topicGroups: {
      all: 'Tudo',
      quality: 'Qualidades',
      data: 'Dados e modelos',
      ship: 'Entrega',
      ai: 'IA',
      field: 'Engenharia',
    },
    defaultBranch: 'padrão',
    branchLabel: 'Branch',
    languages: 'Idiomas',
    levelNote: 'Nível informado, não uma nota de prova.',
    location: 'Brasília',
    readme: 'Abrir README.md',
    headline: 'Consultor de IA e Gêmeos Digitais | Engenharia Civil | Machine Learning',
    quoteGloss:
      '“A engenharia me deu a capacidade de ler o problema. A ciência de dados me deu as ferramentas para resolvê-lo.”',
    openFile: 'Abrir',
    metricNote: 'Números reportados. A seleção não recalcula o modelo.',
    metricPick: 'Selecione um campo.',
    baseline: '1,00 · sem ganho',
    reportedLift: '2,50× · reportado',
    liftNote: 'Lift não é porcentagem. A barra só compara 2,50 com 1,00.',
    cutShow: 'Marcar as 15 posições do corte',
    cutHide: 'Esconder o corte',
    cutNote:
      '15 de 47 é o tamanho do corte @15. As células não são equipamentos identificados e a posição não é um ranking.',
    modelNote: 'Backbone usado no transfer learning. Nenhuma acurácia foi informada.',
    accuracy: 'reported_accuracy: null',
    profileCta: 'Perfil',
    repoCta: 'Repositório',
    fileLabel: 'Arquivo',
    pathLabel: 'Caminho',
    skip: 'Ir para o conteúdo',
    paletteHint: '↑↓ navega · Enter abre · Esc fecha',
    selectBackbone: 'Backbone',
    stackLead: 'O que entrou no treino e na entrega do Projeto Vale.',
    jsonLead: 'metrics.json · campos reportados',
  },
  nodes: {
    about: {
      short: 'Civil',
      title: 'Sobre',
      message: 'Engenharia Civil na Universidade de Brasília',
      period: 'Mar 2023 – dez 2028',
      problem: 'Ler o problema no sistema físico antes de escolher a ferramenta.',
      approach:
        'Graduação em Engenharia Civil na Universidade de Brasília (UnB), em Brasília, de março de 2023 a dezembro de 2028. Português nativo, inglês avançado e espanhol básico.',
      result:
        'Os canais públicos desta página são o LinkedIn e o GitHub. Não há e-mail nem telefone aqui.',
      links: [
        { href: LINKS.linkedin, label: 'LinkedIn' },
        { href: LINKS.github, label: 'GitHub' },
      ],
    },
    stack: {
      short: 'Dados',
      title: 'Stack',
      message: 'Da engenharia civil às ferramentas de modelagem',
      period: null,
      problem: 'A stack só faz sentido colada no trabalho que a usa.',
      approach:
        'Cinco qualidades aparecem no que está descrito: ponte entre engenharia física e IA, entrega de ponta a ponta, rigor temporal sem vazamento, colaboração em português e inglês, e prototipagem rápida.',
      result:
        'Python, SQL, pandas, scikit-learn, LightGBM, XGBoost, Optuna, SHAP, TensorFlow/Keras, FastAPI, MLflow, MLOps, LLMs, RAG, AI Agents, Computer Vision, Digital Twins, AutoCAD, BIM, ArcGIS Pro, Git e LaTeX. Sem anos de prática inventados.',
      links: [],
    },
    vale: {
      short: 'Vale',
      title: 'Projeto Vale',
      message: 'Priorização diária de 47 equipamentos da frota',
      period: 'Fev – jul 2026',
      problem:
        'Ordenar, a cada dia, 47 equipamentos de uma frota de mineração pelo risco de um alerta crítico “Don’t Go” nas 4 horas seguintes.',
      approach:
        'Treino em {cycles} ciclos operacionais, com 44 features somente do passado e split 70/15/15 com embargo temporal. Famílias: LightGBM, XGBoost e HistGradientBoosting, com Optuna e SHAP. Entrega: pipeline em Python, console operacional em FastAPI, monitoramento de drift, pytest, mypy e MLflow. Programa Desenvolver Vale, na UnB.',
      result: 'Precision@15 de {precision}, Recall@15 de {recall} e Lift de {lift}.',
      links: [{ href: LINKS.vale, label: 'Projeto-Vale' }],
    },
    vision: {
      short: 'Visão',
      title: 'Inspeção visual',
      message: 'Defeitos em pavimento e concreto',
      period: null,
      problem: 'Inspecionar defeitos em pavimento e concreto a partir de imagem.',
      approach: 'Transfer learning com MobileNetV2 e EfficientNetB0, em TensorFlow/Keras.',
      result:
        'O repositório Civil-Engineering registra esse estudo. Nenhuma acurácia é informada aqui.',
      links: [{ href: LINKS.civil, label: 'Civil-Engineering' }],
    },
    agents: {
      short: 'Agentes',
      title: 'Manhattan Vistos',
      message: 'Contratos em LaTeX e agente para dados de clientes',
      period: 'Jan 2025 – mai 2026',
      problem: 'Gerar contratos e qualificar dados de clientes no trabalho de serviços consulares.',
      approach:
        'Geração de contratos automatizada em LaTeX. Agente de IA baseado em GPT para coletar e qualificar dados de clientes.',
      result:
        'Papel de Co-Owner & Tech na Manhattan Vistos e Assessoria Consular, de janeiro de 2025 a maio de 2026. Sem contagem de contratos ou taxa de qualificação.',
      links: [],
    },
    log: {
      short: 'Trajetória',
      title: 'Experiência',
      message: 'Consultoria em IA e gêmeos digitais, e o restante da linha',
      period: 'Out 2026 – atual',
      problem: 'Mostrar a experiência sem completar lacunas e sem ignorar períodos que se cruzam.',
      approach:
        'O papel mais recente é consultoria em soluções de IA e gêmeos digitais para projetos de capital e infraestrutura, de outubro de 2026 até o presente. Também consta Staff, de junho a novembro de 2026. O nome de um contratante não está nesta página.',
      result:
        'O mesmo arquivo lista Desenvolver Vale, Boa Safra, Manhattan Vistos e Assessoria Consular, CAESB e o bacharelado na UnB, com o período e os fatos que foram descritos.',
      links: [
        { href: LINKS.linkedin, label: 'LinkedIn' },
        { href: LINKS.github, label: 'GitHub' },
      ],
    },
    oss: {
      short: 'Código',
      title: 'Código público',
      message: 'Repositórios e um diretório de MCP para CAD/BIM',
      period: null,
      problem: 'Deixar ferramentas e estudos em endereços públicos, sem inventar URL.',
      approach:
        'awesome-cad-mcp é um diretório curado de servidores MCP para AutoCAD, Revit, Archicad, Rhino, Blender e CAD/BIM. Agentic-AI e IFB-Project-Civil-Enginering são repositórios Python. Neural-Networks e Machine-Learning constam pelo nome.',
      result:
        'Três repositórios abrem a pasta confirmada. Neural-Networks e Machine-Learning abrem o perfil github.com/LuccaRomagnolli, sem um caminho de pasta presumido.',
      links: [{ href: LINKS.github, label: 'GitHub' }],
    },
    certs: {
      short: 'Certificados',
      title: 'Certificados',
      message: 'Quatro certificados, sem código de credencial',
      period: null,
      problem: 'Listar formação complementar sem inventar ID, carga horária ou nota.',
      approach:
        'AWS ML Engineer (Amazon Web Services, janeiro de 2026). Building AI Solutions Using Advanced Algorithms and Open Source Frameworks (IBM, julho de 2025). Decentralized Finance (CFTE). Google Analytics (Google).',
      result: 'CFTE e Google Analytics não têm mês informado. Nenhum item traz código de verificação.',
      links: [],
    },
  },
  repos: [
    {
      id: 'vale',
      name: 'Projeto-Vale',
      href: LINKS.vale,
      node: 'vale',
      file: 'readme',
      kind: 'Python',
      summary:
        'Priorização diária de 47 equipamentos pelo risco de alerta “Don’t Go” em 4 horas. Precision@15 81,3%, Recall@15 88,6%, Lift 2,50×.',
    },
    {
      id: 'civil',
      name: 'Civil-Engineering',
      href: LINKS.civil,
      node: 'vision',
      file: 'readme',
      kind: 'TensorFlow/Keras',
      summary: 'Inspeção de defeitos em pavimento e concreto com MobileNetV2 e EfficientNetB0.',
    },
    {
      id: 'cad',
      name: 'awesome-cad-mcp',
      href: LINKS.cad,
      node: 'oss',
      file: 'readme',
      kind: 'MCP',
      summary:
        'Diretório curado de servidores MCP para AutoCAD, Revit, Archicad, Rhino, Blender e CAD/BIM.',
    },
    {
      id: 'agentic',
      name: 'Agentic-AI',
      href: LINKS.agentic,
      node: 'oss',
      file: 'readme',
      kind: 'Python',
      summary: 'Repositório público em Python.',
    },
    {
      id: 'ifb',
      name: 'IFB-Project-Civil-Enginering',
      href: LINKS.ifb,
      node: 'oss',
      file: 'readme',
      kind: 'Python',
      summary: 'Repositório público em Python. O nome conserva a grafia do GitHub.',
    },
    {
      id: 'nn',
      name: 'Neural-Networks',
      href: LINKS.github,
      node: 'oss',
      file: 'readme',
      kind: null,
      summary: 'Listado no perfil. O link abre github.com/LuccaRomagnolli, não uma pasta presumida.',
    },
    {
      id: 'ml',
      name: 'Machine-Learning',
      href: LINKS.github,
      node: 'oss',
      file: 'readme',
      kind: null,
      summary: 'Listado no perfil. O link abre github.com/LuccaRomagnolli, não uma pasta presumida.',
    },
  ],
  topics: topicPt,
  metrics: metricsPt,
  certs: [
    { id: 'aws', name: 'AWS ML Engineer', issuer: 'Amazon Web Services', when: 'jan 2026' },
    {
      id: 'ibm',
      name: 'Building AI Solutions Using Advanced Algorithms and Open Source Frameworks',
      issuer: 'IBM',
      when: 'jul 2025',
    },
    { id: 'cfte', name: 'Decentralized Finance', issuer: 'CFTE', when: null },
    { id: 'ga', name: 'Google Analytics', issuer: 'Google', when: null },
  ],
  posts: [
    {
      id: 'consulting',
      period: 'Out 2026 — atual',
      title: 'Consultor de IA e Gêmeos Digitais',
      org: null,
      place: null,
      points: [
        'Consultoria em soluções de IA e gêmeos digitais para projetos de capital e infraestrutura.',
        'Também informado: Staff, jun 2026 – nov 2026.',
      ],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'vale-program',
      period: 'Fev – jul 2026',
      title: 'Desenvolver Vale — Análise de Dados Avançada',
      org: 'Universidade de Brasília (UnB)',
      place: null,
      points: ['Programa de análise de dados avançada.', 'O sistema da frota está em Projeto-Vale.'],
      jump: 'vale',
      jumpLabel: 'Abrir Projeto-Vale',
    },
    {
      id: 'safra',
      period: 'Abr – jun 2026',
      title: 'Estágio em Engenharia',
      org: 'Boa Safra',
      place: 'Brasília',
      points: [],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'manhattan',
      period: 'Jan 2025 – mai 2026',
      title: 'Co-Owner & Tech',
      org: 'Manhattan Vistos e Assessoria Consular',
      place: null,
      points: [
        'Automação da geração de contratos em LaTeX.',
        'Agente de IA baseado em GPT para coletar e qualificar dados de clientes.',
      ],
      jump: 'agents',
      jumpLabel: 'Abrir o arquivo da Manhattan Vistos',
    },
    {
      id: 'caesb',
      period: 'Nov 2024 – mar 2026',
      title: 'Estágio em Engenharia Civil',
      org: 'CAESB',
      place: null,
      points: [
        'Análise de dados de obras em Excel.',
        'Geoprocessamento no ArcGIS Pro.',
        'Inspeções de campo.',
        'Projetos hidrossanitários no AutoCAD.',
      ],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'unb',
      period: 'Mar 2023 – dez 2028',
      title: 'Bacharelado em Engenharia Civil',
      org: 'Universidade de Brasília (UnB)',
      place: 'Brasília',
      points: ['Intervalo informado: março de 2023 a dezembro de 2028.'],
      jump: 'about',
      jumpLabel: 'Abrir README.md',
    },
  ],
  languages: [
    { id: 'pt', name: 'Português', level: 'Nativo', width: 100 },
    { id: 'en', name: 'Inglês', level: 'Avançado', width: 68 },
    { id: 'es', name: 'Espanhol', level: 'Básico', width: 34 },
  ],
  backbones: [
    { id: 'mobilenet', name: 'MobileNetV2' },
    { id: 'efficientnet', name: 'EfficientNetB0' },
  ],
};

const en: Copy = {
  ui: {
    owner: 'LuccaRomagnolli',
    repo: 'portfolio',
    search: 'Search',
    searchLabel: 'Search this page',
    checks: 'verified',
    checksDone: 'verified',
    code: 'Code',
    commits: 'Commits',
    close: 'Close',
    problem: 'Problem',
    approach: 'Approach',
    result: 'Verified result',
    pinned: 'Pinned',
    topicsTitle: 'Topics',
    topicsLead: 'Qualities and stack. A filter only hides what is outside that group.',
    topicsHint: 'Pick a topic to see where it comes from.',
    related: 'Linked to',
    certsTitle: 'Certifications',
    certsLead: 'Four stated items. No credential ID.',
    certSelect: 'Select a certificate.',
    noDate: 'Month not stated.',
    noCredential: 'No credential ID on this page.',
    experience: 'Experience',
    experienceLead: 'Role, period, and what was described. Some intervals overlap.',
    also: 'Also in this repo',
    graphLead: 'Reading order, from civil engineering to digital twins. The refs belong to this page.',
    heatLead: 'Eight parts. Green marks what you have opened.',
    passedTitle: '8/8 files opened',
    passedBody: 'This page has been read through. The public channels are these two.',
    command: 'Search or jump to…',
    commandLabel: 'Search',
    noResults: 'No matches.',
    groups: {
      pages: 'Files',
      repos: 'Repositories',
      certs: 'Certifications',
      topics: 'Topics',
      experience: 'Experience',
    },
    topicGroups: {
      all: 'All',
      quality: 'Qualities',
      data: 'Data and models',
      ship: 'Delivery',
      ai: 'AI',
      field: 'Engineering',
    },
    defaultBranch: 'default',
    branchLabel: 'Branch',
    languages: 'Languages',
    levelNote: 'Stated level, not an exam score.',
    location: 'Brasília',
    readme: 'Open README.md',
    headline: 'AI & Digital Twins Consultant | Civil Engineering | Machine Learning',
    quoteGloss: '',
    openFile: 'Open',
    metricNote: 'Reported figures. Selecting a field does not rescore the model.',
    metricPick: 'Select a field.',
    baseline: '1.00 · no gain',
    reportedLift: '2.50× · reported',
    liftNote: 'Lift is not a percentage. The bar only compares 2.50 with 1.00.',
    cutShow: 'Mark the 15 slots in the cut',
    cutHide: 'Hide the cut',
    cutNote:
      '15 of 47 is the size of the @15 cut. The cells are not identified equipment, and position is not a ranking.',
    modelNote: 'Backbone used for transfer learning. No accuracy was stated.',
    accuracy: 'reported_accuracy: null',
    profileCta: 'Profile',
    repoCta: 'Repository',
    fileLabel: 'File',
    pathLabel: 'Path',
    skip: 'Skip to content',
    paletteHint: '↑↓ move · Enter opens · Esc closes',
    selectBackbone: 'Backbone',
    stackLead: 'What went into training and delivery on Projeto Vale.',
    jsonLead: 'metrics.json · reported fields',
  },
  nodes: {
    about: {
      short: 'Civil',
      title: 'About',
      message: 'Civil Engineering at the University of Brasília',
      period: 'Mar 2023 – Dec 2028',
      problem: 'Read the problem in the physical system before choosing the tool.',
      approach:
        'B.Sc. in Civil Engineering at the University of Brasília (UnB), in Brasília, from March 2023 to December 2028. Portuguese native, English advanced, Spanish basic.',
      result: 'The public channels on this page are LinkedIn and GitHub. No email or phone is published here.',
      links: [
        { href: LINKS.linkedin, label: 'LinkedIn' },
        { href: LINKS.github, label: 'GitHub' },
      ],
    },
    stack: {
      short: 'Data',
      title: 'Stack',
      message: 'From civil engineering to the modeling tools',
      period: null,
      problem: 'The stack only means something next to the work that uses it.',
      approach:
        'Five qualities show up in what is described: bridging physical engineering and AI, end-to-end delivery, leakage-free temporal rigor, collaboration in Portuguese and English, and rapid prototyping.',
      result:
        'Python, SQL, pandas, scikit-learn, LightGBM, XGBoost, Optuna, SHAP, TensorFlow/Keras, FastAPI, MLflow, MLOps, LLMs, RAG, AI Agents, Computer Vision, Digital Twins, AutoCAD, BIM, ArcGIS Pro, Git, and LaTeX. No invented years of practice.',
      links: [],
    },
    vale: {
      short: 'Vale',
      title: 'Projeto Vale',
      message: 'Daily ranking of 47 fleet equipment units',
      period: 'Feb – Jul 2026',
      problem:
        'Each day, rank 47 mining-fleet equipment units by the risk of a critical “Don’t Go” alert within 4 hours.',
      approach:
        'Trained on {cycles} operating cycles, with 44 past-only features and a 70/15/15 temporal embargo split. Families: LightGBM, XGBoost, and HistGradientBoosting, with Optuna and SHAP. Delivery: a Python pipeline, a FastAPI operational console, drift monitoring, pytest, mypy, and MLflow. Desenvolver Vale program, at UnB.',
      result: 'Precision@15 of {precision}, Recall@15 of {recall}, and Lift of {lift}.',
      links: [{ href: LINKS.vale, label: 'Projeto-Vale' }],
    },
    vision: {
      short: 'Vision',
      title: 'Visual inspection',
      message: 'Pavement and concrete defects',
      period: null,
      problem: 'Inspect pavement and concrete defects from images.',
      approach: 'Transfer learning with MobileNetV2 and EfficientNetB0, in TensorFlow/Keras.',
      result: 'The Civil-Engineering repository records that study. No accuracy is stated here.',
      links: [{ href: LINKS.civil, label: 'Civil-Engineering' }],
    },
    agents: {
      short: 'Agents',
      title: 'Manhattan Vistos',
      message: 'LaTeX contracts and an agent for client data',
      period: 'Jan 2025 – May 2026',
      problem: 'Generate contracts and qualify client data in consular-services work.',
      approach:
        'Automated contract generation in LaTeX. A GPT-based AI agent to collect and qualify client data.',
      result:
        'Co-Owner & Tech at Manhattan Vistos e Assessoria Consular, from January 2025 to May 2026. No contract count or qualification rate.',
      links: [],
    },
    log: {
      short: 'Timeline',
      title: 'Experience',
      message: 'AI and digital twins consulting, and the rest of the line',
      period: 'Oct 2026 – Present',
      problem: 'Show the experience without filling gaps, and without ignoring periods that overlap.',
      approach:
        'The latest role is consulting on AI and digital twin solutions for capital projects and infrastructure, from October 2026 to the present. Staff, from June to November 2026, is also listed. An employer name is not on this page.',
      result:
        'The same file lists Desenvolver Vale, Boa Safra, Manhattan Vistos e Assessoria Consular, CAESB, and the B.Sc. at UnB, with the period and the facts that were described.',
      links: [
        { href: LINKS.linkedin, label: 'LinkedIn' },
        { href: LINKS.github, label: 'GitHub' },
      ],
    },
    oss: {
      short: 'Code',
      title: 'Public code',
      message: 'Repositories and an MCP directory for CAD/BIM',
      period: null,
      problem: 'Keep tools and studies at public addresses, without inventing a URL.',
      approach:
        'awesome-cad-mcp is a curated directory of MCP servers for AutoCAD, Revit, Archicad, Rhino, Blender, and CAD/BIM. Agentic-AI and IFB-Project-Civil-Enginering are Python repositories. Neural-Networks and Machine-Learning are listed by name.',
      result:
        'Three repositories open the confirmed folder. Neural-Networks and Machine-Learning open the profile github.com/LuccaRomagnolli, without a guessed folder path.',
      links: [{ href: LINKS.github, label: 'GitHub' }],
    },
    certs: {
      short: 'Certs',
      title: 'Certifications',
      message: 'Four certificates, no credential ID',
      period: null,
      problem: 'List further study without inventing an ID, course hours, or a score.',
      approach:
        'AWS ML Engineer (Amazon Web Services, January 2026). Building AI Solutions Using Advanced Algorithms and Open Source Frameworks (IBM, July 2025). Decentralized Finance (CFTE). Google Analytics (Google).',
      result: 'CFTE and Google Analytics have no month stated. None of these items includes a verification code.',
      links: [],
    },
  },
  repos: [
    {
      id: 'vale',
      name: 'Projeto-Vale',
      href: LINKS.vale,
      node: 'vale',
      file: 'readme',
      kind: 'Python',
      summary:
        'Daily ranking of 47 equipment units by the risk of a “Don’t Go” alert within 4 hours. Precision@15 81.3%, Recall@15 88.6%, Lift 2.50×.',
    },
    {
      id: 'civil',
      name: 'Civil-Engineering',
      href: LINKS.civil,
      node: 'vision',
      file: 'readme',
      kind: 'TensorFlow/Keras',
      summary: 'Pavement and concrete defect inspection with MobileNetV2 and EfficientNetB0.',
    },
    {
      id: 'cad',
      name: 'awesome-cad-mcp',
      href: LINKS.cad,
      node: 'oss',
      file: 'readme',
      kind: 'MCP',
      summary:
        'Curated directory of MCP servers for AutoCAD, Revit, Archicad, Rhino, Blender, and CAD/BIM.',
    },
    {
      id: 'agentic',
      name: 'Agentic-AI',
      href: LINKS.agentic,
      node: 'oss',
      file: 'readme',
      kind: 'Python',
      summary: 'Public Python repository.',
    },
    {
      id: 'ifb',
      name: 'IFB-Project-Civil-Enginering',
      href: LINKS.ifb,
      node: 'oss',
      file: 'readme',
      kind: 'Python',
      summary: 'Public Python repository. The name keeps the GitHub spelling.',
    },
    {
      id: 'nn',
      name: 'Neural-Networks',
      href: LINKS.github,
      node: 'oss',
      file: 'readme',
      kind: null,
      summary: 'Named on the profile. The link opens github.com/LuccaRomagnolli, not a guessed folder.',
    },
    {
      id: 'ml',
      name: 'Machine-Learning',
      href: LINKS.github,
      node: 'oss',
      file: 'readme',
      kind: null,
      summary: 'Named on the profile. The link opens github.com/LuccaRomagnolli, not a guessed folder.',
    },
  ],
  topics: topicEn,
  metrics: metricsEn,
  certs: [
    { id: 'aws', name: 'AWS ML Engineer', issuer: 'Amazon Web Services', when: 'Jan 2026' },
    {
      id: 'ibm',
      name: 'Building AI Solutions Using Advanced Algorithms and Open Source Frameworks',
      issuer: 'IBM',
      when: 'Jul 2025',
    },
    { id: 'cfte', name: 'Decentralized Finance', issuer: 'CFTE', when: null },
    { id: 'ga', name: 'Google Analytics', issuer: 'Google', when: null },
  ],
  posts: [
    {
      id: 'consulting',
      period: 'Oct 2026 – Present',
      title: 'AI & Digital Twins Consultant',
      org: null,
      place: null,
      points: [
        'Consulting on AI and digital twin solutions for capital projects and infrastructure.',
        'Also listed: Staff, Jun 2026 – Nov 2026.',
      ],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'vale-program',
      period: 'Feb – Jul 2026',
      title: 'Desenvolver Vale — Advanced Data Analysis',
      org: 'University of Brasília (UnB)',
      place: null,
      points: ['Advanced data analysis program.', 'The fleet system lives in Projeto-Vale.'],
      jump: 'vale',
      jumpLabel: 'Open Projeto-Vale',
    },
    {
      id: 'safra',
      period: 'Apr – Jun 2026',
      title: 'Engineering Intern',
      org: 'Boa Safra',
      place: 'Brasília',
      points: [],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'manhattan',
      period: 'Jan 2025 – May 2026',
      title: 'Co-Owner & Tech',
      org: 'Manhattan Vistos e Assessoria Consular',
      place: null,
      points: [
        'Automated contract generation in LaTeX.',
        'GPT-based AI agent to collect and qualify client data.',
      ],
      jump: 'agents',
      jumpLabel: 'Open the Manhattan Vistos file',
    },
    {
      id: 'caesb',
      period: 'Nov 2024 – Mar 2026',
      title: 'Civil Engineering Intern',
      org: 'CAESB',
      place: null,
      points: [
        'Excel analysis of works data.',
        'ArcGIS Pro geoprocessing.',
        'Field inspections.',
        'AutoCAD hydrosanitary designs.',
      ],
      jump: null,
      jumpLabel: null,
    },
    {
      id: 'unb',
      period: 'Mar 2023 – Dec 2028',
      title: 'B.Sc. in Civil Engineering',
      org: 'University of Brasília (UnB)',
      place: 'Brasília',
      points: ['Stated interval: March 2023 to December 2028.'],
      jump: 'about',
      jumpLabel: 'Open README.md',
    },
  ],
  languages: [
    { id: 'pt', name: 'Portuguese', level: 'Native', width: 100 },
    { id: 'en', name: 'English', level: 'Advanced', width: 68 },
    { id: 'es', name: 'Spanish', level: 'Basic', width: 34 },
  ],
  backbones: [
    { id: 'mobilenet', name: 'MobileNetV2' },
    { id: 'efficientnet', name: 'EfficientNetB0' },
  ],
};

export const copy: Record<Lang, Copy> = { pt, en };

export function formatInt(value: number, lang: Lang) {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(value);
}

export function formatPct(value: number, lang: Lang) {
  const digits = value.toFixed(1);
  return lang === 'pt' ? `${digits.replace('.', ',')}%` : `${digits}%`;
}

export function formatLift(lang: Lang) {
  return lang === 'pt' ? `${VALE.liftLabel.replace('.', ',')}×` : `${VALE.liftLabel}×`;
}

export function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}

export function valeVars(lang: Lang) {
  return {
    cycles: formatInt(VALE.cycles, lang),
    precision: formatPct(VALE.precisionAt15, lang),
    recall: formatPct(VALE.recallAt15, lang),
    lift: formatLift(lang),
  };
}

export function isNodeId(value: string): value is NodeId {
  return (NODE_ORDER as string[]).includes(value);
}
