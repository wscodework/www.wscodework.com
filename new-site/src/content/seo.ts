import { projects, type Project } from './projects'
import { site } from './site'

export type PageSeo = { title: string; description: string; path: string; noindex?: boolean }

export const homeSeo: PageSeo = {
  title: 'Custom software development in Karachi | WSCodeWork',
  description: 'WSCodeWork is a small software studio in Karachi, Pakistan. We build custom software, modernize and maintain existing systems, and give technical advice to growing businesses.',
  path: '/',
}
export const contactSeo: PageSeo = { title: 'Contact the studio | WSCodeWork', description: 'Tell us what needs to work better. A rough outline is enough to start a conversation with the WSCodeWork team in Karachi.', path: '/contact' }
export const reviewSeo: PageSeo = { title: 'Leave a review | WSCodeWork', description: site.reviews.page.description, path: '/review', noindex: true }
export const projectSeo = (project: Project): PageSeo => ({
  title: project.name + ' case study | WSCodeWork',
  description: project.summary + ' A WSCodeWork case study: the problem, what we built and the result.',
  path: '/work/' + project.slug,
})
export const adminSeo: PageSeo = { title: 'Admin | WSCodeWork', description: 'Private admin area.', path: '/admin', noindex: true }
export const notFoundSeo: PageSeo = { title: 'Page not found | WSCodeWork', description: 'This page does not exist.', path: '/404', noindex: true }

export const allSeoPages = (): PageSeo[] => [homeSeo, contactSeo, reviewSeo, ...projects.map(projectSeo)]
