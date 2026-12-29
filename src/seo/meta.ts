import type { Project } from '../types/project';
import { projectsData } from '../data/projects';
import footerData from '../data/footer.json';
import me from '../data/me.json';

// Textos que aparecem no Google e ao compartilhar links do site.
export const SITE_URL = 'https://andrewmarques2018.netlify.app';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image: string;
  noindex?: boolean;
  jsonLd?: object;
}

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#andrew`,
  name: 'Andrew Marques',
  alternateName: 'Andrew Marques Silva',
  url: `${SITE_URL}/`,
  image: SITE_URL + me.avatar,
  jobTitle: 'Engenheiro de Software',
  description: me.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
  knowsAbout: [
    'Node.js', 'NestJS', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'CI/CD',
    'Java', 'Spring Boot', 'React Native', 'APIs REST', 'Integração com ERP e CRM', 'Meios de pagamento'
  ],
  sameAs: footerData.contacts.filter((contact) => contact.id !== 'email').map((contact) => contact.url),
};

export const homeMeta: PageMeta = {
  title: 'Andrew Marques | Engenheiro de Software Node.js, NestJS e React',
  description:
    'Engenheiro de software em Fortaleza, disponível para trabalho remoto. Projetos com Node.js, NestJS, TypeScript, React e Next.js: checkout, integrações com ERP e CRM e SaaS.',
  path: '/',
  image: '/og-andrew-marques.png',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'Andrew Marques', url: `${SITE_URL}/`, inLanguage: 'pt-BR' },
      { '@type': 'ProfilePage', url: `${SITE_URL}/`, inLanguage: 'pt-BR', mainEntity: person },
      {
        '@type': 'ItemList',
        name: 'Projetos de Andrew Marques',
        itemListElement: projectsData.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: project.title,
          url: `${SITE_URL}/projetos/${project.id}`,
        })),
      },
    ],
  },
};

export const projectMeta = (project: Project): PageMeta => ({
  title: `${project.title} | Andrew Marques`,
  description: project.shortDescription,
  path: `/projetos/${project.id}`,
  image: project.coverImage,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.shortDescription,
        url: `${SITE_URL}/projetos/${project.id}`,
        image: SITE_URL + project.coverImage,
        keywords: project.stack.join(', '),
        inLanguage: 'pt-BR',
        creator: { '@type': 'Person', '@id': person['@id'], name: person.name, url: person.url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: project.title, item: `${SITE_URL}/projetos/${project.id}` },
        ],
      },
    ],
  },
});

export const notFoundMeta: PageMeta = {
  title: 'Página não encontrada | Andrew Marques',
  description: 'Esta página não existe no portfólio de Andrew Marques.',
  path: '/404',
  image: '/og-andrew-marques.png',
  noindex: true,
};
