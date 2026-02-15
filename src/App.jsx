import React from 'react';
import { Box, Heading, Text, Button, VStack, HStack, Link } from '@chakra-ui/react';

export default function App() {
  return (
    <Box minH="100vh" bg="gray.50" p={6}>
      <VStack spacing={8} maxW="container.md" mx="auto" align="stretch">
        <Box as="header" bg="white" p={6} rounded="md" shadow="sm">
          <HStack justify="space-between">
            <Heading size="md">Your Name</Heading>
            <HStack spacing={4}>
              <Link href="#projects">Projects</Link>
              <Link href="#contact">Contact</Link>
            </HStack>
          </HStack>
        </Box>

        <Box as="main" bg="white" p={8} rounded="md" shadow="sm" textAlign="center">
          <Heading mb={4}>Hi — I'm Your Name</Heading>
          <Text mb={6}>Portfolio built with React + Chakra UI</Text>
          <Button colorScheme="teal">View projects</Button>
        </Box>

        <Box as="footer" bg="white" p={4} rounded="md" shadow="sm" textAlign="center">
          <Text fontSize="sm">© {new Date().getFullYear()} Your Name</Text>
        </Box>
      </VStack>
    </Box>
  );
}
