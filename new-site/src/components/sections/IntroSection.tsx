import { ContainerScroll } from '../ui/container-scroll-animation'
import { site } from '../../content/site'

export function IntroSection() {
  return <section className="intro-section" id="intro" aria-labelledby="intro-title">
    <div className="shell intro-lead"></div>
    <ContainerScroll titleComponent={<div className="intro-heading"><h2 id="intro-title">{site.transition.title}</h2><p>{site.transition.description}</p></div>}>
      <img src="/projects/ims/i2.webp" alt="Inventory platform showing an integrated operational view" loading="lazy" className="intro-image" />
    </ContainerScroll>
  </section>
}

