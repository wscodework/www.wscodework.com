import { medium, projects } from './projects'

// Real project screenshots for the gallery carousel, interleaved so neighbours come from different projects.
export const galleryShots = [0, 1, 2, 3].flatMap((n) =>
  projects.filter((project) => project.images[n]).map((project) => ({ src: medium(project.images[n]), alt: project.name + ' screenshot', title: project.name, subtitle: project.category })),
)
