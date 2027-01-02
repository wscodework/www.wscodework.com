export type Project = { slug: string; name: string; category: string; summary: string; problem: string; solution: string; result: string; stack: string[]; images: string[]; own?: boolean; liveUrl?: string; repoUrl?: string }

export const projects: Project[] = [
  { slug: 'inventory-management-system', name: 'Inventory management system', category: 'Operations platform', summary: 'A single operational view for stock, permissions, reporting and low-supply alerts.', problem: 'Inventory information was spread across manual workflows, making stock levels and responsibilities difficult to review in one place.', solution: 'We designed a role-aware web application that brings inventory records, stock changes, alerts and reporting into one consistent workflow.', result: 'Operators get a shared source of truth for stock activity and clear controls for access.', stack: ['React', 'Node.js', 'Supabase', 'Chart.js'], images: ['/projects/ims/i1.webp','/projects/ims/i2.webp','/projects/ims/i3.webp','/projects/ims/i4.webp'] },
  { slug: 'ecogreen-platform', name: 'EcoGreen platform', category: 'Content & engagement', summary: 'A connected platform for environmental projects, publishing, donations and carbon-footprint guidance.', problem: 'The organization needed one clear destination for educational content, environmental projects, community actions and donations.', solution: 'We structured the experience around discoverable content, project stories, a donation path and an interactive footprint calculator.', result: 'The platform brings separate audience journeys into one responsive interface the organization can continue to update.', stack: ['Next.js', 'Strapi', 'PostgreSQL'], images: ['/projects/ecogreen/ecogreen1.webp','/projects/ecogreen/ecogreen2.webp','/projects/ecogreen/ecogreen3.webp','/projects/ecogreen/ecogreen4.webp'] },
  { slug: 'cv-analyzer', name: 'CV analyzer', category: 'Recruitment workflow', summary: 'A recruitment tool that turns uploaded resumes into structured profiles and job-match scores.', problem: 'Manual resume review made it difficult to compare candidate information consistently against a role’s requirements.', solution: 'We built a guided upload and review flow that extracts resume information, presents a structured profile and evaluates fit against a job description.', result: 'Recruiters receive a consistent review surface while retaining the context needed to make the final hiring decision.', stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'], images: ['/projects/cv/cv1.webp','/projects/cv/cv2.webp','/projects/cv/cv3.webp','/projects/cv/cv4.webp'] },
  {
    slug: 'pdf-toolkit', name: 'PDF Toolkit', category: 'Our own product · Document tools',
    summary: 'Free PDF tools that run in the browser, so a visitor\'s files never leave their computer.',
    problem: 'Students and office staff often need to edit, merge or compress a PDF. Most online tools ask them to upload the file to a server, create an account or pay to remove a watermark.',
    solution: 'We built nine tools in one site: edit, compress, merge, split, organize, images to PDF, PDF to images, protect and unlock. Every file is processed in the browser, so nothing is uploaded and nobody has to sign up.',
    result: 'The tools are free to use, with no account and no watermark, and the files stay on the visitor\'s device. The site is live and open to anyone.',
    stack: ['Next.js', 'TypeScript', 'Cloudflare Workers'],
    images: ['/projects/pdf-toolkit/pdf1.webp', '/projects/pdf-toolkit/pdf2.webp', '/projects/pdf-toolkit/pdf3.webp', '/projects/pdf-toolkit/pdf4.webp'],
    own: true, liveUrl: 'https://pdf.softengs.workers.dev/',
  },
  {
    slug: 'reqbot', name: 'ReqBot', category: 'Our own product · Requirements tool',
    summary: 'An AI assistant that asks focused questions about a software idea and writes a structured requirements document.',
    problem: 'Turning a rough software idea into clear requirements takes many meetings, and important questions are often missed until development has already started.',
    solution: 'ReqBot runs a guided conversation and asks a few related questions at a time about users, workflows, data, integrations, security and constraints. When the discovery is done it writes a requirements document in the IEEE 830 structure, with numbered requirements, a traceability matrix and four diagrams. A Java service keeps the AI key on the server, away from the browser.',
    result: 'A founder or product owner gets a stakeholder-ready draft they can download as Markdown. Confirmed requirements stay separate from assumptions and open questions, so nothing is presented as agreed when it is not.',
    stack: ['React', 'Vite', 'Java', 'Spring Boot', 'Gemini API'],
    images: ['/projects/reqbot/reqbot1.webp', '/projects/reqbot/reqbot2.webp'],
    own: true, liveUrl: 'https://req-bot-wheat.vercel.app', repoUrl: 'https://github.com/sameer-softengs/ReqBot',
  },
  {
    slug: 'humanuml', name: 'HumanUML', category: 'Our own product · Developer tool',
    summary: 'A local compiler that turns requirements written in controlled English into a validated model.',
    problem: 'Requirements written as free text are easy to misread, and tools that interpret them with AI can give a different answer each time.',
    solution: 'We built a compiler for a small, controlled form of English. It reads sentences such as "A student can borrow books.", checks every word against a vocabulary and produces a structured model. Each record keeps the exact sentence it came from, and unknown words are reported instead of being ignored.',
    result: 'The same input always produces the same model, with clear error messages, and everything runs on the user\'s own computer with no AI and no network. Version 0.1.0 covers requirements to model. Generating UML diagrams is planned future work.',
    stack: ['TypeScript', 'Node.js', 'pnpm workspace'],
    images: ['/projects/humanuml/humanuml1.webp', '/projects/humanuml/humanuml2.webp'],
    own: true, repoUrl: 'https://github.com/sameer-softengs/humanuml',
  },
]
/** Small copy of a screenshot for cards and galleries (640px wide). */
export const thumb = (src: string) => src.replace(/\/([^/]+)$/, '/sm/$1')
/** Mid-size copy of a screenshot for the gallery (1100px wide). */
export const medium = (src: string) => src.replace(/\/([^/]+)$/, '/md/$1')
export const projectImages = projects.flatMap((project) => project.images)
