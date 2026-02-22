import React from 'react';
import { VStack } from '@chakra-ui/react';
import Section from './Section';
import ExperienceItem from './ExperienceItem';

const experiences = [
    {
        role: "Software Engineer",
        company: "Tech Company",
        duration: "Jan 2024 - Present",
        accomplishments: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            "Pellentesque posuere gravida nibh, interdum mollis nisi tempor at.",
            "Curabitur auctor rutrum ante eu faucibus."
        ],
        skills: ["JavaScript", "React", "Node.js"]
    },
        {
        role: "Machine Learning Engineer",
        company: "Tech Company",
        duration: "Sep 2022 - Jun 2025",
        accomplishments: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            "Pellentesque posuere gravida nibh, interdum mollis nisi tempor at.",
            "Curabitur auctor rutrum ante eu faucibus.",
            "Fusce convallis sollicitudin lorem, id tempus enim placerat sit amet."
        ],
        skills: ["AWS Bedrock", "Python"]
    },
        {
        role: "Data Scientist",
        company: "Tech Company",
        duration: "Apr 2020 - Mar 2022",
        accomplishments: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            "Pellentesque posuere gravida nibh, interdum mollis nisi tempor at.",
            "Curabitur auctor rutrum ante eu faucibus.",
            "Suspendisse erat nisl, interdum a pharetra et, fermentum id elit.",
            "Fusce convallis sollicitudin lorem, id tempus enim placerat sit amet."
        ],
        skills: ["Python", "Django", "MongoDB"]
    },
]

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
        <VStack spacing={10}>
        {
            experiences.map((experience, index) => (
                <ExperienceItem 
                    key={index}
                    role={experience.role}
                    company={experience.company}
                    duration={experience.duration}
                    accomplishments={experience.accomplishments}
                    skills={experience.skills}
                />
            ))
        }
        </VStack>
    </Section>
  );
}