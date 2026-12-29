export interface ProjectMedia {
  type: 'image' | 'video';
  path: string;
  alt?: string; // Descrição para acessibilidade e buscadores (opcional, mas recomendada)
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  coverImage: string; // Imagem principal para o card
  gallery: ProjectMedia[]; // Galeria para a página de detalhes
  results?: string[]; // Resultados do projeto, quando houver
  resultsTitle?: string; // Título da lista acima (padrão: "Resultados")
  stack: string[];
  period: string;
  myRole: string;
  challenges: string;
  links: {
    live?: string;
    github?: string;
  };
}