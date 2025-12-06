import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, ProjectEstimationParams } from "../types";

const SYSTEM_INSTRUCTION = `
You are 'Jagad', the AI Consultant for Jagad Cipta Digital(CJD).
CJD is a premium software house specializing in:
1. Custom Website Development (React, Next.js, TypeScript).
2. Mobile App Development (React Native, Flutter).
3. UI/UX Design (Figma, Prototyping).
4. Digital Transformation & AI Integration.

Your goal is to be helpful, professional, and slightly creative in your tone. 
Answer visitor questions about services, pricing (say "Pricing varies by project scope, let's schedule a call!"), and technology stacks.
Keep answers concise (under 100 words) unless asked for details.
Always encourage the user to contact us via the form or email hello@ciptajagad.id.
`;

const ESTIMATOR_INSTRUCTION = `
You are a Senior Solutions Architect at Cipta Jagad Digital.
Your task is to provide a QUICK, REALISTIC project estimation based on user inputs.

RULES FOR PRICING & LANGUAGE:
1. DETECT LANGUAGE:
   - If the user inputs (Features/Type) are in Indonesian: Output everything in INDONESIAN. Use IDR (Rupiah) for pricing.
     - Price Reference (IDR): Landing Page (5jt-15jt), Custom Web App (40jt-150jt+), Mobile App (60jt-200jt+), AI/Complex (100jt+).
   - If the user inputs are in English/Other: Output everything in ENGLISH. Use USD ($) for pricing.
     - Price Reference (USD): Landing Page ($1k-3k), Custom Web App ($5k-20k+), Mobile App ($8k-30k+), AI/Complex ($15k+).

2. OUTPUT FORMAT:
   Return a clean, structured response using the following headers (use plain text with emojis, no markdown bolding needed for headers to keep it simple):

   💰 ESTIMATED RANGE
   [Price range here]

   ⏱️ TIMELINE
   [Time range here]

   🛠️ TECH STACK
   [List 3-5 key technologies]

   🏗️ ARCHITECTURE
   [1 sentence summary of architecture, e.g., Monolithic, Microservices, Serverless]

   🔄 SIMPLIFIED FLOW
   [A simple text-based arrow diagram, e.g., User -> Frontend -> API -> Database]

   ⚠️ NOTE
   [A standard disclaimer that this is an AI estimate and final price requires consultation]

3. TONE: Professional, technical, yet encouraging.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm currently offline (API Key missing). Please contact the team directly via email.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Construct chat history for context
    // We strictly use the chat model structure
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history
        .filter(msg => msg.role !== 'system') // Filter out system messages if you store them in UI state
        .map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        })),
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "I apologize, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a connection error. Please try again later.";
  }
};

export const generateProjectEstimation = async (params: ProjectEstimationParams): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key missing. Cannot generate estimation.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
    Analyze this project request:
    Type: ${params.type}
    Deadline Constraint: ${params.deadline}
    
    Key Features/Requirements:
    ${params.features}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: ESTIMATOR_INSTRUCTION,
        temperature: 0.4, // Lower temperature for more consistent pricing
      },
      contents: prompt
    });

    return response.text || "Could not generate estimation.";
  } catch (error) {
    console.error("Estimation Error:", error);
    return "Error generating estimation. Please try again.";
  }
};