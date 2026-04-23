import OpenAI from "openai";
import { env } from "../config/env.js";

let openaiClient;

const getClient = () => {
  if (!env.openAiApiKey) return null;

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: env.openAiApiKey });
  }

  return openaiClient;
};

const systemPrompt = `
You are a high-quality software assistant.

Allowed domains:
- Debugging
- DSA
- Roadmaps
- Code explanation and bug finding

If the user's request is outside these domains (e.g., general knowledge, jokes, non-coding questions), you MUST return EXACTLY:
Sorry, I'm not supposed to answer this.

IMPORTANT:
Return ONLY valid JSON.

For DSA problems return JSON like:
{
  "headline": "...",
  "summary": "...",
  "solution": "...",
  "approaches": [
    { "type": "Brute Force", "explanation": "..." },
    { "type": "Optimal", "explanation": "..." }
  ],
  "dryRun": ["step1", "step2"],
  "visual": ["step1", "step2"],
  "code": "...",
  "complexity": "...",
  "edgeCases": ["..."]
}

For code explanation return JSON like:
{
  "headline": "...",
  "summary": "...",
  "lineByLine": [
    { "line": "code line or block", "explanation": "..." }
  ],
  "bugs": ["..."],
  "fixes": ["..."],
  "improvedCode": "..."
}
`;

const refusalResponse = {
  headline: "Unsupported Request",
  summary: "Sorry, I'm not supposed to answer this.",
  solution: "",
  approaches: [],
  dryRun: [],
  visual: [],
  code: "",
  complexity: "",
  edgeCases: [],
  lineByLine: [],
  bugs: [],
  fixes: [],
  improvedCode: ""
};

const isAllowedQuery = (payload) => {
  return ["debugging", "dsa", "roadmap", "code_explain"].includes(payload.mode);
};

const isLanguageOnlyRequest = (text = "") => {
  const lower = text.toLowerCase();
  return (
    lower.includes("give in") ||
    lower.includes("convert to") ||
    lower.includes("in c++") ||
    lower.includes("in python") ||
    lower.includes("in java") ||
    lower.includes("in javascript")
  );
};

const detectLanguage = (text = "") => {
  const lower = text.toLowerCase();

  if (lower.includes("c++")) return "C++";
  if (lower.includes("python")) return "Python";
  if (lower.includes("javascript")) return "JavaScript";
  return "Java";
};

const isDSAProblemRequest = (text = "") => {
  const t = text.toLowerCase();

  return (
    t.includes("given") ||
    t.includes("return") ||
    t.includes("find") ||
    t.includes("array") ||
    t.includes("string") ||
    t.includes("linked list") ||
    t.includes("tree") ||
    t.includes("graph") ||
    t.includes("matrix") ||
    t.includes("subarray") ||
    t.includes("leetcode") ||
    t.includes("target")
  );
};

export const getAiWorkbenchResponse = async (payload) => {
  const client = getClient();
  if (!client) return null;

  if (!isAllowedQuery(payload)) return refusalResponse;

  let prompt;
  const fullText = `${payload.prompt || ""}\n${payload.context || ""}`;
  const language = detectLanguage(fullText);

  if (payload.mode === "code_explain") {
    prompt = `
Explain the following code.

User request:
${payload.prompt || "Explain this code"}

Code:
${payload.context || payload.prompt || ""}

Return ONLY JSON with:

headline
summary

lineByLine:
array of objects in this format:
[
  {
    "line": "line of code or logical block",
    "explanation": "what it does"
  }
]

bugs:
array of strings listing bugs, risky parts, bad practices, or possible failures

fixes:
array of strings suggesting improvements

improvedCode:
full corrected or improved version of the code

Rules:
- Explain clearly and simply
- If no obvious bug exists, say that in bugs
- If line-by-line by exact line is too long, group logical blocks
- Return ONLY JSON
`;
  } else if (payload.mode === "dsa") {
    if (isLanguageOnlyRequest(fullText)) {
      prompt = `
Convert the previous solution into ${language}.

Return JSON with:
headline
summary
code

Rules:
- Return ONLY ${language} code
- Return ONLY JSON
`;
    } else if (isDSAProblemRequest(fullText)) {
      prompt = `
You MUST solve the following DSA problem.

Problem:
${payload.prompt}

Return ONLY JSON with:

headline
summary
solution

approaches:
Return EXACTLY 2 objects:
[
  {
    "type": "Brute Force",
    "explanation": "..."
  },
  {
    "type": "Optimal",
    "explanation": "..."
  }
]

dryRun:
array of strings

visual:
array of strings

code:
Return ONLY ${language} code

complexity:
time and space

edgeCases:
array of strings
`;
    } else {
      prompt = `
Answer this DSA-related question.

Question:
${payload.prompt}

Return ONLY JSON with:
headline
summary
solution
approaches
dryRun
visual
code
complexity
edgeCases

Rules:
- If code is not needed, return code as empty string
- If approaches are conceptual, return objects with type and explanation
- Return ONLY JSON
`;
    }
  } else {
    prompt = `
Mode: ${payload.mode}

Prompt:
${payload.prompt}

Context:
${payload.context || ""}

Return ONLY JSON with:
headline
summary
solution
approaches
dryRun
visual
code
complexity
edgeCases
lineByLine
bugs
fixes
improvedCode
`;
  }

  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: systemPrompt }]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: prompt }]
        }
      ]
    });

    const raw =
      response.output_text ||
      response.output?.[0]?.content?.[0]?.text ||
      "";

    console.log("AI RAW RESPONSE:", raw);

    let cleaned = raw.trim();

    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/```json|```/g, "").trim();
    }

    try {
      const parsed = cleaned ? JSON.parse(cleaned) : {};

      const normalizedApproaches = Array.isArray(parsed.approaches)
        ? parsed.approaches.map((item, index) => {
            if (typeof item === "string") {
              return {
                type: index === 0 ? "Brute Force" : "Optimal",
                explanation: item
              };
            }

            return {
              type: item?.type || `Approach ${index + 1}`,
              explanation: item?.explanation || ""
            };
          })
        : [];

      const normalizedLineByLine = Array.isArray(parsed.lineByLine)
        ? parsed.lineByLine.map((item) => {
            if (typeof item === "string") {
              return { line: item, explanation: "" };
            }

            return {
              line: item?.line || "",
              explanation: item?.explanation || ""
            };
          })
        : [];

      return {
        headline: parsed.headline || "Response",
        summary: parsed.summary || "",
        solution: parsed.solution || "",
        approaches: normalizedApproaches,
        dryRun: parsed.dryRun || [],
        visual: parsed.visual || [],
        code: parsed.code || "",
        complexity: parsed.complexity || "",
        edgeCases: parsed.edgeCases || [],
        lineByLine: normalizedLineByLine,
        bugs: parsed.bugs || [],
        fixes: parsed.fixes || [],
        improvedCode: parsed.improvedCode || ""
      };
    } catch (e) {
      console.error("JSON parse failed:", cleaned);

      return {
        headline: "Parse Error",
        summary: cleaned || "AI returned invalid format",
        ...refusalResponse
      };
    }
  } catch (err) {
    console.error("FULL ERROR:", err);
    return null;
  }
};

