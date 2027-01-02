// Short labels and slide colours for the case study viewer, in the same order as each project's images.
export type Screen = { title: string; background: string; color: string }

export const screens: Record<string, Screen[]> = {
  'inventory-management-system': [
    { title: 'Secure sign in', background: '#d9d7f3', color: '#1d1b3c' },
    { title: 'Branch analytics', background: '#cfe3f2', color: '#10283c' },
    { title: 'Live monitoring', background: '#cbe1e6', color: '#0f2d33' },
    { title: 'Staff access', background: '#e6ddf0', color: '#2a1f3a' },
  ],
  'ecogreen-platform': [
    { title: 'Home page', background: '#cfe8d3', color: '#10301b' },
    { title: 'Why upcycled', background: '#e3efc9', color: '#26340f' },
    { title: 'Blog', background: '#c6e6dc', color: '#0e3329' },
    { title: 'Quote request', background: '#f1e4c4', color: '#3a2b0b' },
  ],
  'cv-analyzer': [
    { title: 'Upload a resume', background: '#cfd8f3', color: '#16203d' },
    { title: 'ATS score', background: '#d8d4f1', color: '#231c40' },
    { title: 'Skill gaps', background: '#c8def0', color: '#12293d' },
    { title: 'What to fix', background: '#d3e6dd', color: '#12332a' },
  ],
  'pdf-toolkit': [
    { title: 'Every tool in one place', background: '#ecd9bd', color: '#3a2412' },
    { title: 'Edit a PDF', background: '#eadcc6', color: '#3a2a16' },
    { title: 'Compress a PDF', background: '#e6d3b4', color: '#3a2412' },
    { title: 'Merge PDF files', background: '#efe0c8', color: '#3a2a16' },
  ],
  'reqbot': [
    { title: 'Sign in to start', background: '#cfe6da', color: '#0f3324' },
    { title: 'What the draft contains', background: '#e6ecd3', color: '#26330f' },
  ],
  'humanuml': [
    { title: 'Five stages', background: '#cfe3f2', color: '#10283c' },
    { title: 'How sentences are read', background: '#d5e6e4', color: '#0f2d33' },
  ],
}
