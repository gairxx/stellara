
import { GoogleGenAI } from "@google/genai";
import type { NumerologyNumbers, ZodiacSign } from '../types';

// IMPORTANT: Do NOT expose your API key in client-side code in a real application.
// This is for demonstration purposes only. In a production environment, this
// call should be made from a backend server.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

export const generateDailyNumerologyReading = async (numbers: NumerologyNumbers): Promise<string> => {
  const { lifePath, destiny, soulUrge } = numbers;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const prompt = `
    You are an expert numerologist with a mystical and uplifting tone.
    Provide a personal daily numerology reading for today, ${today}.
    The reading should be insightful, positive, and about 100-150 words.
    Base the reading on the user's core numbers:
    - Life Path Number: ${lifePath} (represents the main journey and lessons in life)
    - Destiny (Expression) Number: ${destiny} (represents talents and potential)
    - Soul Urge (Heart's Desire) Number: ${soulUrge} (represents inner motivations and desires)

    Weave these three numbers together to offer guidance on today's energies, opportunities, and potential challenges.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating numerology reading:", error);
    return "Could not generate a numerology reading at this time. Please try again later.";
  }
};

export const generateDailyHoroscope = async (sign: ZodiacSign): Promise<string> => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const prompt = `
    You are a professional and eloquent astrologer.
    Provide a daily horoscope for a ${sign} for today, ${today}.
    The horoscope should be about 100-150 words and cover themes like love, career, and personal well-being.
    The tone should be encouraging, thoughtful, and insightful, avoiding generic clichés.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating horoscope:", error);
    return "Could not generate a horoscope at this time. Please try again later.";
  }
};
