export type ProjectCategory = 'Applied AI' | 'Full-stack' | 'Developer tools';
export interface Evidence { label: string; path: string; note: string }
export interface Project {
  id: string; name: string; kicker: string; category: ProjectCategory; repo: string;
  private: boolean; status: string; summary: string; problem: string; architecture: string;
  highlights: string[]; stack: string[]; flow: string[]; evidence: Evidence[]; limitation: string;
  demo?: string;
}
