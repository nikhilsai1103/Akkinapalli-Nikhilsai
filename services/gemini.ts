import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Fallback if env var is missing (for dev environment safety, though instructions imply it's there)
const ai = new GoogleGenAI({ apiKey });

export const generateAnnouncement = async (topic: string, tone: 'formal' | 'urgent' | 'celebratory'): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Write a professional college announcement about "${topic}". The tone should be ${tone}. Keep it concise (under 150 words). Structure it with a clear subject line at the top.`;
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    
    return response.text || "Failed to generate announcement.";
  } catch (error) {
    console.error("AI Error:", error);
    return "An error occurred while generating the announcement. Please check your API key configuration.";
  }
};

export const analyzeData = async (query: string, dataContext: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    // We feed a truncated version of data to context to avoid token limits if data were huge, 
    // but for this app, mock data is small.
    const prompt = `
      You are an intelligent assistant for a college management system.
      Here is the current dataset in JSON format:
      ${dataContext}

      User Query: ${query}

      Please provide a helpful, insightful answer based strictly on the data provided above. 
      If the data doesn't contain the answer, say so.
      Format the answer nicely using Markdown.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "I couldn't analyze the data.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "I encountered an error processing your request.";
  }
};

export const askStudyAssistant = async (question: string, major: string): Promise<string> => {
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `
        You are a helpful academic tutor for a college student majoring in ${major}.
        
        Student Question: ${question}
        
        Provide a clear, educational, and encouraging answer. If it's a complex topic, summarize the key concepts.
      `;
  
      const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents: prompt,
      });
  
      return response.text || "I couldn't find an answer to that.";
    } catch (error) {
      console.error("AI Tutor Error:", error);
      return "Sorry, I'm having trouble connecting to the knowledge base right now.";
    }
  };
