import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Header, Icon } from './controls.jsx';
import { loadRecords, plansFor, diagram, measurements } from '../audit/building-audit.js';

const filters = [
  ['all', '全部模型'],
  ['建筑', '建筑'],
  ['景观', '景观及构件'],
  ['document', '有单体公开资料'],
  ['unknown', '缺少独立建筑标高'],
  ['delta', '模型与参考数据存在差异'],
  ['plan', '平面差异较大'],
  ['estimated', '估算或校正高度'],
  ['recheck', '原有差异建筑复核'],
];
function matches(r, scope) {
  switch (scope) {
    case 'all':
      return true;
    case '建筑':
      return r.kind === '建筑';
    case '景观':
      return ['景观', '构件'].includes(r.kind);
    case 'document':
      return !!r.document;
    case 'unknown':
      return r.kind === '建筑' && r.check && r.check.publishedM == null;
    case 'delta':
      return !!r.check?.notes.length;
    case 'plan':
      return r.check?.mapIoU != null && r.check.mapIoU < 0.5;
    case 'estimated':
      return r.estimated || r.map_height_source?.endsWith('-roof-estimate');
    case 'recheck':
      return !!r.recheck;
  }
}
function Evidence({ row, thu }) {
  const ref = useRef(null);
  useEffect(() => {
    if (row.represented_by) return;
    let current = true;
    const host = ref.current;
    host.replaceChildren(measurements(row, thu));
    plansFor(thu)
      .then((plans) => {
        if (current) host.prepend(diagram(row, plans[row.id]));
      })
      .catch(() => {
        if (current) host.prepend('屋顶平面图暂时无法读取。');
      });
    return () => {
      current = false;
    };
  }, [row, thu]);
  if (row.represented_by)
    return (
      <p>
        该轮廓已并入主体。 <a href={'#id=' + encodeURIComponent(row.represented_by)}>查看主体核验记录</a> ·{' '}
        <a href={row.map_url}>地图记录</a>
      </p>
    );
  return <section class="evidence" ref={ref} />;
}
export function AuditView({ url }) {
  const thu = url.searchParams.get('campus') === 'thu';
  const target = new URLSearchParams(url.hash.slice(1)).get('id');
  const [records, setRecords] = useState(null),
    [error, setError] = useState(false),
    [retry, setRetry] = useState(0);
  const [query, setQuery] = useState(''),
    [scope, setScope] = useState('all'),
    [limit, setLimit] = useState(60),
    [opened, setOpened] = useState(target);
  const linked = useRef(null);
  useEffect(() => {
    let current = true;
    setError(false);
    setRecords(null);
    loadRecords(thu)
      .then((rows) => {
        if (current) setRecords(rows);
      })
      .catch(() => {
        if (current) setError(true);
      });
    return () => {
      current = false;
    };
  }, [thu, retry]);
  useEffect(() => {
    setQuery('');
    setScope('all');
    setOpened(target);
    setLimit(60);
  }, [target, thu]);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (records || []).filter(
      (r) => matches(r, scope) && (r.name + ' ' + r.id).toLowerCase().includes(q),
    );
  }, [query, scope, records]);
  const page = rows.slice(0, limit);
  const selected = target && rows.find((r) => r.id === target);
  if (selected && !page.includes(selected)) page.unshift(selected);
  useLayoutEffect(() => {
    if (linked.current && target) linked.current.scrollIntoView({ block: 'nearest' });
  }, [records, target]);
  return (
    <>
      <Header mode="audit" />
      <main class="audit-page">
        <div class="audit-heading">
          <div>
            <h2>逐栋核验</h2>
            <p>对照建筑轮廓、模型高度和公开资料。</p>
          </div>
          <nav class="audit-campus" aria-label="核验校园">
            {[
              ['北大', false],
              ['清华', true],
            ].map(([text, value]) => (
              <a
                key={text}
                aria-current={thu === value ? 'page' : undefined}
                href={'building-audit.html' + (value ? '?campus=thu' : '')}
              >
                {text}
              </a>
            ))}
          </nav>
        </div>
        <div class="audit-filters">
          <label>
            <Icon name="search" />
            <input
              id="search"
              type="search"
              value={query}
              placeholder="搜索楼名或地图编号"
              aria-label="搜索楼名或地图编号"
              onInput={(e) => {
                setQuery(e.currentTarget.value);
                setLimit(60);
              }}
            />
          </label>
          <select
            id="scope"
            aria-label="查看范围"
            value={scope}
            onChange={(e) => {
              setScope(e.currentTarget.value);
              setLimit(60);
            }}
          >
            {filters
              .filter(([k]) => !thu || !['建筑', '景观'].includes(k))
              .map(([k, t]) => (
                <option key={k} value={k}>
                  {t}
                </option>
              ))}
          </select>
        </div>
        <div class="audit-meta">
          <output id="count">
            {error
              ? '无法读取核验记录'
              : records
                ? '显示 ' + rows.length + ' / ' + records.length + ' 项'
                : '正在读取核验记录…'}
          </output>
          <div>
            <a href={thu ? 'art/tsinghua/buildings.csv' : 'data/building-audit.csv'} download>
              下载 CSV
            </a>{' '}
            · <a href="data/model-checks.json">网格量取表</a> · <a href="SOURCES.md">数据来源</a>
          </div>
        </div>
        {error && <button onClick={() => setRetry(retry + 1)}>重新读取</button>}
        <div id="list">
          {page.map((r) => (
            <details key={r.id} id={r.id} open={opened === r.id} ref={r.id === target ? linked : null}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpened(opened === r.id ? null : r.id);
                }}
              >
                <b>{r.name}</b>
                <span>{r.height_status}</span>
              </summary>
              {opened === r.id && <Evidence row={r} thu={thu} />}
            </details>
          ))}
        </div>
        {rows.length > limit && (
          <button class="more" onClick={() => setLimit(limit + 60)}>
            显示更多建筑
          </button>
        )}
        {records && !rows.length && <p>没有匹配的建筑。请尝试其他名称或查看范围。</p>}
      </main>
    </>
  );
}
