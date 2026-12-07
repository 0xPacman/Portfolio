export const SITE_URL = 'https://0xpacman.com'
export const SITE_NAME = '0xPacman'
export const AUTHOR_NAME = 'Ahmed Jadani'

export const sectionPages = {
  home: {
    path: '/',
    title: 'Ahmed Jadani (0xPacman) | Cloud Infrastructure Engineer',
    description: 'Ahmed Jadani (0xPacman), a cloud infrastructure engineer in Casablanca, Morocco, builds private clouds with VMware and OpenStack and automates enterprise deployments.',
  },
  skills: {
    path: '/skills/',
    title: 'Cloud Infrastructure Skills & Experience',
    description: 'Explore Ahmed Jadani’s experience with VMware vSphere, OpenStack, Linux, enterprise storage and networking, and infrastructure automation with Ansible and Python.',
  },
  projects: {
    path: '/projects/',
    title: 'Infrastructure & Open-Source Projects',
    description: 'See Ahmed Jadani’s VMware and OpenStack infrastructure projects alongside open-source tools for system monitoring, identity management, and the web.',
  },
  blog: {
    path: '/blog/',
    title: 'Field Notes on Cloud Infrastructure & Security',
    description: 'Practical articles from Ahmed Jadani on VMware, OpenStack, Active Directory, infrastructure automation, and security, with selected posts in Moroccan Arabic.',
  },
  contact: {
    path: '/contact/',
    title: 'Contact',
    description: 'Contact Ahmed Jadani, a cloud infrastructure engineer in Casablanca, Morocco, about private cloud architecture, automation, consulting, or collaboration.',
  },
} as const

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href
}
