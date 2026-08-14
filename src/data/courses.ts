export interface Course {
  title: string;
  institution: string;
  year: string;
}

export const coursesData: Course[] = [
  {
    title: 'Engenharia de Software (Graduação)',
    institution: 'Universidade UniAteneu',
    year: 'Em andamento'
  },
  {
    title: 'Engenharia de Plataformas e DevOps',
    institution: 'Cesar School (72h)',
    year: '2025'
  },
  {
    title: 'Bancos de Dados Relacionais & Arquitetura',
    institution: 'Udemy (40h)',
    year: '2024'
  },
  {
    title: 'Métodos Ágeis (Scrum e Kanban)',
    institution: 'Cesar School',
    year: '2025'
  }
];