import { createTheme } from '@mui/material/styles'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/800.css'
import '@fontsource/playfair-display/700-italic.css'

// One theme shared by the website and the admin panel.
// Brand palette: navy #0F2854, royal blue #1C4D8D, sky blue #4988C4, ice #BDE8F5.
export const colors = {
  black: '#0F2854', // main brand colour (navy)
  navy: '#0F2854',
  royal: '#1C4D8D',
  sky: '#4988C4',
  ice: '#BDE8F5',
  textSecondary: '#4A6283',
  border: '#D6E5F1',
  offWhite: '#F2F8FC',
  silver: 'linear-gradient(135deg, #E8F2F9 0%, #B5CFE4 50%, #F7FBFE 100%)',
  // soft metallic and dark gradients used for curves, banners and highlights
  pearl: 'linear-gradient(180deg, #F2F8FC 0%, #FFFFFF 100%)',
  midnight: 'linear-gradient(135deg, #0F2854 0%, #1C4D8D 60%, #4988C4 100%)',
}

// Classic serif used for big headings
export const serif = '"Playfair Display", "Times New Roman", serif'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: colors.black, contrastText: '#FFFFFF' },
    secondary: { main: colors.royal },
    info: { main: colors.sky },
    text: { primary: colors.black, secondary: colors.textSecondary },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    divider: colors.border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: serif, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.08 },
    h2: { fontFamily: serif, fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.12 },
    h3: { fontFamily: serif, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2 },
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: '#fff', color: colors.black } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'contained' },
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '10px 24px',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform .25s ease, box-shadow .25s ease, background-color .25s ease',
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 28px rgba(15,40,84,.25)' },
          // a soft light sweep crosses the button on hover
          '&::after': {
            content: '""', position: 'absolute', top: 0, left: '-80%', width: '50%', height: '100%',
            background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.28), transparent)',
            transform: 'skewX(-20deg)', transition: 'left .7s ease', pointerEvents: 'none',
          },
          '&:hover::after': { left: '130%' },
        },
        outlined: {
          '&::after': { background: 'linear-gradient(100deg, transparent, rgba(15,40,84,.06), transparent)' },
          backgroundColor: '#fff',
          border: `1.5px solid ${colors.black}`,
          '&:hover': { border: `1.5px solid ${colors.black}`, backgroundColor: '#fff' },
        },
        contained: { background: 'linear-gradient(135deg, #0F2854 0%, #1C4D8D 100%)', '&:hover': { background: 'linear-gradient(135deg, #1C4D8D 0%, #4988C4 100%)' } },
        sizeLarge: { padding: '14px 32px', fontSize: '1rem' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 12px 40px rgba(15,40,84,.07)',
          border: `1px solid ${colors.border}`,
        },
      },
    },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 16 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12, backgroundColor: '#fff' } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
  },
})
