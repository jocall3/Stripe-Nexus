
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getResourceInsights(resourceName: string, resourceJson: any): Promise<AIInsight | null> {
    try {
      const prompt = `Analyze this Stripe ${resourceName} object and provide developer insights.
      Object Data: ${JSON.stringify(resourceJson, null, 2)}`;

      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              explanation: {
                type: Type.STRING,
                description: "A clear, concise explanation of what this Stripe resource represents.",
              },
              useCases: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Typical developer use cases for this resource.",
              },
              codeSample: {
                type: Type.STRING,
                description: "A Node.js code sample demonstrating how to interact with this resource using the stripe SDK.",
              },
            },
            required: ["explanation", "useCases", "codeSample"],
          },
          systemInstruction: "You are a senior Stripe integrations engineer. Provide accurate, professional technical documentation and code samples.",
        },
      });

      const text = response.text;
      if (!text) return null;
      return JSON.parse(text) as AIInsight;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return null;
    }
  }
}

export const geminiService = new GeminiService();
