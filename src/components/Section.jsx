import React from 'react';
import { Box, Heading } from '@chakra-ui/react';

export default function Section({ id, title, children }) {
  return (
    <Box id={id} bg="white" p={8} rounded="lg" shadow="md">
        <Heading size="lg" textAlign="left" mb={5}>{title}</Heading>
        <Box display="flex" justifyContent="center" alignItems="center">{children}</Box>
    </Box>
  );
}