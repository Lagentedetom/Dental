import { ShadeInfo } from './types';

// Approximate hex codes for VITA Classical Shade Guide
// Ordered from lightest (value) to darkest ideally, though VITA order varies by grouping.
// This is ordered by Value (Brightness) roughly.
export const VITA_SHADES: ShadeInfo[] = [
  { code: 'B1', color: '#F8F6EB', category: 'Bleached', label: 'El estándar de blanco perfecto' },
  { code: 'A1', color: '#F5F0DA', category: 'Natural Light', label: 'Blanco natural muy claro' },
  { code: 'B2', color: '#F2EBCC', category: 'Natural Light', label: 'Claro con tono amarillento sutil' },
  { code: 'D2', color: '#EFDEC4', category: 'Natural Light', label: 'Claro con tono grisáceo' },
  { code: 'A2', color: '#EEDDAA', category: 'Natural Medium', label: 'El tono natural más común' },
  { code: 'C1', color: '#E3DBC7', category: 'Natural Medium', label: 'Medio con tono gris' },
  { code: 'C2', color: '#DDCFB4', category: 'Natural Medium', label: 'Medio oscuro grisáceo' },
  { code: 'D4', color: '#D9CCAB', category: 'Natural Medium', label: 'Amarillo grisáceo' },
  { code: 'A3', color: '#EBCF8A', category: 'Darker', label: 'Tono amarillento intenso' },
  { code: 'D3', color: '#DEC695', category: 'Darker', label: 'Amarillo rojizo medio' },
  { code: 'B3', color: '#E3C77D', category: 'Darker', label: 'Amarillo intenso' },
  { code: 'A3.5', color: '#D9B873', category: 'Darker', label: 'Oscuro rojizo' },
  { code: 'B4', color: '#D9B464', category: 'Dark', label: 'Amarillo profundo' },
  { code: 'C3', color: '#C9B693', category: 'Dark', label: 'Gris muy oscuro' },
  { code: 'A4', color: '#C29F62', category: 'Dark', label: 'Marrón rojizo intenso' },
  { code: 'C4', color: '#A69273', category: 'Dark', label: 'Gris marrón muy oscuro' },
];

export const APP_NAME = "LumiSmile AI";