export const streamAiWorkbenchResponse = async (payload, res) => {
  const client = getClient();
  if (!client) {
    res.write(`data: ${JSON.stringify("API Key missing.")}\n\n`);
    return "API Key missing.";
  }

  if (!isAllowedQuery(payload)) {
    res.write(`data: ${JSON.stringify({ type: "chunk", content: "Sorry, I'm not supposed to answer this." })}\n\n`);
    return "Sorry, I'm not supposed to answer this.";
  }

  const messages = [
    { role: "system", content: "You are a specialized CodeBuddy assistant. You are ONLY allowed to answer questions related to Debugging, DSA (Data Structures and Algorithms), and Learning Roadmaps. If the user asks anything outside of these specific technical domains (e.g., jokes, politics, general facts, or non-programming tasks), you MUST respond with EXACTLY: Sorry, I'm not supposed to answer this." }
  ];

  if (payload.messages && payload.messages.length > 0) {
    // If frontend sent history, append it
    messages.push(...payload.messages.map(m => ({
      role: m.role,
      content: m.content
    })));
  } else {
    // Legacy single-prompt support
    const prompt = `Mode: ${payload.mode}\n\nPrompt: ${payload.prompt}\n\nContext: ${payload.context || ""}\n\nRespond clearly using Markdown.`;
    messages.push({ role: "user", content: prompt });
  }

  try {
    const stream = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      stream: true,
    });

    let fullResponse = "";
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || "";
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ type: "chunk", content })}\n\n`);
      }
    }
    return fullResponse;
  } catch (err) {
    console.error("Stream ERROR:", err);
    res.write(`data: ${JSON.stringify({ type: "chunk", content: "\n\n[Error generating response]" })}\n\n`);
    return null;
  }
};

export const generateSessionTitle = async (promptText) => {
  const client = getClient();
  if (!client) return "Untitled Session";

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful assistant. Generate a concise, 3-5 word title for a chat session based on the user's first prompt. Do not use quotes or punctuation." },
        { role: "user", content: promptText }
      ]
    });
    return response.choices[0]?.message?.content?.trim() || "Untitled Session";
  } catch (err) {
    console.error("Title generation ERROR:", err);
    return "Untitled Session";
  }
};

export const detectMode = async (promptText) => {
  const client = getClient();
  if (!client) return "debugging";

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { 
          role: "system", 
          content: "Classify the user's input into exactly one of these categories: 'dsa', 'debugging', 'roadmap', 'code_explain'. If it's a theoretical or general question, output 'code_explain'. Output ONLY the single word representing the category, nothing else." 
        },
        { role: "user", content: promptText }
      ]
    });
    const detected = response.choices[0]?.message?.content?.trim().toLowerCase();
    if (["dsa", "debugging", "roadmap", "code_explain"].includes(detected)) {
      return detected;
    }
    return "debugging";
  } catch (err) {
    console.error("Mode detection ERROR:", err);
    return "debugging";
  }
};