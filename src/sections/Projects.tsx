import { useState } from 'react';
import { IconPlus, IconCpu, IconActivity, IconCalendar, IconNetwork, IconWorld } from '@tabler/icons-react';
import { useLanguage } from '../hooks/useLanguage';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../types';
import Architecture from '../components/Architecture';
const filters: ('All projects' | ProjectCategory)[] = ['All projects', 'Applied AI', 'Full-stack', 'Developer tools'];
const projectIcons = { openlm: IconCpu, pulso: IconActivity, corazon: IconWorld, nebula: IconCalendar, mcp: IconNetwork };
function RetrievalPreview() {
    const { t } = useLanguage();
    const [scenario, setScenario] = useState<'grounded' | 'unrelated'>('grounded');
    return <div className="retrieval-preview">
    <div className="preview-top"><span className="mono">{t("OPENLM / RETRIEVAL EXPLORER")}</span><span className="preview-label">{t("Illustrative walkthrough")}</span></div>
    <div className="scenario-switch" aria-label={t("Choose a retrieval scenario")}><button aria-pressed={scenario === 'grounded'} onClick={() => setScenario('grounded')}>{t("Relevant context")}</button><button aria-pressed={scenario === 'unrelated'} onClick={() => setScenario('unrelated')}>{t("No matching context")}</button></div>
    <Architecture compact steps={['Documents', 'BM25 / semantic', 'Context check', 'Cited answer']}/>
    <div className="retrieval-result" aria-live="polite"><span className={`result-indicator ${scenario}`} aria-hidden="true"/><div><strong>{scenario === 'grounded' ? t("Evidence travels with the answer.") : t("No context. No generation call.")}</strong><p>{scenario === 'grounded' ? t("Ranked passages retain document and page references for inspection.") : t("When no chunks are selected, the service returns a blocked response.")}</p></div><span className="mono result-code">{t(scenario === 'grounded' ? 'answered' : 'blocked')}</span></div>
  </div>;
}
export default function Projects({ onSelect }: {
    onSelect: (p: Project) => void;
}) {
    const { t, localize } = useLanguage();
    const [filter, setFilter] = useState<(typeof filters)[number]>('All projects');
    const visible = projects.filter(p => filter === 'All projects' || p.category === filter);
    return <section id="work" className="section work-section" aria-labelledby="work-title">
    <div className="section-heading"><div><p className="eyebrow">{t("Selected engineering")}</p><h2 id="work-title">{t("Useful systems.")}<br /><span className="muted">{t("Visible decisions.")}</span></h2></div><p>{t("Five projects, selected for what happens beneath the interface. Explore the architecture, evidence and tradeoffs.")}</p></div>
    <div className="filters" aria-label={t("Filter projects")}>{filters.map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}>{t(f)}{f === 'All projects' && <span>{t("05")}</span>}</button>)}</div>
    <div className="project-grid">{visible.map(p => {
            const originalProject = p;
            p = localize(p);
            const Icon = projectIcons[p.id as keyof typeof projectIcons];
            return <article className={`project-card ${p.id === 'openlm' ? 'flagship' : ''}`} key={p.id}>
        <div className="project-top"><span className="project-symbol"><Icon size={23} stroke={1.75} aria-hidden="true"/></span><span className="project-status">{p.status}</span></div>
        <div className="project-copy"><p className="eyebrow">{p.kicker}</p><h3>{p.name}</h3><p>{p.summary}</p></div>
        {p.id === 'openlm' ? <RetrievalPreview /> : <div className={`mini-system mini-${p.id}`} aria-hidden="true">{p.flow.slice(1, 4).map((step, i) => <span key={step}><span className="mini-node">{i === 1 ? <Icon size={24} stroke={1.75}/> : <span className="node-dot"/>}</span><small>{step}</small></span>)}</div>}
        <div className="project-bottom"><div className="tags">{p.stack.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div><button className="text-button" onClick={() => onSelect(originalProject)} aria-label={`${t('Explore case study')}: ${p.name}`}>{t("Explore case study")}<span className="button-plus" aria-hidden="true"><IconPlus size={14} stroke={1.75}/></span></button></div>
      </article>;
        })}</div>
    <p className="work-footnote">{t("Source-informed case studies. ICE work is described separately.")}</p>
  </section>;
}
