import { IconFileText, IconStack2, IconSearch, IconShieldCheck, IconCpu } from '@tabler/icons-react';
const icons = [IconFileText, IconStack2, IconSearch, IconShieldCheck, IconCpu];
export default function Architecture({ steps, compact = false }: { steps: string[]; compact?: boolean }) {
  return <div className={`architecture ${compact ? 'architecture-compact' : ''}`} aria-label="System architecture flow">
    <svg className="flow-lines" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><path d="M 80 20 H 720"/><path className="signal" d="M 80 20 H 720"/></svg>
    <ol>{steps.map((step, index) => { const Icon = icons[index % icons.length]; return <li key={step}><span className="flow-icon"><Icon size={23} stroke={1.75} aria-hidden="true"/></span><span>{step}</span></li>; })}</ol>
  </div>;
}
