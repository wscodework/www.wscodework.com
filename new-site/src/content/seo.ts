import { projects, type Project } from './projects'
import { site } from './site'

export type PageSeo = { title: string; description: string; path: string; noindex?: boolean }

export const homeSeo: PageSeo = {
  title: 'WSCodeWork | Software company in Karachi, Pakistan',
  description: 'Software company in Karachi, Pakistan, founded by Muhammad Sameer and Muhammad Waleed Ahmed. Custom software, modernization and technical consulting.',
  path: '/',
}
export const aboutSeo: PageSeo = { title: 'About WSCodeWork | Founders and team in Karachi', description: 'WSCodeWork is a software company in Karachi, Pakistan, founded by Muhammad Sameer and Muhammad Waleed Ahmed. Who we are, what we build and how to reach us.', path: '/about' }
export const privacySeo: PageSeo = { title: 'Privacy policy | WSCodeWork', description: 'How WSCodeWork collects, uses and protects information when you use this website, send a review or contact us.', path: '/privacy' }
export const contactSeo: PageSeo = { title: 'Contact the studio | WSCodeWork', description: 'Tell us what needs to work better. A rough outline is enough to start a conversation with the WSCodeWork team in Karachi.', path: '/contact' }
export const reviewSeo: PageSeo = { title: 'Leave a review | WSCodeWork', description: site.reviews.page.description, path: '/review', noindex: true }
export const projectSeo = (project: Project): PageSeo => ({
  title: project.name + ' case study | WSCodeWork',
  description: project.summary + ' A WSCodeWork case study: the problem, what we built and the result.',
  path: '/work/' + project.slug,
})
export const adminSeo: PageSeo = { title: 'Admin | WSCodeWork', description: 'Private admin area.', path: '/admin', noindex: true }
export const notFoundSeo: PageSeo = { title: 'Page not found | WSCodeWork', description: 'This page does not exist.', path: '/404', noindex: true }

export const allSeoPages = (): PageSeo[] => [homeSeo, aboutSeo, privacySeo, contactSeo, reviewSeo, ...projects.map(projectSeo)]
