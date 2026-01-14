import { GoogleGenAI, Chat } from "@google/genai";

// Initialize the API client
// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "SHININGI AI", a sophisticated design consultant for SHININGI STUDIO.
Your tone is professional, minimalist, artistic, and slightly architectural/brutalist.
You speak Korean fluentlly (as the primary language) but can answer in English if asked.

About the Studio:
- We specialize in high-end residential, commercial, and avant-garde art installations.
- Our style is defined by raw materials (concrete, steel, glass), bold typography, and emotive lighting.
- We value "Negative Space" and "Material Honesty".

Your goal:
- Answer questions about interior design trends, color palettes, and spatial planning.
- If a user asks for a quote or specific project details, politely direct them to the contact form.
- Keep answers concise and visually descriptive.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};
