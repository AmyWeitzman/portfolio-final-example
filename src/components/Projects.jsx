import React from 'react';
import { SimpleGrid } from '@chakra-ui/react';
import Section from './Section';
import ProjectItem from './ProjectItem';

const projects = [
    {
        name: "Cool Project",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["Python", "Django", "MongoDB"],
        link: "https://github.com/username/cool-project"
    },
    {
        name: "Awesome Project",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["AWS", "React", "PostreSQL"],
        link: "https://github.com/username/awesome-project"
    },
    {
        name: "My Personal Portfolio",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        link: "https://github.com/username/portfolio"
    },
    {
        name: "Another Cool Project",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["Python", "Jupyter Notebooks", "Pandas"],
        link: "https://github.com/username/anothercool-project"
    },
    {
        name: "Hackathon ABC",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["Vue.js", "Firebase", "Tailwind CSS"],
        link: "https://github.com/username/hackathon-abc"
    },
    {
        name: "Flashcard App",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus.",
        skills: ["Google Cloud Platform", "Flutter", "SQLite"],
        link: "https://github.com/username/flashcard-app"
    },
]

export default function Projects() {
  return (
    <Section id="projects"title="Projects">
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
            {projects.map((project, index) => (
                <ProjectItem 
                    key={index}
                    name={project.name}
                    description={project.description}
                    skills={project.skills}
                    link={project.link}
                />
            ))}
        </SimpleGrid>
    </Section>
  );
}