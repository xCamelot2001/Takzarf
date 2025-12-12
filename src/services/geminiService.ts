import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const generatePlasticAdvice = async (
  userQuery: string
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I cannot connect to the server right now (Missing API Key).";
  }

  try {
    const systemInstruction = `
      You are an expert industrial plastic consultant for 'Takzarf Plastic'.
      The company manufactures high-quality plastic crates, buckets, pallets, and household containers.
      
      Tone: Professional, helpful, technical but accessible.
      
      Key selling points to emphasize if relevant:
      1. Durability and impact resistance.
      2. Food-grade materials for specific containers.
      3. Customizability (colors, logos).
      4. Sustainability and recycling capabilities.
      
      Keep responses concise (under 100 words) and encourage the user to use the 'Contact Us' form for quotes.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: userQuery }] }],
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return (
      response.text ||
      "I apologize, I couldn't generate a response at this time."
    );
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the knowledge base. Please try again later.";
  }
};
