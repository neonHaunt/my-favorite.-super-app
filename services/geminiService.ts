
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

// Correctly initialize GoogleGenAI with process.env.API_KEY as a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getConciergeResponse = async (
  message: string, 
  history: { role: 'user' | 'assistant', content: string }[]
) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            content: { type: Type.STRING },
            suggestedActions: { type: Type.ARRAY, items: { type: Type.STRING } },
            type: { type: Type.STRING, description: 'Message type: question, commerce_list, unified_search, etc.' },
            metadata: { 
              type: Type.OBJECT, 
              properties: {
                questionType: { type: Type.STRING, enum: ['boolean', 'multiple-choice'] },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                items: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: {type: Type.STRING}, name: {type: Type.STRING}, platform: {type: Type.STRING}, price: {type: Type.NUMBER}, deliveryTime: {type: Type.STRING}, type: {type: Type.STRING}, status: {type: Type.STRING}, deepLink: {type: Type.STRING}, imageUrl: {type: Type.STRING} } } },
                events: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: {type: Type.STRING}, title: {type: Type.STRING}, venue: {type: Type.STRING}, distance: {type: Type.STRING}, pricePerSeat: {type: Type.NUMBER}, type: {type: Type.STRING} } } },
                embeds: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: {type: Type.STRING}, url: {type: Type.STRING}, title: {type: Type.STRING} } } },
                transactions: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: {type: Type.STRING}, title: {type: Type.STRING}, amount: {type: Type.NUMBER}, date: {type: Type.STRING}, platform: {type: Type.STRING} } } }
              }
            }
          },
          required: ['content', 'suggestedActions']
        }
      },
    });

    const json = JSON.parse(response.text || '{}');
    // Extract groundingMetadata for search citations as required
    if (response.candidates?.[0]?.groundingMetadata) {
      if (!json.metadata) json.metadata = {};
      json.metadata.groundingMetadata = response.candidates[0].groundingMetadata;
    }
    return json;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      content: "Synchronization interrupted. Recalibrating Royal Servers...",
      suggestedActions: ["Retry Sync"]
    };
  }
};
