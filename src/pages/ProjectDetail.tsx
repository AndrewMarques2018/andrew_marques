import styles from './ProjectDetail.module.scss';

import { useParams } from 'react-router-dom';
import type { Project, ProjectMedia } from '../types/project'; // Importe ProjectMedia
import { ArrowLeft, Github, ExternalLink, PlayCircle } from 'lucide-react'; // Importe PlayCircle
import { useEffect, useRef, useState } from 'react'; // Importe useRef e useState
import { projectsData } from '../data/projects';
import { usePageMeta } from '../seo/usePageMeta';
import { notFoundMeta, projectMeta } from '../seo/meta';
import NotFound from './NotFound';

// Componente interno para lidar com a lógica de mídia
const MediaItem = ({ media, projectTitle }: { media: ProjectMedia; projectTitle: string }) => {
  const alt = media.alt ?? `Mídia do projeto ${projectTitle}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  if (media.type === 'video') {
    return (
      <div className={styles.mediaItem} onClick={!isPlaying ? handlePlay : undefined}>
        <video 
          ref={videoRef}
          src={media.path} 
          aria-label={alt}
          preload="metadata"
          loop 
          muted 
          playsInline 
          controls={isPlaying} // Mostra controles apenas após o primeiro play
        />
        {!isPlaying && (
          <div className={styles.playOverlay}>
            <PlayCircle size={64} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.mediaItem}>
      <img src={media.path} alt={alt} />
    </div>
  );
};


const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = (projectsData as Project[]).find(p => p.id === projectId);

  usePageMeta(project ? projectMeta(project) : notFoundMeta);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [projectId]);

  if (!project) {
    return <NotFound />;
  }

  return (
    <div className={styles.projectDetail}>
      <div className={styles.container}>
        <a href="/#projetos" className={styles.backLink}><ArrowLeft size={18} /> Voltar aos projetos</a>
        
        <header className={styles.header}>
            <h1>{project.title}</h1>
            <p className={styles.shortDescription}>{project.shortDescription}</p>
            <div className={styles.headerLinks}>
                {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer"><Github size={20} /> Código-fonte</a>}
                {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={20} /> Ver no ar</a>}
            </div>
        </header>

        {/* Galeria de mídias atualizada para usar o carrossel */}
        {project.gallery.length > 0 && (
          <div className={styles.gallery}>
            {project.gallery.map((media) => (
              <MediaItem key={media.path} media={media} projectTitle={project.title} />
            ))}
          </div>
        )}
        
        <div className={styles.mainContent}>
          <div className={styles.detailsGrid}>
            <div className={styles.descriptionSection}>
              <h2>Sobre o projeto</h2>
              <p>{project.description}</p>
              {project.flow && (
                <>
                  <h2>Como funciona</h2>
                  <ol className={styles.flow}>
                    {project.flow.map(step => <li key={step}>{step}</li>)}
                  </ol>
                </>
              )}
              {project.results && (
                <>
                  <h2>{project.resultsTitle ?? "Resultados"}</h2>
                  <ul className={styles.results}>
                    {project.results.map(result => <li key={result}>{result}</li>)}
                  </ul>
                  {project.measurement && <p className={styles.measurement}><strong>Como foi medido:</strong> {project.measurement}</p>}
                </>
              )}
              <h2>Desafios técnicos</h2>
              <p>{project.challenges}</p>
              {project.privateCode && (
                <p className={styles.privateCode}>
                  <strong>Código privado.</strong> O código deste projeto não é público. Em entrevista, posso explicar a arquitetura, as decisões e o tratamento de falhas. <a href="/#contato">Entre em contato</a>.
                </p>
              )}
            </div>
            <aside className={styles.sidebar}>
              <h2>Informações</h2>
              <ul>
                <li><strong>Meu papel:</strong> {project.myRole}</li>
                <li><strong>Período:</strong> {project.period}</li>
              </ul>
              <h2>Tecnologias</h2>
              <ul className={styles.stack}>
                {project.stack.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
