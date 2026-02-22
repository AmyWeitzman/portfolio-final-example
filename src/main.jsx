import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider, ColorModeScript, extendTheme } from '@chakra-ui/react';
import App from './App';
import './index.css';

const theme = extendTheme({
  styles: {
    global: {
      "html, body": {
        scrollBehavior: "smooth",
      },
    },
  },
  fonts: {
    heading: "'Nunito', sans-serif",
    body: "'Nunito', sans-serif",
  },
  textStyles: {
    aboutMeParagraph: {
      mb: 3,
      textAlign: "left",
      fontSize: "1.25rem"
    }
  },
  components: {
    Link: {
      baseStyle: {
        
      },
      variants: {
        primary: {
          color: "blue.500",
          textDecoration: "underline",
          _hover: { color: "blue.600", textDecoration: "none" },
        },
        secondary: {
          color: "gray.800",
          _hover: { color: "gray.600", textDecoration: "underline" },
        },
      },
      defaultProps: {
        variant: "primary",
      },
    },
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <ColorModeScript />
      <App />
    </ChakraProvider>
  </React.StrictMode>
);
