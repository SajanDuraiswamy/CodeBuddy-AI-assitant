// import mongoose from "mongoose";

// const debugSessionSchema = new mongoose.Schema(
//   {
//     mode: {
//       type: String,
//       enum: ["debugging", "dsa", "roadmap"],
//       required: true
//     },
//     title: {
//       type: String,
//       trim: true,
//       required: true
//     },
//     stack: {
//       type: String,
//       trim: true,
//       default: "General"
//     },
//     currentLevel: {
//       type: String,
//       default: ""
//     },
//     timeframe: {
//       type: String,
//       default: ""
//     },
//     goals: {
//       type: String,
//       default: ""
//     },
//     prompt: {
//       type: String,
//       required: true
//     },
//     context: {
//       type: String,
//       default: ""
//     },
//     result: {
//       headline: String,
//       summary: String,
//       confidence: Number,
//       focusAreas: [String],
//       actionPlan: [
//         {
//           title: String,
//           detail: String
//         }
//       ],
//       practiceItems: [
//         {
//           title: String,
//           difficulty: String,
//           detail: String
//         }
//       ],
//       roadmap: [
//         {
//           phase: String,
//           duration: String,
//           goals: [String]
//         }
//       ],
//       resources: [String]
//     }
//   },
//   { timestamps: true }
// );

// export const DebugSession = mongoose.models.DebugSession || mongoose.model("DebugSession", debugSessionSchema);


import mongoose from "mongoose";

const debugSessionSchema = new mongoose.Schema(
  {
    mode: String,
    title: String,
    stack: String,
    currentLevel: String,
    timeframe: String,
    goals: String,
    prompt: String, // Kept for legacy support
    context: String, // Kept for legacy support
    result: Object, // Kept for legacy support
    messages: [
      {
        role: String,
        content: String
      }
    ]
  },
  { timestamps: true }
);

const DebugSession = mongoose.model("DebugSession", debugSessionSchema);

export default DebugSession;
