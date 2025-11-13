import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#133350', contrastText: "#fff" },
    secondary: { main: '#00c897', contrastText: "#fff" },
    background: { default: '#f2f6fb', paper: '#fff' },
    error: { main: '#ea4c6e' }
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: ['"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'].join(','),
    h6: { fontWeight: 700 }
  }
});

export default theme;