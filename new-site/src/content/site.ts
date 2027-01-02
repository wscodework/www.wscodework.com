import { pricingLive } from './pricing'

export const site = {
  name: 'WSCodeWork',
  email: 'wscodework@gmail.com',
  location: 'Karachi, Pakistan',
  whatsapp: 'https://wa.me/923703091791',
  navigation: [ ['Work', '#work'], ['Services', '#services'], ['Process', '#process'], ...(pricingLive ? [['Pricing', '#pricing'] as const] : []), ['About', '#about'] ] as ReadonlyArray<readonly [string, string]>,
  hero: {
    eyebrow: 'Independent software studio · Karachi',
    title: 'Software built around your work.',
    description: 'Custom software that makes everyday work easier.',
    primary: 'Start a project', secondary: 'Explore our work',
  },
  transition: {
    eyebrow: 'From idea to working product',
    title: 'A better way to see the whole picture.',
    description: 'Interfaces, operations and data brought into one place your team can use.',
  },
  work: { eyebrow: 'Selected work', title: 'Built for work that matters.', description: 'A closer look at the problems we have worked on and the software built to solve them, including tools we made and run ourselves.' },
  services: {
    eyebrow: 'What we do', title: 'The right software for the job.',
    items: [
      { number: '01', title: 'Custom software', description: 'Internal tools, customer platforms and web applications built around the actual steps your team takes.', detail: 'From workflows and permissions to dashboards and integrations.' },
      { number: '02', title: 'Modernization & maintenance', description: 'Improve a system you already rely on, without losing the parts that work.', detail: 'Code reviews, interface updates, performance work and ongoing support.' },
      { number: '03', title: 'Technical consulting', description: 'Get an experienced view before you commit to a build or a major change.', detail: 'Practical scope, architecture and delivery plans your team can review.' },
    ],
  },
  process: { eyebrow: 'How we work', title: 'Every stage leaves something useful.', steps: [
    { number: '01', title: 'Discover', text: 'We map the users, the current workflow and the outcome the software needs to support.' },
    { number: '02', title: 'Design', text: 'We put flows, screens and technical decisions in front of you before the build begins.' },
    { number: '03', title: 'Build', text: 'We deliver working software in reviewable increments, with testing throughout.' },
    { number: '04', title: 'Support', text: 'We document the system, resolve launch issues and plan improvements from real use.' },
  ] },
  team: {
    title: 'The people behind WSCodeWork.',
    description: 'WSCodeWork was founded in Karachi by Muhammad Sameer and Muhammad Waleed Ahmed. They lead the studio and are the people you talk to about your project.',
    founders: [
      { name: 'Muhammad Sameer', role: 'Founder' },
      { name: 'Muhammad Waleed Ahmed', role: 'Co-founder' },
    ],
    link: 'Meet the founders',
  },
  aboutPage: {
    eyebrow: 'About the studio',
    title: 'About WSCodeWork.',
    intro: 'WSCodeWork is a software company in Karachi, Pakistan. We build custom software, modernize and maintain existing systems, and give technical advice to business owners and product teams.',
    facts: [
      ['Based in', 'Karachi, Pakistan'],
      ['Founded by', 'Muhammad Sameer and Muhammad Waleed Ahmed'],
      ['We work on', 'Custom software, modernization and consulting'],
    ],
    foundersEyebrow: 'Founders',
    servicesEyebrow: 'What we do',
    servicesTitle: 'What we do',
    servicesLead: 'Three kinds of work. Each one starts with a short conversation about how things run today.',
    howEyebrow: 'How we work',
    howTitle: 'How a project runs',
    howLead: 'Every project follows the same four stages, so you always know what comes next.',
    whereTitle: 'Where we work',
    where: 'The studio is in Karachi, Pakistan. We work with clients in Pakistan and remotely with teams in other countries.',
    contactTitle: 'Talk to the founders',
    contact: 'Send a short outline of what you need. Muhammad Sameer or Muhammad Waleed Ahmed will reply.',
    contactButton: 'Email the founders',
    contactLink: 'Start a conversation',
  },
  about: { eyebrow: 'A studio close to the work', title: 'Small team. Direct conversations.', description: 'WSCodeWork is based in Karachi, Pakistan. We work with business owners and product teams to plan, design and build software around the way they operate.', note: 'Project discussions, design decisions and development stay close to the people delivering the system.' },
  footer: { blurb: 'A small software studio in Karachi. We build, modernize and support custom software for growing businesses.', explore: 'Explore', studio: 'Studio', top: 'Back to top' },
  contact: { eyebrow: 'Have a project in mind?', title: 'Tell us what needs to work better.', description: 'A rough outline is enough to start. We will help define the first useful release.', button: 'Email the studio' },
  reviews: {
    title: 'What clients say about working with us.',
    lead: 'Every review is sent by someone we have worked with. We read each one before it is published.',
    stackLabel: 'reviews',
    cta: 'Leave a review',
    page: {
      title: 'Share your experience.',
      description: 'Tell us how the work went. Your review is checked by our team and published once approved. Your email stays private.',
      avatarLabel: 'Pick an avatar',
      photoLabel: 'Or use your own photo',
      photoUpload: 'Upload a photo',
      photoChange: 'Choose a different photo',
      photoRemove: 'Remove photo',
      photoNote: 'Your photo is shown next to your review once it is approved. Use one you are happy to show publicly.',
      photoError: 'That file could not be used. Please choose a JPG or PNG photo.',
      name: 'Your name',
      role: 'Role and company (optional)',
      email: 'Email address (never shown)',
      rating: 'Your rating',
      comment: 'Your review',
      submit: 'Send review',
      sending: 'Sending',
      thanks: 'Thank you. Your review is with our team and will appear on the site once it is approved.',
      back: 'Back to home',
    },
  },
  faq: [
    { question: 'Who founded WSCodeWork?', answer: 'WSCodeWork was founded by Muhammad Sameer (founder) and Muhammad Waleed Ahmed (co-founder) in Karachi, Pakistan.' },
    { question: 'Where is WSCodeWork based?', answer: 'WSCodeWork is based in Karachi, Pakistan. We work with clients in Pakistan and remotely with teams in other countries.' },
    { question: 'What does WSCodeWork do?', answer: 'WSCodeWork is a software company. We build custom software, modernize and maintain existing systems, and give technical consulting to business owners and product teams.' },
    { question: 'How do you price projects?', answer: 'We usually work with a fixed scope for a defined first release, then smaller fixed scopes or a monthly retainer for continued work. We confirm the model after discovery.' },
    { question: 'Who owns the source code?', answer: 'You do after the agreed invoices are paid. We provide the repository, deployment information and documentation needed to operate the software.' },
    { question: 'What happens after launch?', answer: 'We include a handover period for launch issues. Ongoing maintenance and feature work can continue under a separate support agreement.' },
    { question: 'How long does a typical project take?', answer: 'We confirm the timeline after scoping the first release, its integrations and the people needed to review decisions.' },
    { question: 'Can you improve software built by another team?', answer: 'Yes. We begin with a technical and workflow review, then propose a staged plan so useful parts can stay in service while weak areas are improved.' },
    { question: 'Can you work with our existing team?', answer: 'Yes. We can own a defined workstream, pair with internal developers or advise the team on architecture and delivery.' },
    { question: 'Can we discuss confidentiality before sharing details?', answer: 'Yes. If your project requires an NDA, tell us before sending sensitive material so we can review the terms together.' },
    { question: 'What do you need to get started?', answer: 'A short outline of how the work happens today and what needs to improve is enough for a first conversation. We can define the first useful release together.' },
  ],
}







