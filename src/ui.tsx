import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  BRANCHES,
  filePath,
  fill,
  LINKS,
  METRIC_ROWS,
  NODE_ORDER,
  NODES,
  RELATES,
  TOPICS,
  TREE,
  VALE,
  valeVars,
  QUOTE,
  type FileId,
  type NodeId,
} from './content';
import { IconBranch, IconCaret, IconCheck, IconCircle, IconFile, IconFolder, IconPin, IconSearch } from './icons';
import { useStore } from './store';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

function scrollTo(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function Ext({
  href,
  children,
  className,
}: {
  href: string;
  children: string;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function Shell() {
  const store = useStore();
  const done = store.explored.size === NODE_ORDER.length;
  return (
    <>
      <a className="skip" href="#content">
        {store.t.ui.skip}
      </a>
      <Header />
      {store.palette ? <Palette /> : null}
      <div className="layout" id="content">
        <Profile />
        <main>
          {done ? <Passed /> : null}
          <Pinned />
          <Explorer />
          {store.node ? <Inspector /> : null}
          <Topics />
          <Certs />
          <Experience />
        </main>
      </div>
    </>
  );
}

function Header() {
  const {
    t,
    lang,
    setLang,
    branch,
    branchOpen,
    setBranchOpen,
    setBranch,
    openNode,
    explored,
    setPalette,
  } = useStore();
  const ref = useRef<HTMLDivElement>(null);
  const done = explored.size === NODE_ORDER.length;

  useEffect(() => {
    if (!branchOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setBranchOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [branchOpen, setBranchOpen]);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a
          className="brand"
          href="#content"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('content');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            LR
          </span>
          <span className="brand-owner">{t.ui.owner}</span>
          <span className="brand-slash">/</span>
          <span className="brand-repo">{t.ui.repo}</span>
        </a>
        <div className="topbar-actions">
          <div className="branch" ref={ref}>
            <button
              type="button"
              className="btn"
              data-testid="branch-button"
              aria-expanded={branchOpen}
              aria-haspopup="menu"
              aria-label={t.ui.branchLabel}
              onClick={() => setBranchOpen(!branchOpen)}
            >
              <IconBranch />
              <span className="branch-name">{branch}</span>
              <IconCaret />
            </button>
            {branchOpen ? (
              <div className="branch-menu" role="menu">
                {BRANCHES.map((item) => (
                  <button
                    type="button"
                    role="menuitem"
                    key={item.id}
                    className={cx(branch === item.id && 'is-on')}
                    data-testid={`branch-${item.id}`}
                    onClick={() => {
                      if (item.node) openNode(item.node);
                      else setBranch('main');
                    }}
                  >
                    <span>{item.id}</span>
                    {item.id === 'main' ? <span className="tag">{t.ui.defaultBranch}</span> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <button
            type="button"
            className="search"
            data-testid="command-button"
            onClick={() => setPalette(true)}
            aria-label={t.ui.searchLabel}
          >
            <IconSearch />
            <span className="search-label">{t.ui.command}</span>
            <kbd>⌘K</kbd>
          </button>
          <div className="lang" role="group" aria-label={t.ui.languages}>
            <button type="button" data-testid="lang-pt" aria-pressed={lang === 'pt'} onClick={() => setLang('pt')}>
              PT
            </button>
            <button type="button" data-testid="lang-en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
              EN
            </button>
          </div>
          <p className={cx('checks', done && 'is-done')} data-testid="checks">
            {done ? <IconCheck /> : <IconCircle />}
            <span className="checks-count">
              {explored.size}/8
            </span>
            <span className="checks-word">{t.ui.checks}</span>
          </p>
        </div>
      </div>
    </header>
  );
}

interface Hit {
  key: string;
  group: 'pages' | 'repos' | 'certs' | 'topics' | 'experience';
  title: string;
  hint: string;
  run: () => void;
}

function Palette() {
  const store = useStore();
  const { t, query, setQuery, paletteIndex, setPaletteIndex, setPalette } = store;
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => buildHits(store), [store]);
  const active = hits[Math.min(paletteIndex, Math.max(hits.length - 1, 0))];

  useEffect(() => {
    input.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setPaletteIndex(Math.min(paletteIndex + 1, hits.length - 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setPaletteIndex(Math.max(paletteIndex - 1, 0));
      } else if (event.key === 'Enter' && active) {
        event.preventDefault();
        active.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, hits.length, paletteIndex, setPaletteIndex]);

  let lastGroup = '';

  return (
    <div className="palette-back" onMouseDown={() => setPalette(false)}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.commandLabel}
        data-testid="command-palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <input
          ref={input}
          data-testid="command-input"
          placeholder={t.ui.command}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-controls="command-results"
        />
        <div className="palette-list" id="command-results" role="listbox">
          {hits.length === 0 ? <p className="empty">{t.ui.noResults}</p> : null}
          {hits.map((hit, index) => {
            const show = hit.group !== lastGroup;
            lastGroup = hit.group;
            return (
              <div key={hit.key}>
                {show ? <p className="group-label">{t.ui.groups[hit.group]}</p> : null}
                <button
                  type="button"
                  role="option"
                  aria-selected={index === paletteIndex}
                  className={cx('palette-item', index === paletteIndex && 'is-on')}
                  onMouseMove={() => setPaletteIndex(index)}
                  onClick={() => hit.run()}
                >
                  <span>{hit.title}</span>
                  <small>{hit.hint}</small>
                </button>
              </div>
            );
          })}
        </div>
        <p className="palette-hint">{t.ui.paletteHint}</p>
      </div>
    </div>
  );
}

function buildHits(store: ReturnType<typeof useStore>): Hit[] {
  const { t, query, openNode, pickRepo, pickTopic, pickCert, pickPost, setPalette } = store;
  const q = query.trim().toLowerCase();
  const pages: Hit[] = NODE_ORDER.map((id) => ({
    key: `page-${id}`,
    group: 'pages',
    title: t.nodes[id].title,
    hint: NODES[id].path,
    run: () => openNode(id),
  }));
  const repos: Hit[] = t.repos.map((item) => ({
    key: `repo-${item.id}`,
    group: 'repos',
    title: item.name,
    hint: item.kind ?? t.ui.profileCta,
    run: () => pickRepo(item.id, item.node, item.file),
  }));
  const certs: Hit[] = t.certs.map((item) => ({
    key: `cert-${item.id}`,
    group: 'certs',
    title: item.name,
    hint: item.issuer,
    run: () => {
      pickCert(item.id);
      setPalette(false);
      scrollTo('certs');
    },
  }));
  const topics: Hit[] = TOPICS.map((item) => ({
    key: `topic-${item.id}`,
    group: 'topics',
    title: t.topics[item.id].label,
    hint: t.ui.topicGroups[item.group],
    run: () => {
      pickTopic(item.id);
      setPalette(false);
      scrollTo('skills');
    },
  }));
  const posts: Hit[] = t.posts.map((item) => ({
    key: `post-${item.id}`,
    group: 'experience',
    title: item.title,
    hint: item.period,
    run: () => {
      pickPost(item.id);
      setPalette(false);
      scrollTo('experience');
    },
  }));
  const all = [...pages, ...repos, ...certs, ...topics, ...posts];
  if (!q) return [...pages, ...repos];
  return all.filter((hit) => `${hit.title} ${hit.hint}`.toLowerCase().includes(q));
}

function Profile() {
  const { t, lang, openNode } = useStore();
  return (
    <aside className="profile" data-testid="profile">
      <div className="avatar" aria-hidden="true">
        LR
      </div>
      <h1>Lucca Romagnolli</h1>
      <p className="handle">{t.ui.owner}</p>
      <p className="headline">{t.ui.headline}</p>
      <blockquote>
        <p>{QUOTE}</p>
        {t.ui.quoteGloss ? <p className="gloss">{t.ui.quoteGloss}</p> : null}
      </blockquote>
      <button type="button" className="btn wide" onClick={() => openNode('about')}>
        {t.ui.readme}
      </button>
      <div className="profile-links">
        <Ext className="btn" href={LINKS.linkedin}>
          LinkedIn
        </Ext>
        <Ext className="btn" href={LINKS.github}>
          GitHub
        </Ext>
      </div>
      <ul className="meta">
        <li>{t.ui.location}</li>
        <li>{lang === 'pt' ? 'Engenharia Civil · UnB' : 'Civil Engineering · UnB'}</li>
      </ul>
      <h2>{t.ui.languages}</h2>
      <ul className="levels">
        {t.languages.map((item) => (
          <li key={item.id}>
            <span>{item.name}</span>
            <span>{item.level}</span>
            <span className="track" aria-hidden="true">
              <span style={{ width: `${item.width}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <p className="fine">{t.ui.levelNote}</p>
    </aside>
  );
}

function Passed() {
  const { t } = useStore();
  return (
    <section className="passed" data-testid="all-passed">
      <div>
        <strong>{t.ui.passedTitle}</strong>
        <p>{t.ui.passedBody}</p>
      </div>
      <div className="passed-links">
        <Ext href={LINKS.linkedin}>linkedin.com/in/luccaromagnolli</Ext>
        <Ext href={LINKS.github}>github.com/LuccaRomagnolli</Ext>
      </div>
    </section>
  );
}

function Pinned() {
  const { t, repo, pickRepo } = useStore();
  return (
    <section className="section" id="repos">
      <h2>
        <IconPin />
        {t.ui.pinned}
      </h2>
      <div className="repo-grid">
        {t.repos.map((item) => (
          <article key={item.id} className={cx('repo-card', repo === item.id && 'is-on')} data-testid={`repo-${item.id}`}>
            <div className="repo-top">
              <button type="button" onClick={() => pickRepo(item.id, item.node, item.file)}>
                {item.name}
              </button>
              <Ext href={item.href}>{item.href === LINKS.github ? t.ui.profileCta : t.ui.repoCta}</Ext>
            </div>
            <p>{item.summary}</p>
            {item.kind ? (
              <p className="kind">
                <i className={item.kind === 'Python' ? 'py' : ''} />
                {item.kind}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function Explorer() {
  const { t, browser, setBrowser } = useStore();
  return (
    <section className="section" aria-label={t.ui.commits}>
      <div className="browser">
        <div className="browser-bar">
          <div className="browser-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={browser === 'code'}
              onClick={() => setBrowser('code')}
            >
              {t.ui.code}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={browser === 'commits'}
              data-testid="tab-commits"
              onClick={() => setBrowser('commits')}
            >
              {t.ui.commits}
            </button>
          </div>
        </div>
        {browser === 'commits' ? <Commits /> : <Tree />}
      </div>
    </section>
  );
}

function Commits() {
  const { t, explored, node, openNode } = useStore();
  return (
    <div>
      <p className="lead">{t.ui.heatLead}</p>
      <div className="heat" data-testid="heat">
        {NODE_ORDER.map((id) => {
          const done = explored.has(id);
          const active = node === id;
          return (
            <button
              type="button"
              key={id}
              className="heat-cell"
              data-testid={`heat-${id}`}
              aria-pressed={active}
              onClick={() => openNode(id)}
            >
              <span className={cx('sq', done && 'is-done', active && 'is-active')} />
              <span>{t.nodes[id].short}</span>
            </button>
          );
        })}
      </div>
      <p className="lead">{t.ui.graphLead}</p>
      <ol className="commits">
        {NODE_ORDER.map((id) => {
          const meta = NODES[id];
          const copy = t.nodes[id];
          const active = node === id;
          return (
            <li key={id} className={id === 'oss' ? 'is-split' : undefined}>
              {id === 'oss' ? <p className="also">{t.ui.also}</p> : null}
              <button
                type="button"
                className={cx('commit', active && 'is-active', explored.has(id) && 'is-done')}
                data-testid={`commit-${id}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => openNode(id)}
              >
                <span className="rail" aria-hidden="true">
                  <i />
                </span>
                <span className="commit-body">
                  <span className="commit-top">
                    <span className="sha">{meta.sha}</span>
                    {meta.branch ? <span className="branch-tag">{meta.branch}</span> : <span className="branch-tag">main</span>}
                    {explored.has(id) ? (
                      <span className="ok">
                        <IconCheck />
                      </span>
                    ) : null}
                  </span>
                  <span className="msg">{copy.message}</span>
                  <span className="path">{meta.path}</span>
                  {copy.period ? <span className="when">{copy.period}</span> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Tree() {
  const { t, collapsed, toggleDir, node, file, openNode } = useStore();
  const rows = visibleTree(collapsed);
  return (
    <ul className="tree">
      {rows.map((item) =>
        item.kind === 'dir' ? (
          <li key={item.id} style={{ paddingLeft: 12 + item.depth * 16 }}>
            <button
              type="button"
              className="dir"
              aria-expanded={!collapsed.has(item.id)}
              onClick={() => toggleDir(item.id)}
            >
              <IconFolder open={!collapsed.has(item.id)} />
              {item.name}
            </button>
          </li>
        ) : (
          <li key={item.id} style={{ paddingLeft: 12 + item.depth * 16 }}>
            <button
              type="button"
              className={cx('file', node === item.node && file === item.file && 'is-on')}
              onClick={() => item.node && item.file && openNode(item.node, item.file)}
            >
              <IconFile />
              {item.name}
              <span className="sr-only">{t.ui.openFile}</span>
            </button>
          </li>
        ),
      )}
    </ul>
  );
}

function visibleTree(collapsed: Set<string>) {
  const rows = [];
  let hideDepth: number | null = null;
  for (const item of TREE) {
    if (hideDepth !== null) {
      if (item.depth > hideDepth) continue;
      hideDepth = null;
    }
    rows.push(item);
    if (item.kind === 'dir' && collapsed.has(item.id)) hideDepth = item.depth;
  }
  return rows;
}

function Inspector() {
  const store = useStore();
  const { t, node, file, closeNode, setFile } = store;
  const panel = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const inspector = panel.current;
    const header = document.querySelector('.topbar');
    if (!inspector || !(header instanceof HTMLElement)) return;
    const apply = () => {
      const mobile = window.matchMedia('(max-width: 919px)').matches;
      if (!mobile) {
        inspector.style.top = '';
        inspector.style.height = '';
        return;
      }
      const top = Math.round(header.getBoundingClientRect().height);
      inspector.style.top = `${top}px`;
      inspector.style.height = `calc(100dvh - ${top}px)`;
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [node, file]);
  if (!node || !file) return null;
  const meta = NODES[node];
  const path = filePath(node, file);
  return (
    <>
      <button type="button" className="backdrop" aria-hidden="true" tabIndex={-1} onClick={closeNode} />
      <section className="inspector" id="inspector" data-testid="inspector" aria-labelledby="blob-title" ref={panel}>
        <header className="inspector-bar">
          <h2 id="blob-title">{path}</h2>
          <button type="button" className="icon-btn" data-testid="close-inspector" onClick={closeNode} aria-label={t.ui.close}>
            ×
          </button>
        </header>
        <Tabs
          files={meta.files}
          current={file}
          onPick={(next) => setFile(next)}
        />
        <div className="inspector-scroll" key={`${node}-${file}`}>
          {file === 'readme' ? <Readme id={node} /> : null}
          {file === 'metrics' ? <Metrics /> : null}
          {file === 'stack' ? <StackFile id={node} /> : null}
          {file === 'models' ? <Models /> : null}
        </div>
      </section>
    </>
  );
}

function Tabs({
  files,
  current,
  onPick,
}: {
  files: { id: FileId; name: string }[];
  current: FileId;
  onPick: (id: FileId) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const root = ref.current;
    const el = root?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!root || !el) return;
    setBar({ x: el.offsetLeft, w: el.offsetWidth });
  }, [current, files]);

  return (
    <div className="tabs" role="tablist" ref={ref}>
      {files.map((item) => (
        <button
          type="button"
          key={item.id}
          role="tab"
          id={`tab-${item.name}`}
          aria-selected={item.id === current}
          onClick={() => onPick(item.id)}
        >
          {item.name}
        </button>
      ))}
      <span className="tab-bar" style={{ width: bar.w, transform: `translateX(${bar.x}px)` }} />
    </div>
  );
}

function Readme({ id }: { id: NodeId }) {
  const { t, lang } = useStore();
  const node = t.nodes[id];
  const vars = valeVars(lang);
  return (
    <article className="markdown">
      <h3>{t.ui.problem}</h3>
      <p>{fill(node.problem, vars)}</p>
      <h3>{t.ui.approach}</h3>
      <p>{fill(node.approach, vars)}</p>
      {id === 'about' ? (
        <blockquote>
          <p>{QUOTE}</p>
        </blockquote>
      ) : null}
      <h3>{t.ui.result}</h3>
      <p>{fill(node.result, vars)}</p>
      {id === 'oss' ? <RepoList /> : null}
      {id === 'certs' ? <CertJson /> : null}
      {id === 'log' ? <Feed /> : null}
      {node.links.length > 0 ? (
        <ul className="link-list">
          {node.links.map((link) => (
            <li key={link.href}>
              <Ext href={link.href}>{link.label}</Ext>
              <span>{link.href.replace('https://', '')}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function RepoList() {
  const { t, repo, pickRepo } = useStore();
  return (
    <ul className="repo-list">
      {t.repos.map((item) => (
        <li key={item.id} className={cx(repo === item.id && 'is-on')}>
          <button type="button" onClick={() => pickRepo(item.id, item.node, item.file)}>
            {item.name}
          </button>
          <p>{item.summary}</p>
          <Ext href={item.href}>{item.href.replace('https://', '')}</Ext>
        </li>
      ))}
    </ul>
  );
}

function Metrics() {
  const { t, metric, setMetric, showCut, setShowCut } = useStore();
  const row = METRIC_ROWS.find((item) => item.key === metric) ?? METRIC_ROWS[0];
  return (
    <div className="metrics">
      <p className="lead">{t.ui.jsonLead}</p>
      <div className="code" role="list">
        <div className="line">
          <span className="ln" />
          <span className="src">{'{'}</span>
        </div>
        {METRIC_ROWS.map((item, index) => (
          <button
            type="button"
            key={item.key}
            className={cx('line', metric === item.key && 'is-on')}
            data-testid={`metric-${item.key}`}
            onClick={() => setMetric(item.key)}
          >
            <span className="ln">{index + 1}</span>
            <span className="src">
              <span className="key">"{item.key}"</span>
              <span>: </span>
              <span className={item.kind === 'str' ? 'str' : item.kind === 'bool' ? 'bool' : 'num'}>{item.value}</span>
              {index < METRIC_ROWS.length - 1 ? ',' : ''}
            </span>
          </button>
        ))}
        <div className="line">
          <span className="ln" />
          <span className="src">{'}'}</span>
        </div>
      </div>
      <div className="metric-detail" data-testid="metric-detail">
        <p>{t.metrics[row.key]}</p>
        <p className="fine">{t.ui.metricNote}</p>
        {row.bar !== null ? (
          <div className="bar-block">
            <div className="bar-label">
              <span>{row.key}</span>
              <span className="mono">{row.value}%</span>
            </div>
            <div className="bar-track">
              <span style={{ width: `${row.bar}%` }} />
            </div>
          </div>
        ) : null}
        {row.key === 'lift' ? (
          <div className="bar-block">
            <div className="bar-label">
              <span>{t.ui.baseline}</span>
            </div>
            <div className="bar-track">
              <span className="muted-bar" style={{ width: '40%' }} />
            </div>
            <div className="bar-label">
              <span>{t.ui.reportedLift}</span>
            </div>
            <div className="bar-track">
              <span style={{ width: '100%' }} />
            </div>
            <p className="fine">{t.ui.liftNote}</p>
          </div>
        ) : null}
      </div>
      <div className="cut">
        <button type="button" className="btn" data-testid="cut-toggle" aria-pressed={showCut} onClick={() => setShowCut(!showCut)}>
          {showCut ? t.ui.cutHide : t.ui.cutShow}
        </button>
        <p className="fine">{t.ui.cutNote}</p>
        <div className="fleet" aria-hidden="true">
          {Array.from({ length: VALE.equipment }, (_, index) => (
            <i key={index} className={showCut && index < VALE.cut ? 'is-cut' : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StackFile({ id }: { id: NodeId }) {
  const { t, topic, pickTopic } = useStore();
  if (id === 'vale') {
    const lines = [
      'families:',
      '  - LightGBM',
      '  - XGBoost',
      '  - HistGradientBoosting',
      'tuning: Optuna',
      'explainability: SHAP',
      `split: ${VALE.split}`,
      'temporal_embargo: true',
      `past_only_features: ${VALE.features}`,
      'delivery: [Python, FastAPI, drift monitoring, pytest, mypy, MLflow]',
    ];
    return (
      <div className="metrics">
        <p className="lead">{t.ui.stackLead}</p>
        <pre className="code static">{lines.join('\n')}</pre>
      </div>
    );
  }
  return (
    <div className="metrics">
      <p className="lead">{t.ui.topicsLead}</p>
      <div className="code">
        {TOPICS.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={cx('line', topic === item.id && 'is-on')}
            onClick={() => pickTopic(item.id)}
          >
            <span className="ln">{index + 1}</span>
            <span className="src">
              <span className="key">{item.id}</span>
              <span>: </span>
              <span className="str">{t.topics[item.id].label}</span>
            </span>
          </button>
        ))}
      </div>
      {topic ? (
        <p className="note" data-testid="stack-note">
          {t.topics[topic].note}
        </p>
      ) : (
        <p className="fine">{t.ui.topicsHint}</p>
      )}
    </div>
  );
}

function Models() {
  const store = useStore();
  const { t, backbone, setBackbone } = store;
  return (
    <div className="metrics">
      <div className="code static">
        <pre>{`task: ${
          store.lang === 'pt'
            ? 'inspeção de defeitos em pavimento e concreto'
            : 'pavement and concrete defect inspection'
        }
method: transfer learning
framework: TensorFlow/Keras
reported_accuracy: null`}</pre>
      </div>
      <p className="lead">{t.ui.selectBackbone}</p>
      <div className="filters">
        {t.backbones.map((item) => (
          <button
            type="button"
            key={item.id}
            className={cx('chip', backbone === item.id && 'is-on')}
            data-testid={`backbone-${item.id}`}
            aria-pressed={backbone === item.id}
            onClick={() => setBackbone(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="note">{t.ui.modelNote}</p>
      <p className="mono fine">{t.ui.accuracy}</p>
    </div>
  );
}

function Topics() {
  const { t, group, setGroup, topic, pickTopic } = useStore();
  const groups = ['all', 'quality', 'data', 'ship', 'ai', 'field'] as const;
  const visible = TOPICS.filter((item) => group === 'all' || item.group === group);
  const related = new Set(topic ? RELATES[topic] : []);
  return (
    <section className="section" id="skills">
      <h2>{t.ui.topicsTitle}</h2>
      <p className="lead">{t.ui.topicsLead}</p>
      <div className="filters" role="toolbar" aria-label={t.ui.topicsTitle}>
        {groups.map((id) => (
          <button
            type="button"
            key={id}
            className={cx('chip', group === id && 'is-on')}
            data-testid={`filter-${id}`}
            aria-pressed={group === id}
            onClick={() => setGroup(id)}
          >
            {t.ui.topicGroups[id]}
          </button>
        ))}
      </div>
      <div className="topics">
        {visible.map((item) => (
          <button
            type="button"
            key={item.id}
            className={cx('chip', topic === item.id && 'is-on', related.has(item.id) && 'is-related')}
            data-testid={`topic-${item.id}`}
            aria-pressed={topic === item.id}
            onClick={() => pickTopic(item.id)}
          >
            {t.topics[item.id].label}
          </button>
        ))}
      </div>
      {topic ? (
        <div className="note" data-testid="topic-note">
          <strong>{t.topics[topic].label}</strong>
          <p>{t.topics[topic].note}</p>
          {related.size > 0 ? (
            <p className="fine">
              {t.ui.related}:{' '}
              {[...related]
                .map((id) => t.topics[id]?.label)
                .filter(Boolean)
                .join(', ')}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="fine">{t.ui.topicsHint}</p>
      )}
    </section>
  );
}

function Certs() {
  const { t, cert, pickCert, explored } = useStore();
  const current = t.certs.find((item) => item.id === cert);
  return (
    <section className="section" id="certs">
      <h2>{t.ui.certsTitle}</h2>
      <p className="lead">{t.ui.certsLead}</p>
      <div className="cert-grid">
        {t.certs.map((item) => (
          <button
            type="button"
            key={item.id}
            className={cx('cert', cert === item.id && 'is-on')}
            data-testid={`cert-${item.id}`}
            aria-pressed={cert === item.id}
            onClick={() => pickCert(cert === item.id ? null : item.id)}
          >
            <span className={cx('cert-mark', explored.has('certs') && cert === item.id && 'is-done')}>
              {cert === item.id ? <IconCheck /> : <IconCircle />}
            </span>
            <span>
              <strong>{item.name}</strong>
              <span className="fine">
                {item.issuer}
                {item.when ? ` · ${item.when}` : ''}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p className="fine" data-testid="cert-detail">
        {current ? `${current.when ? '' : `${t.ui.noDate} `}${t.ui.noCredential}` : t.ui.certSelect}
      </p>
    </section>
  );
}

function CertJson() {
  const { t, cert, pickCert } = useStore();
  return (
    <div className="code">
      {t.certs.map((item, index) => (
        <button
          type="button"
          key={item.id}
          className={cx('line', cert === item.id && 'is-on')}
          onClick={() => pickCert(item.id)}
        >
          <span className="ln">{index + 1}</span>
          <span className="src">
            <span className="key">{item.id}</span>
            <span className="str">
              {' '}
              {item.name} · {item.issuer}
              {item.when ? ` · ${item.when}` : ''}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Experience() {
  const { t } = useStore();
  return (
    <section className="section" id="experience">
      <h2>{t.ui.experience}</h2>
      <p className="lead">{t.ui.experienceLead}</p>
      <Feed testIds />
    </section>
  );
}

function Jump({
  jump,
  label,
  openNode,
}: {
  jump: NodeId;
  label: string;
  openNode: (id: NodeId) => void;
}) {
  return (
    <button type="button" className="text-btn" onClick={() => openNode(jump)}>
      {label}
    </button>
  );
}

function Feed({ testIds = false }: { testIds?: boolean }) {
  const { t, post, pickPost, openNode } = useStore();
  return (
    <ol className="feed">
      {t.posts.map((item) => {
        const open = post === item.id;
        return (
          <li key={item.id}>
            <span className="rail" aria-hidden="true">
              <i />
            </span>
            <div className={cx('entry', open && 'is-on')}>
              <button
                type="button"
                className="entry-hit"
                data-testid={testIds ? `post-${item.id}` : undefined}
                aria-expanded={open}
                onClick={() => pickPost(open ? null : item.id)}
              >
                <span className="when">{item.period}</span>
                <span className="msg">{item.title}</span>
                <span className="path">
                  {[item.org, item.place].filter(Boolean).join(' · ')}
                </span>
              </button>
              {open && item.points.length > 0 ? (
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              {open && item.jump && item.jumpLabel ? (
                <Jump jump={item.jump} label={item.jumpLabel} openNode={openNode} />
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
