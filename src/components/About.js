import React from 'react';
import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AboutSection = styled.section`
  min-height: 100vh;
  background: #000;
  color: white;
  padding: 8rem 4rem;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 4rem 2rem;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8rem;
  align-items: center;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 4rem;
    text-align: center;
  }
`;

const TextContent = styled.div`
  z-index: 2;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(3rem, 6vw, 6rem);
  font-weight: 900;
  margin-bottom: 3rem;
  line-height: 0.9;
  text-transform: uppercase;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Description = styled(motion.p)`
  font-size: 1.3rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem;
  margin-top: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Stat = styled(motion.div)`
  text-align: left;
  
  @media (max-width: 968px) {
    text-align: center;
  }
`;

const StatNumber = styled.h3`
  font-size: 3rem;
  font-weight: 900;
  color: #667eea;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const VisualContainer = styled.div`
  position: relative;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const GeometricShape = styled(motion.div)`
  position: absolute;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 20px;
`;

const WireframeShape = styled(motion.div)`
  position: absolute;
  border: 2px solid rgba(102, 126, 234, 0.3);
  border-radius: 50%;
`;

const FloatingParticle = styled(motion.div)`
  position: absolute;
  width: 4px;
  height: 4px;
  background: #667eea;
  border-radius: 50%;
`;

const About = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 2000], [0, 100]);
  const rotate = useTransform(scrollY, [0, 2000], [0, 360]);

  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '20+', label: 'Awards Won' },
  ];

  const particles = Array.from({ length: 15 }, (_, i) => i);

  return (
    <AboutSection id="about" ref={ref}>
      <Container>
        <TextContent>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <SectionTitle variants={itemVariants}>
              About
              <br />
              Jokula
            </SectionTitle>
            
            <Description variants={itemVariants}>
              We are a creative studio that specializes in crafting exceptional digital experiences. 
              Our team of designers and developers work together to create innovative solutions that 
              not only look stunning but also deliver measurable results.
            </Description>
            
            <Description variants={itemVariants}>
              Every project is a journey of discovery, where we blend creativity with strategy 
              to build brands and products that resonate with audiences and stand the test of time.
            </Description>
            
            <StatsContainer>
              {stats.map((stat, index) => (
                <Stat
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <StatNumber>{stat.number}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                </Stat>
              ))}
            </StatsContainer>
          </motion.div>
        </TextContent>

        <VisualContainer>
          {/* Floating Particles */}
          {particles.map((particle) => (
            <FloatingParticle
              key={particle}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Main Geometric Shapes */}
          <GeometricShape
            style={{
              width: '200px',
              height: '200px',
              y: y1,
              rotate,
            }}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <WireframeShape
            style={{
              width: '300px',
              height: '300px',
              left: '20%',
              top: '20%',
              y: y2,
            }}
            animate={{
              rotate: [0, -180, -360],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <GeometricShape
            style={{
              width: '120px',
              height: '60px',
              right: '10%',
              bottom: '30%',
              y: y1,
            }}
            animate={{
              x: [0, 20, 0],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </VisualContainer>
      </Container>
    </AboutSection>
  );
};

export default About;