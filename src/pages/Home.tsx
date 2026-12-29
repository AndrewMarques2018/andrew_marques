// src/pages/Home.tsx

import { usePageMeta } from "../seo/usePageMeta";
import { homeMeta } from "../seo/meta";
import Introduction from "../components/sections/Introduction";
import Projects from "../components/sections/Projects";
import Experience from "../components/sections/Experience";
import SkillsSection from "../components/sections/SkillsSection";

const Home = () => {
  usePageMeta(homeMeta);

  return (
    <>
      <Introduction />
      <Projects id="projetos" />
      <Experience id="experiencia" />
      <SkillsSection id="habilidades" />
    </>
  );
};

export default Home;