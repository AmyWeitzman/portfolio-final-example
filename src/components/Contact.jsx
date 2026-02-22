import React from 'react';
import { Box } from '@chakra-ui/react';
import { FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import Section from './Section';
import ContactItem from './ContactItem';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
        <Box display="flex" gap={10}>
            <ContactItem 
                icon={FaEnvelope}
                label="Email"
                link="mailto:myemail@emil.com"
                iconColor="black"
            />
            <ContactItem 
                icon={FaLinkedin}
                label="LinkedIn"
                link="https://www.linkedin.com/in/my-name"
                iconColor="blue.500"
            />
            <ContactItem 
                icon={FaInstagram}
                label="Instagram"
                link="https://instagram.com"
                iconColor="purple"
            />
        </Box>
    </Section>
  );
}