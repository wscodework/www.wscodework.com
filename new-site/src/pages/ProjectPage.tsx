import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { medium, projects } from '../content/projects'
import { CaseViewer } from '../components/CaseViewer'
import { screens } from '../content/screens'
import { TiltShot } from '../components/TiltShot'
import { site } from '../content/site'
import { usePageMeta } from '../lib/seo'
import { notFoundSeo, projectSeo } from '../content/seo'
export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageMeta(project ? projectSeo(project) : notFoundSeo)
  if (!project) return <main className="shell inner-page"><h1>Project not found.</h1><Link to="/">Back to home</Link></main>
  return <main className="project-page"><div className="shell project-hero"><Link className="back-link" to="/#work"><ArrowLeft size={17} /> Back to work</Link><h1>{project.name}</h1><p>{project.summary}</p><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>{(project.liveUrl || project.repoUrl) && <p className="project-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open the live site <ArrowUpRight size={16} /></a>}{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">View the source on GitHub <ArrowUpRight size={16} /></a>}</p>}</div><div className="shell"><TiltShot src={project.slug === 'inventory-management-system' ? project.images[1] : project.images[0]} alt={`${project.name} interface`} /></div><div className="shell project-story"><article><span>01 / The need</span><h2>{project.own ? 'The problem' : 'What needed to change'}</h2><p>{project.problem}</p></article><article><span>02 / The response</span><h2>What we built</h2><p>{project.solution}</p></article><article><span>03 / The outcome</span><h2>{project.own ? 'What people get' : 'What the team gained'}</h2><p>{project.result}</p></article></div><div className="project-gallery"><div className="shell"><h2>See the work up close.</h2></div><div className="shell"><div className="case-viewer-wrap"><CaseViewer key={project.slug} label={project.name + ' screens'} items={project.images.map((src, index) => ({ image: medium(src), title: (screens[project.slug]?.[index]?.title ?? project.name), alt: project.name + ' screen ' + (index + 1), background: screens[project.slug]?.[index]?.background, color: screens[project.slug]?.[index]?.color, imageScale: 1.3 }))} /></div></div></div><div className="shell project-next"><h2>Have a similar problem?</h2><p>{site.contact.description}</p><Link to="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={18} /></Link></div></main>
}



