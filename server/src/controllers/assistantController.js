// import mongoose from "mongoose";
// import { DebugSession } from "../models/DebugSession.js";
// import { getAiWorkbenchResponse } from "../services/openaiService.js";

// const canPersist = () => mongoose.connection.readyState === 1;

// const normalizeBody = (body) => ({
//   mode: body.mode || "debugging",
//   title: (body.title || "Untitled Session").trim(),
//   stack: (body.stack || "General").trim(),
//   currentLevel: (body.currentLevel || "").trim(),
//   timeframe: (body.timeframe || "").trim(),
//   goals: (body.goals || "").trim(),
//   prompt: (body.prompt || "").trim(),
//   context: body.context || ""
// });

// const fallbackByMode = (body) => {
//   const shared = {
//     confidence: 0.58,
//     resources: [
//       "Turn the plan into daily reps instead of one large study block.",
//       "Review one previous session before starting a new one.",
//       "Track friction points so the next plan can adapt."
//     ]
//   };

//   if (body.mode === "dsa") {
//     return {
//       ...shared,
//       headline: "DSA prep loop ready",
//       summary: "Build pattern recognition first, then timed problem solving, then verbal explanation under interview pressure.",
//       focusAreas: ["Arrays and hashing", "Two pointers and sliding window", "Binary search and trees"],
//       actionPlan: [
//         { title: "Pattern block", detail: "Spend the first week grouping problems by pattern instead of by platform tag." },
//         { title: "Timed reps", detail: "Solve 2 medium problems per session with a short reflection after each one." },
//         { title: "Explain aloud", detail: "After solving, restate the brute force path, optimized path, and complexity tradeoff." }
//       ],
//       practiceItems: [
//         { title: "Top K Frequent Elements", difficulty: "medium", detail: "Use it to rehearse hashing plus heap tradeoffs." },
//         { title: "Longest Substring Without Repeating Characters", difficulty: "medium", detail: "Good sliding-window fluency check." },
//         { title: "Lowest Common Ancestor", difficulty: "medium", detail: "Practice tree recursion and base-case clarity." }
//       ],
//       roadmap: [
//         { phase: "Foundation", duration: "Week 1-2", goals: ["Cover core patterns", "Write clean complexity notes"] },
//         { phase: "Interview reps", duration: "Week 3-4", goals: ["Timed medium questions", "Verbalize tradeoffs clearly"] },
//         { phase: "Refinement", duration: "Week 5+", goals: ["Revisit misses", "Add company-style mocks"] }
//       ]
//     };
//   }

//   if (body.mode === "roadmap") {
//     return {
//       ...shared,
//       headline: "Learning roadmap drafted",
//       summary: "Sequence the roadmap around capability building, not random resource collection.",
//       focusAreas: ["Core fundamentals", "Portfolio proof", "Interview readiness"],
//       actionPlan: [
//         { title: "Choose one north star", detail: "Anchor the roadmap to one role or outcome so priorities stop drifting." },
//         { title: "Split into milestones", detail: "Use 2-4 week milestones with one clear proof of progress per phase." },
//         { title: "Protect practice time", detail: "Reserve recurring implementation time, not only reading time." }
//       ],
//       practiceItems: [
//         { title: "Weekly build sprint", difficulty: "medium", detail: "Ship one small project or feature every week." },
//         { title: "Reflection log", difficulty: "easy", detail: "Write what changed in understanding after each study block." },
//         { title: "Mock checkpoint", difficulty: "medium", detail: "Test yourself at the end of each phase." }
//       ],
//       roadmap: [
//         { phase: "Foundation", duration: "Month 1", goals: ["Cover basics", "Set tooling and study rhythm"] },
//         { phase: "Execution", duration: "Month 2-3", goals: ["Ship projects", "Deepen chosen specialty"] },
//         { phase: "Polish", duration: "Month 4", goals: ["Portfolio cleanup", "Resume and interview prep"] }
//       ]
//     };
//   }

//   return {
//     ...shared,
//     headline: "Debugging plan prepared",
//     summary: "Debugging improves fastest when you pair reproduction discipline with instrumentation and a clear narrowing loop.",
//     focusAreas: ["Reliable reproduction", "State and data flow tracing", "Post-fix verification"],
//     actionPlan: [
//       { title: "Reproduce on demand", detail: "Reduce the bug to the smallest repeatable path before changing code." },
//       { title: "Add observability", detail: "Log inputs, outputs, and branch decisions around the failing path." },
//       { title: "Verify the boundary", detail: "After the fix, test one happy path and one adjacent edge case." }
//     ],
//     practiceItems: [
//       { title: "Trace a failing request", difficulty: "medium", detail: "Follow one user action through client, API, and database layers." },
//       { title: "Write a hypothesis list", difficulty: "easy", detail: "List three plausible causes before editing code." },
//       { title: "Regression checklist", difficulty: "easy", detail: "Capture what must still work after the fix." }
//     ],
//     roadmap: [
//       { phase: "Stabilize", duration: "Day 1", goals: ["Reproduce reliably", "Identify the failing layer"] },
//       { phase: "Isolate", duration: "Day 2-3", goals: ["Prove the root cause", "Patch the smallest correct surface"] },
//       { phase: "Harden", duration: "Day 4", goals: ["Add test coverage", "Document what was learned"] }
//     ]
//   };
// };

// export const generateWorkbench = async (req, res, next) => {
//   try {
//     const body = normalizeBody(req.body);

//     if (body.prompt === "") {
//       return res.status(400).json({
//         message: "prompt is required."
//       });
//     }

//     const aiResult = await getAiWorkbenchResponse(body);
//     const result = aiResult || fallbackByMode(body);

