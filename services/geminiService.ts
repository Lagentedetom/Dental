import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSmileImage = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    // Strip header if present (data:image/jpeg;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: `Actúa como un dentista experto en estética dental. Analiza la imagen proporcionada de una sonrisa. 
            Compara el color de los dientes centrales con la guía de colores "VITA Classical Shade Guide" (B1, A1, B2, D2, A2, C1, C2, D4, A3, D3, B3, A3.5, B4, C3, A4, C4).
            
            Determina el tono más aproximado.
            
            Proporciona una respuesta en JSON estricto con los siguientes campos:
            - shade: El código VITA más cercano (ej. "A2").
            - description: Una breve descripción profesional del estado del color (max 20 palabras).
            - recommendation: Recomendación sobre si un tratamiento de blanqueamiento sería efectivo. Sé honesto, si ya son B1 o A1, felicítalos.
            - whiteningPotential: "High", "Medium", "Low", o "None".`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            shade: { type: Type.STRING },
            description: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            whiteningPotential: { type: Type.STRING, enum: ["High", "Medium", "Low", "None"] }
          },
          required: ["shade", "description", "recommendation", "whiteningPotential"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("No se pudo analizar la imagen. Inténtalo de nuevo.");
  }
};
