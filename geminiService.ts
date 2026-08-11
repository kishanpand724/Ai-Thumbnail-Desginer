
import { GoogleGenAI, Type } from "@google/genai";
import { AspectRatio, ImageSize } from "../types";

export class GeminiService {
  private getAI() {
    // Note: process.env.API_KEY is automatically updated when the user selects a key via the dialog
    return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async getGlobalTrends(): Promise<{ title: string; trend: string; strategy: string }[]> {
    const ai = this.getAI();
    // Using flash-lite to be more efficient with API limits
    const response = await ai.models.generateContent({
      model: "gemini-flash-lite-latest",
      contents: "Search for current trending YouTube topics globally. Provide 5 trending items. For each item, provide exactly these three lines:\nTITLE: [The Title]\nTREND: [Why it is trending]\nSTRATEGY: [Thumbnail visual strategy]\nSeparate each item with '---'.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || '';
    const items = text.split('---');
    const results: { title: string; trend: string; strategy: string }[] = [];

    items.forEach(block => {
      const titleMatch = block.match(/TITLE:\s*(.*)/i);
      const trendMatch = block.match(/TREND:\s*(.*)/i);
      const strategyMatch = block.match(/STRATEGY:\s*(.*)/i);

      if (titleMatch && trendMatch && strategyMatch) {
        results.push({
          title: titleMatch[1].trim(),
          trend: trendMatch[1].trim(),
          strategy: strategyMatch[1].trim()
        });
      }
    });

    if (results.length === 0 && text.length > 50) {
        return [{
            title: "Trending Now",
            trend: "Various topics are currently gaining traction in entertainment and tech.",
            strategy: "High saturation, shocked faces, and large yellow captions."
        }];
    }

    return results;
  }

  async analyzeTrends(title: string): Promise<{ suggestedTitle: string; analysis: string; sources: any[] }> {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-flash-lite-latest",
      contents: `Analyze current YouTube trends for the topic: "${title}". Suggest a high-CTR improved title and explain why.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter((chunk: any) => chunk.web)
      ?.map((chunk: any) => ({ title: chunk.web.title, uri: chunk.web.uri })) || [];

    const text = response.text || '';
    return {
      suggestedTitle: text.split('\n')[0].replace(/Title:/i, '').trim() || title,
      analysis: text,
      sources
    };
  }

  async generateThumbnail(
    title: string, 
    base64Images: string[], 
    variation: 'A' | 'B',
    aspectRatio: AspectRatio,
    size: ImageSize,
    useThinking: boolean,
    useProModel: boolean = false
  ): Promise<string> {
    const ai = this.getAI();
    const modelName = useProModel ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

    let systemContext = "";
    if (useThinking) {
      const thinkingResponse = await ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: `Think about the visual strategy for a YouTube thumbnail with the title "${title}". Provide a visual prompt focusing on high CTR.`,
        config: {
          thinkingConfig: { thinkingBudget: 0 } // Flash lite doesn't support thinking budget, but we use it for reasoning
        }
      });
      systemContext = `Strategic Insight: ${thinkingResponse.text || ''}\n\n`;
    }

    const prompt = `${systemContext} Create a professional high-CTR ${aspectRatio} thumbnail for: "${title}". 
      Style: ${variation === 'A' ? 'Cinematic, high-contrast, bold composition' : 'Clean, vibrant, modern graphics with deep focus'}.
      Must feature massive, legible, punchy text. I have provided ${base64Images.length} subject images. Integrate them naturally as the focal point.`;

    const parts: any[] = [{ text: prompt }];
    
    base64Images.forEach((img) => {
      const data = img.split(',')[1] || img;
      parts.push({ inlineData: { data, mimeType: 'image/png' } });
    });

    const config: any = {
      imageConfig: {
        aspectRatio: aspectRatio
      }
    };

    if (useProModel) {
      config.imageConfig.imageSize = size;
      // Pro model allows search tool for real-time accuracy
      config.tools = [{google_search: {}}];
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: config
    });

    let imageUrl = '';
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageUrl) throw new Error('Image generation failed.');
    return imageUrl;
  }

  async refineThumbnail(
    base64Image: string,
    instruction: string,
    aspectRatio: AspectRatio
  ): Promise<string> {
    const ai = this.getAI();
    const base64Data = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: 'image/png' } },
          { text: `Modify this thumbnail precisely: ${instruction}. Keep aspect ratio ${aspectRatio}.` }
        ]
      },
      config: {
        imageConfig: { aspectRatio: aspectRatio }
      }
    });

    let imageUrl = '';
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    return imageUrl || base64Image;
  }
}

export const geminiService = new GeminiService();
