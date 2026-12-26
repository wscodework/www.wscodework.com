import { usePageTransition } from '../../lib/page-transition'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../content/projects'
import { site } from '../../content/site'

export function WorkSection() {
  const go = usePageTransition()
  return <section id="work" className="work-section" aria-label={site.work.eyebrow}>
    <h2 className="sr-only">{site.work.title}</h2>
    <div className="shell project-list">{projects.map((project, index) => <button className="project-row" type="button" key={project.slug} onClick={() => go('/work/' + project.slug)}><span className="project-index">0{index+1}</span><span className="project-name">{project.name}</span><span className="project-type">{project.category}</span><ArrowUpRight size={20} /></button>)}</div>
  </section>
}

