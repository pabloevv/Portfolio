import { useState } from 'react';
import { IconLock, IconCpu, IconActivity, IconCalendar, IconNetwork, IconWorld } from '@tabler/icons-react';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../types';
import Architecture from '../components/Architecture';
const filters: ('All projects' | ProjectCategory)[] = ['All projects', 'Applied AI', 'Full-stack', 'Developer tools'];
const projectIcons = { openlm: IconCpu, pulso: IconActivity, corazon: IconWorld, nebula: IconCalendar, mcp: IconNetwork };

function RetrievalPreview() {
  const [scenario, setScenario] = useState<'grounded' | 'unrelated'>('grounded');
  return <div className="retrieval-preview">
    <div className="preview-top"><span className="mono">OPENLM / RETRIEVAL EXPLORER</span><span className="preview-label">Illustrative walkthrough</span></div>
    <div className="scenario-switch" aria-label="Choose a retrieval scenario"><button aria-pressed={scenario === 'grounded'} onClick={() => setScenario('grounded')}>Relevant context</button><button aria-pressed={scenario === 'unrelated'} onClick={() => setScenario('unrelated')}>No matching context</button></div>
    <Architecture compact steps={['Documents', 'BM25 / semantic', 'Context check', 'Cited answer']}/>
    <div className="retrieval-result" aria-live="polite"><span className={`result-indicator ${scenario}`} aria-hidden="true"/><div><strong>{scenario === 'grounded' ? 'Evidence travels with the answer.' : 'No context. No generation call.'}</strong><p>{scenario === 'grounded' ? 'Ranked passages retain document and page references for inspection.' : 'When no chunks are selected, the service returns a blocked response.'}</p></div><span className="mono result-code">{scenario === 'grounded' ? 'answered' : 'blocked'}</span></div>
  </div>;
}
export default function Projects({ onSelect }: { onSelect: (p: Project) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All projects');
  const visible = projects.filter(p => filter === 'All projects' || p.category === filter);
  return <section id="work" className="section work-section" aria-labelledby="work-title">
    <div className="section-heading"><div><p className="eyebrow">Selected engineering</p><h2 id="work-title">Useful systems.<br/><span className="muted">Visible decisions.</span></h2></div><p>Five projects, selected for what happens beneath the interface. Explore the architecture, evidence and tradeoffs.</p></div>
    <div className="filters" aria-label="Filter projects">{filters.map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}{f === 'All projects' && <span>05</span>}</button>)}</div>
    <div className="project-grid">{visible.map(p => {
      const Icon = projectIcons[p.id as keyof typeof projectIcons];
      return <article className={`project-card ${p.id === 'openlm' ? 'flagship' : ''}`} key={p.id}>
        <div className="project-top"><span className="project-symbol"><Icon size={23} stroke={1.75} aria-hidden="true"/></span><span className="project-status">{p.status}</span>{p.private && <span className="private-label"><IconLock size={13} stroke={1.75}/>Private</span>}</div>
        <div className="project-copy"><p className="eyebrow">{p.kicker}</p><h3>{p.name}</h3><p>{p.summary}</p></div>
        {p.id === 'openlm' ? <RetrievalPreview/> : <div className={`mini-system mini-${p.id}`} aria-hidden="true">{p.flow.slice(1, 4).map((step, i) => <span key={step}><span className="mini-node">{i === 1 ? <Icon size={24} stroke={1.75}/> : <span className="node-dot"/>}</span><small>{step}</small></span>)}</div>}
        <div className="project-bottom"><div className="tags">{p.stack.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div><button className="text-button" onClick={() => onSelect(p)} aria-label={`Explore ${p.name} case study`}>Explore case study<span className="button-plus" aria-hidden="true">+</span></button></div>
      </article>;
    })}</div>
    <p className="work-footnote">Source-informed case studies. Private code stays in GitHub; ICE work is described separately.</p>
  </section>;
}
