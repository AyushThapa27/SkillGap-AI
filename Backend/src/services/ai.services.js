const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe(
      "A score between 0 to 100 indicating how well the candidate's profile matches the job description.",
    ),
  technicalQuestions: z.array(
    z.object({
      question: z
        .string()
        .describe("The technical question that can be asked in the interview"),

      intention: z
        .string()
        .describe("The interviewer's intention behind asking this question"),

      answer: z
        .string()
        .describe(
          "How to answer this question, including important points and approach",
        ),
    }),
  ),

  behavioralQuestions: z.array(
    z.object({
      question: z
        .string()
        .describe(
          "The behavioural question that can be asked in the interview",
        ),

      intention: z
        .string()
        .describe("The interviewer's intention behind asking this question"),

      answer: z
        .string()
        .describe(
          "How to answer this question, including important points and approach",
        ),
    }),
  ),

  skillGap: z.array(
    z.object({
      skill: z.string().describe("The skill that the candidate is lacking"),

      severity: z
        .enum(["low", "medium", "high"])
        .describe("The severity of the skill gap"),
    }),
  ),

  preparationPlan: z.array(
    z.object({
      day: z
        .number()
        .describe("The day number in the preparation plan, starting from 1"),

      focus: z.string().describe("The main focus of this preparation day"),

      tasks: z.string().describe("The tasks to complete on this day"),
    }),
  ),
});

async function generateInterviewReport({
  resume,
  jobDescription,
  selfDescription,
}) {
  const prompt = `Generate an interview report for a candidate with the folling details :
  Resume : ${resume},Job description : ${jobDescription}, self description : ${selfDescription}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: zodToJsonSchema(interviewReportSchema),
    },
  });

  const report = JSON.parse(response.text);
  return interviewReportSchema.parse(report);
}

module.exports = generateInterviewReport;
