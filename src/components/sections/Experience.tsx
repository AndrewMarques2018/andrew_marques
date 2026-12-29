import styles from './Experience.module.scss';
import { experienceData } from '../../data/experience';

interface ExperienceProps {
  id: string;
}

const Experience = ({ id }: ExperienceProps) => {
  return (
    <section id={id} className={`${styles.experience} section-target`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Experiência</h2>
        {experienceData.map((job) => (
          <article key={job.id} className={styles.job}>
            <h3>{job.role}</h3>
            <p className={styles.company}>{job.company} | {job.period}</p>
            <ul>
              {job.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
