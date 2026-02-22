import React from 'react';
import { Link } from '@chakra-ui/react';

export default function NavLink({ text, url }) {
  return (
    <Link href={url} variant="secondary">{text}</Link>
  );
}