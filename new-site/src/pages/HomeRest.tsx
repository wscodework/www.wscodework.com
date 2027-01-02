import { WorkSection } from '../components/sections/WorkSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { ConceptGallerySection } from '../components/sections/ConceptGallerySection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { AboutSection } from '../components/sections/AboutSection'
import { PricingSection } from '../components/sections/PricingSection'
import { ReviewsSection } from '../components/sections/ReviewsSection'
import { FaqSection } from '../components/sections/FaqSection'

/** Everything below the first two screens of the home page. Loaded as its own chunk after the opening animation starts. */
export default function HomeRest() {
  return <><WorkSection /><ServicesSection /><ConceptGallerySection /><ProcessSection /><PricingSection /><AboutSection /><ReviewsSection /><FaqSection /></>
}
