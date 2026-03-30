export interface Course {
  title: string;
  institution: string;
  year: string;
}

export const coursesData: Course[] = [
  {
    title: 'Engenharia de Plataformas e DevOps',
    institution: 'Cesar School (72h)',
    year: '2023'
  },
  {
    title: 'Desenvolvimento Backend com Java e APIs REST (Spring Boot)',
    institution: 'DIO (Santander Bootcamp)',
    year: '2022'
  },
  {
    title: 'Desenvolvimento Web com JavaScript, TypeScript e Node.js',
    institution: 'Udemy (85h)',
    year: '2024'
  }
];