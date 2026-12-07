import { useEffect, useRef, useState } from 'react';
import { IconX, IconBrandGithub, IconExternalLink } from '@tabler/icons-react';
import { useLanguage } from '../hooks/useLanguage';
import type { Project } from '../types';
import { repoUrl } from '../data/projects';
import Architecture from './Architecture';
export default function ProjectDetail({ project: originalProject, onClose }: {
    project: Project;
    onClose: () => void;
}) {
    const { t, localize } = useLanguage();
    const project = localize(originalProject);
    const dialog = useRef<HTMLDialogElement>(null);
    const [view, setView] = useState<'architecture' | 'evidence'>('architecture');
    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        const el = dialog.current!;
        el.showModal();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { el.close(); document.body.style.overflow = overflow; previous?.focus(); };
    }, []);
    return <dialog ref={dialog} className="project-dialog" aria-labelledby="detail-title" aria-describedby="detail-description" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === dialog.current)
        onClose(); }}>
    <div className="dialog-inner">
      <button className="icon-button dialog-close" onClick={onClose} aria-label={t("Close project details")} autoFocus><IconX stroke={1.75}/></button>
      <p className="eyebrow">{project.kicker}</p><h2 id="detail-title">{project.name}</h2>
      <p id="detail-description" className="dialog-lead">{project.summary}</p>
      <div className="segmented" aria-label={t("Project detail view")}>{(['architecture', 'evidence'] as const).map(item => <button key={item} aria-pressed={view === item} onClick={() => setView(item)}>{item === 'architecture' ? t("System design") : t("Repository evidence")}</button>)}</div>
      {view === 'architecture' ? <div><h3>{t("The problem")}</h3><p>{project.problem}</p><Architecture steps={project.flow}/><h3>{t("How it works")}</h3><p>{project.architecture}</p><ul className="detail-highlights">{project.highlights.map(h => <li key={h}>{h}</li>)}</ul><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div></div> : <div className="evidence-list">{project.evidence.map(item => <article key={item.path}><a href={`${repoUrl(project)}/blob/main/${item.path}`} target="_blank" rel="noreferrer">{item.label}<IconExternalLink size={16} stroke={1.75}/></a><code>{item.path}</code><p>{item.note}</p></article>)}</div>}
      <aside className="scope-note"><strong>{t("Scope & tradeoffs")}</strong><p>{project.limitation}</p></aside>
      <div className="dialog-links"><a className="button button-primary" href={repoUrl(project)} target="_blank" rel="noreferrer"><IconBrandGithub size={18} stroke={1.75}/>{t("Repository")}</a>{project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">{t("Visit website")}<IconExternalLink size={17} stroke={1.75}/></a>}</div>
      
    </div>
  </dialog>;
}
