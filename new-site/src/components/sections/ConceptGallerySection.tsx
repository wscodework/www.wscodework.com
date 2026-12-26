import { galleryShots } from '../../content/gallery'
import { ShotCarousel } from '../ShotCarousel'

export function ConceptGallerySection() {
  return <section id="gallery" className="shot-gallery" aria-label="Screenshots from our client projects">
    <div className="shot-gallery-stage"><ShotCarousel items={galleryShots} /></div>
  </section>
}
