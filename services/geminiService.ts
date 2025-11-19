import { GoogleGenAI, Type } from "@google/genai";
import { AtsAnalysisResult, ResumeFile } from "../types";

export const analyzeResumeWithGemini = async (
  resumeFile: ResumeFile,
  jobDescription: string
): Promise<AtsAnalysisResult> => {
  
  // Initialize the AI client directly with the environment variable
  if (!process.env.API_KEY) {
     throw new Error("API Key is missing. Please check your .env file or Vercel settings.");
  }

  // Split keys by comma and pick a random one
  const keys = process.env.API_KEY.split(',').map(k => k.trim()).filter(k => k.length > 0);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  
  console.log(`Using API Key index: ${keys.indexOf(randomKey)} (Total keys: ${keys.length})`);

  const ai = new GoogleGenAI({ apiKey: randomKey });

  const prompt = `
    You are an elite Application Tracking System (ATS) and Senior Technical Recruiter at a top-tier tech company.
    Your task is to perform a deep-dive analysis of the candidate's uploaded resume against the provided job description.

    JOB DESCRIPTION:
    ${jobDescription.substring(0, 15000)}

    TASK:
    1. Analyze the resume (provided as a file attachment) against the Job Description.
    2. Calculate a global match score (0-100).
    3. Provide a breakdown of the score:
       - Keywords (Do they match the JD jargon?)
       - Experience (Is the depth sufficient?)
       - Formatting (Is it ATS friendly?)
       - Impact (Are there metrics and results?)
    4. Extract "Hard Skills" and "Soft Skills" found in the resume.
    5. Identify "Missing Keywords" that are crucial for the JD but absent in the resume.
    6. Identify "Present Keywords" that triggered a match.
    7. Detect formatting errors (headers, tables, columns, fonts).
    8. Write a powerful "Tailored Professional Summary" that the candidate can swap in.
    9. Provide 3-5 high-priority "Bullet Point Improvements". Rewrite weak bullets to be result-oriented using the Google XYZ formula (Accomplished [X] as measured by [Y], by doing [Z]).

    Output strictly JSON matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: resumeFile.mimeType,
            data: resumeFile.base64
          }
        },
        {
          text: prompt
        }
      ]
    },
    config: {
      systemInstruction: "You are a strict, high-precision ATS analyzer. Be critical. Don't hallucinate skills not present.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER, description: "Overall match score 0-100" },
          scoreBreakdown: {
            type: Type.OBJECT,
            properties: {
              keywords: { type: Type.INTEGER },
              experience: { type: Type.INTEGER },
              formatting: { type: Type.INTEGER },
              impact: { type: Type.INTEGER }
            }
          },
          matchLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Perfect"] },
          summaryAnalysis: { type: Type.STRING, description: "Executive summary of the analysis" },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          presentKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          skills: {
             type: Type.OBJECT,
             properties: {
               hard: { type: Type.ARRAY, items: { type: Type.STRING } },
               soft: { type: Type.ARRAY, items: { type: Type.STRING } }
             }
          },
          formattingIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
          tailoredSummary: { type: Type.STRING },
          improvements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                section: { type: Type.STRING },
                original: { type: Type.STRING },
                improved: { type: Type.STRING },
                explanation: { type: Type.STRING },
                priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
              }
            }
          }
        },
        required: ["score", "scoreBreakdown", "matchLevel", "summaryAnalysis", "missingKeywords", "presentKeywords", "skills", "formattingIssues", "tailoredSummary", "improvements"]
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as AtsAnalysisResult;
  }
  
  throw new Error("Failed to generate analysis");
};