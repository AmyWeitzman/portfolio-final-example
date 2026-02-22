import React from 'react';
import { Box, Link, Icon } from '@chakra-ui/react';

export default function ContactItem({ icon, label, link, iconColor }) {
  return (
    <Box display="flex" alignItems="center">
        <Icon as={icon} boxSize={6} color={iconColor} />
        <Link href={link} target="_blank" ml={2} fontSize="1.25rem">{label}</Link>
    </Box>
  );
}