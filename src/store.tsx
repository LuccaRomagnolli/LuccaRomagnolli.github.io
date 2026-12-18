import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  copy,
  isNodeId,
  NODES,
  type FileId,
  type Lang,
  type NodeId,
  type TopicGroup,
} from './content';

const STORAGE = 'lr-portfolio-v2';

interface Save {
  explored?: string[];
  lang?: Lang;
}

export interface Store {
  lang: Lang;
  t: (typeof copy)['pt'];
  explored: Set<NodeId>;
  node: NodeId | null;
  file: FileId | null;
  branch: string;
  branchOpen: boolean;
  palette: boolean;
  query: string;
  paletteIndex: number;
  browser: 'code' | 'commits';
  topic: string | null;
  group: TopicGroup | 'all';
  cert: string | null;
  post: string | null;
  repo: string | null;
  metric: string;
  showCut: boolean;
  backbone: string;
  collapsed: Set<string>;
  setLang: (lang: Lang) => void;
  openNode: (id: NodeId, file?: FileId) => void;
  closeNode: () => void;
  setFile: (file: FileId) => void;
  setBranch: (branch: string) => void;
  setBranchOpen: (open: boolean) => void;
  setPalette: (open: boolean) => void;
  setQuery: (query: string) => void;
  setPaletteIndex: (index: number) => void;
  setBrowser: (browser: 'code' | 'commits') => void;
  pickTopic: (id: string) => void;
  setGroup: (group: TopicGroup | 'all') => void;
  pickCert: (id: string | null) => void;
  pickPost: (id: string | null) => void;
  pickRepo: (id: string, node: NodeId, file?: FileId) => void;
  setMetric: (key: string) => void;
  setShowCut: (show: boolean) => void;
  setBackbone: (id: string) => void;
  toggleDir: (id: string) => void;
  mark: (id: NodeId) => void;
}

const Ctx = createContext<Store | null>(null);

function boot() {
  const params = new URLSearchParams(window.location.search);
  let saved: Save | null = null;
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) saved = JSON.parse(raw) as Save;
  } catch {
    saved = null;
  }
  const lang: Lang =
    params.get('lang') === 'en' || params.get('lang') === 'pt'
      ? (params.get('lang') as Lang)
      : saved?.lang === 'en'
        ? 'en'
        : 'pt';
  const explored = (saved?.explored ?? []).filter(isNodeId);
  const at = params.get('at');
  const node = at && isNodeId(at) ? at : null;
  return { lang, explored, node };
}

export function Provider({ children }: { children: ReactNode }) {
  const initial = useRef<ReturnType<typeof boot> | null>(null);
  if (!initial.current) initial.current = boot();
  const [lang, setLangState] = useState<Lang>(initial.current.lang);
  const [exploredList, setExploredList] = useState<NodeId[]>(() => {
    const start = initial.current?.explored ?? [];
    const node = initial.current?.node;
    if (node && !start.includes(node)) return [...start, node];
    return start;
  });
  const [node, setNode] = useState<NodeId | null>(initial.current.node);
  const [file, setFileState] = useState<FileId | null>(
    initial.current.node ? NODES[initial.current.node].files[0].id : null,
  );
  const [branch, setBranch] = useState(
    initial.current.node ? (NODES[initial.current.node].branch ?? 'main') : 'main',
  );
  const [branchOpen, setBranchOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [query, setQueryState] = useState('');
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [browser, setBrowser] = useState<'code' | 'commits'>('commits');
  const [topic, setTopic] = useState<string | null>(null);
  const [group, setGroup] = useState<TopicGroup | 'all'>('all');
  const [cert, setCert] = useState<string | null>(null);
  const [post, setPost] = useState<string | null>(null);
  const [repo, setRepo] = useState<string | null>(null);
  const [metric, setMetric] = useState('precision_at_15');
  const [showCut, setShowCut] = useState(true);
  const [backbone, setBackbone] = useState('mobilenet');
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const explored = useMemo(() => new Set(exploredList), [exploredList]);
  const t = copy[lang];

  const mark = (id: NodeId) => {
    setExploredList((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const openNode = (id: NodeId, nextFile?: FileId) => {
    const meta = NODES[id];
    const fileId = nextFile && meta.files.some((item) => item.id === nextFile) ? nextFile : meta.files[0].id;
    setNode(id);
    setFileState(fileId);
    setBranch(meta.branch ?? 'main');
    setBranchOpen(false);
    setPalette(false);
    mark(id);
    window.requestAnimationFrame(() => {
      const mobile = window.matchMedia('(max-width: 919px)').matches;
      if (mobile) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('inspector')?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = 'LuccaRomagnolli/portfolio';
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    if (node) url.searchParams.set('at', node);
    else url.searchParams.delete('at');
    window.history.replaceState(null, '', url);
    try {
      localStorage.setItem(STORAGE, JSON.stringify({ lang, explored: exploredList }));
    } catch {
      /* ignore quota */
    }
  }, [lang, node, exploredList]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPalette(true);
        setQueryState('');
        setPaletteIndex(0);
        return;
      }
      if (event.key === '/' && !typing && !palette) {
        event.preventDefault();
        setPalette(true);
        setQueryState('');
        setPaletteIndex(0);
        return;
      }
      if (event.key === 'Escape') {
        if (palette) {
          setPalette(false);
          return;
        }
        if (branchOpen) {
          setBranchOpen(false);
          return;
        }
        if (node) setNode(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [palette, branchOpen, node]);

  useEffect(() => {
    const lock = palette || (node !== null && window.matchMedia('(max-width: 919px)').matches);
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [palette, node]);

  const value: Store = {
    lang,
    t,
    explored,
    node,
    file,
    branch,
    branchOpen,
    palette,
    query,
    paletteIndex,
    browser,
    topic,
    group,
    cert,
    post,
    repo,
    metric,
    showCut,
    backbone,
    collapsed,
    setLang: setLangState,
    openNode,
    closeNode: () => setNode(null),
    setFile: setFileState,
    setBranch: (next) => {
      setBranch(next);
      setBranchOpen(false);
    },
    setBranchOpen,
    setPalette: (open) => {
      setPalette(open);
      if (open) {
        setQueryState('');
        setPaletteIndex(0);
      }
    },
    setQuery: (next) => {
      setQueryState(next);
      setPaletteIndex(0);
    },
    setPaletteIndex,
    setBrowser,
    pickTopic: (id) => {
      setTopic(id);
      mark('stack');
    },
    setGroup,
    pickCert: (id) => {
      setCert(id);
      if (id) mark('certs');
    },
    pickPost: (id) => {
      setPost(id);
      if (id) mark('log');
    },
    pickRepo: (id, repoNode, repoFile) => {
      setRepo(id);
      openNode(repoNode, repoFile);
    },
    setMetric,
    setShowCut,
    setBackbone,
    toggleDir: (id) => {
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    mark,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const value = useContext(Ctx);
  if (!value) throw new Error('store missing');
  return value;
}
