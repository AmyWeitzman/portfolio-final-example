import React from 'react';
import { Box, SimpleGrid, Image, Text } from '@chakra-ui/react';
import Section from './Section';
import headshot from '../assets/headshot.png';

export default function About() {
  return (
    <Section id="about" title="About Me">
      <SimpleGrid columns={2} spacing={5}>
        <Box display="flex" justifyContent="center" alignItems="center">
          <Image
            src={headshot}
            alt="Headshot"
            boxSize="450px"
            objectFit="cover"
            borderRadius={50}
          />
        </Box>
        <Box>
          <Text textStyle="aboutMeParagraph">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque posuere gravida nibh, interdum mollis nisi tempor at. Curabitur auctor rutrum ante eu faucibus. Nullam id lobortis elit. Sed feugiat, elit eget auctor convallis, purus metus tincidunt dui, vel dapibus arcu turpis malesuada est. In placerat sem non dictum commodo.</Text>
          <Text textStyle="aboutMeParagraph">Aliquam risus lorem, aliquet a efficitur vehicula, hendrerit a dolor. Duis vel mauris mollis, tristique nunc id, condimentum nibh. Nam diam dolor, lacinia eu ornare eget, lacinia id est. Donec suscipit mattis molestie. Aliquam vel ullamcorper justo, quis ornare ante. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla consequat, mi a semper mattis, eros diam feugiat tortor, et sollicitudin ante justo id ligula. Curabitur ullamcorper congue enim et scelerisque.</Text>
          <Text textStyle="aboutMeParagraph">Sed eros ipsum, pretium ac sem id, commodo fringilla est. Duis risus nulla, tristique sodales fringilla a, ornare nec diam. In in diam ac mauris egestas tristique ut eget erat. Duis blandit quis nulla quis hendrerit.</Text>
        </Box>
      </SimpleGrid>
    </Section>
  );
}