//     let session = null;

//     if (canPersist()) {
//       session = await DebugSession.create({
//         mode: body.mode,
//         title: body.title,
//         stack: body.stack,
//         currentLevel: body.currentLevel,
//         timeframe: body.timeframe,
//         goals: body.goals,
//         prompt: body.prompt,
//         context: body.context,
//         result
//       });
//     }

//     res.json({
//       source: aiResult ? "openai" : "fallback",
//       result,
//       sessionId: session ? session._id : null
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// export const getRecentSessions = async (_req, res, next) => {
//   try {
//     if (canPersist() === false) {
//       return res.json([]);
//     }

//     const sessions = await DebugSession.find().sort({ createdAt: -1 }).limit(8).lean();
//     res.json(sessions);
//   } catch (error) {
//     next(error);
//   }
// };

import DebugSession from "../models/DebugSession.js";
import { getAiWorkbenchResponse, streamAiWorkbenchResponse, generateSessionTitle, detectMode } from "../services/openaiService.js";

const isDSAProblem = (text = "") => {
  const t = text.toLowerCase();

  return (
    t.includes("given") ||
    t.includes("return") ||
    t.includes("find") ||
    t.includes("leetcode") ||
    t.includes("problem") ||
    t.includes("array") ||
    t.includes("string") ||
    t.includes("integer") ||
    t.includes("digit") ||
    t.includes("digits") ||
    t.includes("reverse") ||
    t.includes("nums") ||
    t.includes("target") ||
    t.includes("tree") ||
    t.includes("graph") ||
    t.includes("linked list") ||
    t.includes("subarray") ||
    t.includes("substring") ||
    t.includes("matrix") ||
    t.includes("grid") ||
    t.includes("palindrome") ||
    t.includes("node")
  );
};

export const generateWorkbenchPlan = async (req, res) => {
  try {
    const payload = req.body;

    const enhancedPayload = {
      ...payload,
      isProblemRequest:
        payload.mode === "dsa" &&
        (isDSAProblem(payload.prompt) || isDSAProblem(payload.context))
    };

    const result = await getAiWorkbenchResponse(enhancedPayload);

    if (result == null) {
      return res.status(500).json({
        message: "Failed to generate workbench response."
      });
    }

    const savedSession = await DebugSession.create({
      mode: payload.mode,
      title: payload.title || "Untitled Session",
      stack: payload.stack || "",
      currentLevel: payload.currentLevel || "",
      timeframe: payload.timeframe || "",
      goals: payload.goals || "",
      prompt: payload.prompt || "",
      context: payload.context || "",
      result
    });

    return res.status(200).json({
      source: "openai",
      result,
      session: savedSession
    });
  } catch (error) {
    console.error("Workbench generation failed:", error);
    return res.status(500).json({
      message: "Something went wrong while generating the workbench response."
    });
  }
};

export const generateWorkbenchStream = async (req, res) => {
  try {
    const payload = req.body;
    let session;
    
    // Auto-detect mode if needed
    if (payload.mode === "auto") {
      payload.mode = await detectMode(payload.prompt);
    }

    // Combine prompt and context for the user message
    let userMessageContent = payload.prompt;
    if (payload.context) {
      userMessageContent += `\n\nContext:\n${payload.context}`;
    }

    if (payload.sessionId) {
      session = await DebugSession.findById(payload.sessionId);
    }
    
    if (!session) {
      // Create new session
      const title = payload.title || await generateSessionTitle(payload.prompt);
      session = await DebugSession.create({
        mode: payload.mode,
        title: title,
        stack: payload.stack || "",
        currentLevel: payload.currentLevel || "",
        timeframe: payload.timeframe || "",
        goals: payload.goals || "",
        messages: []
      });
    }

    // Append the new user message to the session's messages
    session.messages.push({ role: "user", content: userMessageContent });
    
    // Inject the message history into the payload for the OpenAI service
    payload.messages = session.messages;

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Send session ID back immediately so frontend can preserve context
    res.write(`data: ${JSON.stringify({ type: "session_id", id: session._id })}\n\n`);
    res.write(`data: ${JSON.stringify({ type: "mode_detected", mode: payload.mode })}\n\n`);

    const fullResponse = await streamAiWorkbenchResponse(payload, res);

    if (fullResponse) {
      session.messages.push({ role: "assistant", content: fullResponse });
      await session.save();
    }

    res.end();
  } catch (error) {
    console.error("Workbench streaming failed:", error);
    res.end();
  }
};

import { semanticChunker } from "../utils/chunker.js";

export const chunkCode = async (req, res) => {
  try {
    const { code, filename } = req.body;
    if (!code) {
      return res.status(400).json({ message: "No code provided for chunking." });
    }

    // Extract extension
    const ext = filename ? filename.split('.').pop() : "";
    
    // Process the code
    const chunks = semanticChunker(code, ext);

    res.json({ chunks });
  } catch (error) {
    console.error("Chunking failed:", error);
    res.status(500).json({ message: "Failed to chunk code." });
  }
};

export const getRecentSessions = async (_req, res) => {
  try {
    const sessions = await DebugSession.find()
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json(sessions);
  } catch (error) {
    console.error("Fetching sessions failed:", error);
    return res.status(500).json({
      message: "Failed to fetch recent sessions."
    });
  }
};

export const clearSessionHistory = async (_req, res) => {
  try {
    await DebugSession.deleteMany({});

    return res.status(200).json({
      message: "History cleared successfully."
    });
  } catch (error) {
    console.error("Clearing session history failed:", error);
    return res.status(500).json({
      message: "Failed to clear history."
    });
  }
};