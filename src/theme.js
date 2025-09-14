import { createTheme } from '@mui/material/styles';

export const getTheme = (mode = 'light') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#0f172a', // dark blue
    },
    secondary: {
      main: '#ff7a18', // accent orange
    },
    background: {
      default: mode === 'light' ? '#f7fafc' : '#071025',
      paper: mode === 'light' ? '#ffffff' : '#081226',
    },
  },
  typography: {
    fontFamily: ['Roboto', 'Inter', 'Arial', 'sans-serif'].join(','),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8 }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12 }
      }
    }
  }
});
