import React from 'react';
import { Box, Heading, VStack, HStack } from '@chakra-ui/react';
import About from'./components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import NavLink from './components/NavLink';

export default function App() {
  return (
    <Box minH="100vh" bg="blue.200" px="15vw" py="2vh">
      <VStack spacing={8} mx="auto" align="stretch">
        <Box as="header" position="sticky" top="0" zIndex="1" bg="white" p={6} rounded="lg" shadow="lg">
          <HStack justify="space-between">
            <Heading size="xl">Amy Weitzman</Heading>
            <HStack spacing={4} fontSize="1.25rem">
              <NavLink text="About Me" url="#about" />
              <NavLink text="Experience" url="#experience" />
              <NavLink text="Projects" url="#projects" />
              <NavLink text="Contact" url="#contact" />
            </HStack>
          </HStack>
        </Box>

        <Box as="main">
          <VStack spacing={15} mx="auto" align="stretch">
            <About />
            <Experience />
            <Projects />
            <Contact />
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
}
