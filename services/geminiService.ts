
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractedData } from "../types";

export const extractTableFromImage = async (base64DataUrl: string): Promise<ExtractedData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const mimeTypeMatch = base64DataUrl.match(/^data:(.*);base64,/);
  const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : "image/png";
  const base64Data = base64DataUrl.split(",")[1];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: "请分析这张图片并提取其中的所有表格数据。返回一个 JSON 对象。'headers' 是列名数组，'rows' 是数据的二维数组（即数组的数组）。确保 'rows' 中的每个子数组的元素顺序与 'headers' 一一对应。如果某单元格为空，请填入空字符串。",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "表格的列标题数组",
            },
            rows: {
              type: Type.ARRAY,
              items: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "每一行的数据数组，顺序需与 headers 保持一致"
              },
              description: "所有行的数据",
            },
          },
          required: ["headers", "rows"],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("模型返回了空响应。图片可能太模糊或不包含清晰的表格。");
    }

    const rawData = JSON.parse(responseText);
    
    // 验证基本数据结构
    if (!rawData.headers || !Array.isArray(rawData.headers) || !rawData.rows || !Array.isArray(rawData.rows)) {
      throw new Error("AI 无法在这张图片中识别出清晰的表格结构。请尝试拍摄更清晰的照片。");
    }

    // 将二维数组转换为对象数组，以适配现有的 ExtractedData 接口和表格渲染逻辑
    const headers = rawData.headers;
    const rows = rawData.rows.map((rowArray: string[]) => {
      const rowObj: Record<string, any> = {};
      headers.forEach((header: string, index: number) => {
        rowObj[header] = rowArray[index] !== undefined ? rowArray[index] : "";
      });
      return rowObj;
    });

    return { headers, rows };
  } catch (error: any) {
    console.error("Gemini API Error Detail:", error);
    
    if (error.message?.includes("finishReason: SAFETY")) {
      throw new Error("由于内容安全策略，该图片被拦截。请尝试使用不包含敏感信息的文档。");
    }
    
    if (error instanceof SyntaxError) {
      throw new Error("解析提取的数据时出错，请重试。");
    }
    
    // 提取更友好的 API 错误信息
    let errorMessage = error.message || "分析图片时发生未知错误。";
    if (errorMessage.includes("INVALID_ARGUMENT")) {
      errorMessage = "发送给 AI 的指令格式有误，请刷新页面重试。";
    }

    throw new Error(errorMessage);
  }
};
