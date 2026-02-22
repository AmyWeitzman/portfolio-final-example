import React from 'react';
import { Card, CardBody, CardFooter, Heading, Text, Badge, Link } from '@chakra-ui/react';

export default function ProjectItem({ name, description, skills, link }) {
  return (
    <Card borderColor="blue.100" borderWidth="1px" _hover={{ boxShadow: "lg" }}>
        <CardBody>
            <Heading size="md" mt={4}>{name}</Heading>
            <Text my={2} fontSize="1.25rem">{description}</Text>
            {skills.map((skill, index) => (
                <Badge key={index} mr={1} colorScheme='green' fontSize="1rem">{skill}</Badge>
            ))}
        </CardBody>
        <CardFooter>
            <Link href={link} target='_blank'>View Project</Link>
        </CardFooter>
    </Card>
  );
}