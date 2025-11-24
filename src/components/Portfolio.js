import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const PortfolioSection = styled.section`
  min-height: 100vh;
  background: #111;
  color: white;
  padding: 8rem 4rem;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 4rem 2rem;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 6rem;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(3rem, 6vw, 6rem);
  font-weight: 900;
  margin-bottom: 2rem;
  line-height: 0.9;
  text-transform: uppercase;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
`;

const FilterButton = styled(motion.button)`
  background: ${props => props.active ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent'};
  border: 2px solid #667eea;
  color: white;
  padding: 0.8rem 2rem;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  cursor: pointer;
  border-radius: 30px;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProjectCard = styled(motion.div)`
  position: relative;
  aspect-ratio: 16/10;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  background: linear-gradient(135deg, #667eea20, #764ba220);
  border: 1px solid rgba(102, 126, 234, 0.2);
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 70%;
  background: ${props => props.bg || 'linear-gradient(135deg, #667eea, #764ba2)'};
  position: relative;
  overflow: hidden;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  ${ProjectCard}:hover &::after {
    opacity: 1;
  }
`;

const ProjectInfo = styled.div`
  padding: 1.5rem;
  height: 30%;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: white;
`;

const ProjectCategory = styled.span`
  font-size: 0.9rem;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 500;
`;

const ProjectOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(102, 126, 234, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  backdrop-filter: blur(10px);
`;

const ViewProjectButton = styled(motion.button)`
  background: white;
  color: #667eea;
  border: none;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-radius: 30px;
  cursor: pointer;
  transform: translateY(20px);
`;

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Design' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'branding', label: 'Branding' },
    { key: 'ui', label: 'UI/UX' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Minimalist Portfolio',
      category: 'web',
      bg: 'linear-gradient(135deg, #ff6b6b, #ffa500)',
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      category: 'web',
      bg: 'linear-gradient(135deg, #667eea, #764ba2)',
    },
    {
      id: 3,
      title: 'Fitness Tracking App',
      category: 'mobile',
      bg: 'linear-gradient(135deg, #f093fb, #f5576c)',
    },
    {
      id: 4,
      title: 'Brand Identity System',
      category: 'branding',
      bg: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    },
    {
      id: 5,
      title: 'Banking Dashboard',
      category: 'ui',
      bg: 'linear-gradient(135deg, #43e97b, #38f9d7)',
    },
    {
      id: 6,
      title: 'Travel Booking App',
      category: 'mobile',
      bg: 'linear-gradient(135deg, #fa709a, #fee140)',
    },
    {
      id: 7,
      title: 'Restaurant Website',
      category: 'web',
      bg: 'linear-gradient(135deg, #a8edea, #fed6e3)',
    },
    {
      id: 8,
      title: 'SaaS Product Design',
      category: 'ui',
      bg: 'linear-gradient(135deg, #ff9a9e, #fecfef)',
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <PortfolioSection id="portfolio" ref={ref}>
      <Container>
        <SectionHeader>
          <SectionTitle
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            Portfolio
          </SectionTitle>
          
          <FilterButtons>
            {filters.map((filter) => (
              <FilterButton
                key={filter.key}
                active={activeFilter === filter.key}
                onClick={() => setActiveFilter(filter.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ y: 30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {filter.label}
              </FilterButton>
            ))}
          </FilterButtons>
        </SectionHeader>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <ProjectsGrid>
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  layout
                >
                  <ProjectImage bg={project.bg} />
                  <ProjectInfo>
                    <ProjectTitle>{project.title}</ProjectTitle>
                    <ProjectCategory>
                      {filters.find(f => f.key === project.category)?.label || project.category}
                    </ProjectCategory>
                  </ProjectInfo>
                  
                  <ProjectOverlay
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ViewProjectButton
                      initial={{ y: 20 }}
                      whileHover={{ y: 0, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Project
                    </ViewProjectButton>
                  </ProjectOverlay>
                </ProjectCard>
              ))}
            </ProjectsGrid>
          </motion.div>
        </AnimatePresence>
      </Container>
    </PortfolioSection>
  );
};

export default Portfolio;