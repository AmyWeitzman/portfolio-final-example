import React from 'react';
import { Box, Text, Badge } from '@chakra-ui/react';

export default function ExperienceItem({ role, company, duration, accomplishments, skills }) {
  return (
    <Box width="100%">
        <Text>
            <Text as="span" fontWeight="bold" fontSize="1.5rem">
                {role}
            </Text>
                {" - "}
            <Text as="span" fontSize="1.5rem">
                {company}
            </Text>
                {" "}
            <Text as="span" fontStyle="italic" fontSize="1.25rem">
                ({duration})
            </Text>
        </Text>
        <Box mt={2} gap={2} display="flex" alignItems="center">
            <Text fontWeight="bold" fontSize="1.25rem">Skills:</Text>
            {skills.map((skill, index) => (
                <Badge key={index} mr={1} colorScheme='green' fontSize="1rem">{skill}</Badge>
            ))}
        </Box> 
        <Box mt={2}>
            <Text fontWeight="bold" fontSize="1.25rem">Accomplishments:</Text>
            <ul style={{ paddingLeft: '25px', fontSize: '1.25rem' }}>
                {accomplishments.map((accomplishment, index) => (
                    <li key={index}>{accomplishment}</li>
                ))}
            </ul>
        </Box>
    </Box>
  );
}