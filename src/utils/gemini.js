import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const prioritizeTasks = async (tasks) => {
    if (!API_KEY) {
        console.warn("Gemini API key not found. Skipping AI prioritization.");
        return tasks;
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
            You are an AI life assistant for "Task Pilot". 
            I have a list of tasks that need to be prioritized. 
            Please analyze the following tasks and return them in a logically prioritized order (High, Medium, Low).
            Consider urgency, potential impact, and optimal focus windows (mornings for deep work, afternoons for admin).

            Current Tasks:
            ${JSON.stringify(tasks, null, 2)}

            Return only a valid JSON array of the same task objects, but with updated 'priority' fields (high, medium, low) and sorted from most important to least important.
            Do not include any other text or explanation.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up the response if necessary (sometimes Gemini adds markdown blocks)
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        const cleanedJson = jsonMatch ? jsonMatch[0] : text;

        return JSON.parse(cleanedJson);
    } catch (error) {
        console.error("Gemini Prioritization Error:", error);
        return tasks; // Return original if AI fails
    }
};

export const getSmartWellnessInsight = async (data) => {
    // Note: Health module was removed, but keeping this as a utility for potential general life coaching
    return "Stay focused and maintain your momentum!";
};
