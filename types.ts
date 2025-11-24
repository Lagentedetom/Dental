export enum VitaShade {
  B1 = 'B1', A1 = 'A1', B2 = 'B2', D2 = 'D2',
  A2 = 'A2', C1 = 'C1', C2 = 'C2', D4 = 'D4',
  A3 = 'A3', D3 = 'D3', B3 = 'B3', A35 = 'A3.5',
  B4 = 'B4', C3 = 'C3', A4 = 'A4', C4 = 'C4'
}

export interface ShadeInfo {
  code: string;
  color: string; // Hex approximation
  category: 'Bleached' | 'Natural Light' | 'Natural Medium' | 'Darker' | 'Dark';
  label: string;
}

export interface AnalysisResult {
  shade: string;
  description: string;
  recommendation: string;
  whiteningPotential: 'High' | 'Medium' | 'Low' | 'None';
}

export interface GeminResponseSchema {
  shade: string;
  description: string;
  recommendation: string;
  whiteningPotential: string;
}
