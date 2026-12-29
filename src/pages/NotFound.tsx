import styles from './ProjectDetail.module.scss';
import { usePageMeta } from '../seo/usePageMeta';
import { notFoundMeta } from '../seo/meta';

const NotFound = () => {
  usePageMeta(notFoundMeta);

  return (
    <div className={styles.notFound}>
      <h1>Página não encontrada</h1>
      <a href="/#projetos" className={styles.backLink}>Ver os projetos</a>
    </div>
  );
};

export default NotFound;
