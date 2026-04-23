// // // import cors from "cors";
// // // import express from "express";
// // // import { env } from "./config/env.js";
// // // import { connectDb } from "./db/connectDb.js";
// // // import assistantRoutes from "./routes/assistantRoutes.js";

// // // const app = express();

// // // app.use(
// // //   cors({
// // //     origin: env.clientUrl
// // //   })
// // // );
// // // app.use(express.json({ limit: "2mb" }));

// // // app.get("/api/health", (_req, res) => {
// // //   res.json({ ok: true, service: "smart-coding-assistant-api" });
// // // });

// // // app.use("/api/assistant", assistantRoutes);

// // // app.use((error, _req, res, _next) => {
// // //   console.error(error);

// // //   res.status(500).json({
// // //     message: error.message || "Internal server error"
// // //   });
// // // });

// // // connectDb(env.mongoUri).finally(() => {
// // //   app.listen(env.port, () => {
// // //     console.log(`Server running on http://localhost:${env.port}`);
// // //   });
// // // });



// // import cors from "cors";
// // import express from "express";
// // import { env } from "./config/env.js";
// // import { connectDb } from "./db/connectDb.js";
// // import assistantRoutes from "./routes/assistantRoutes.js";
// // import authRoutes from "./routes/authRoutes.js";

// // const app = express();

// // app.use(
// //   cors({
// //     // origin: env.clientUrl,
// //     // credentials: true
// //     origin: "http://localhost:5173",
// //     credentials: true
// //   })
// // );

// // app.use(express.json({ limit: "2mb" }));

// // app.get("/api/health", (_req, res) => {
// //   res.json({ ok: true, service: "smart-coding-assistant-api" });
// // });

// // app.use("/api/auth", authRoutes);
// // app.use("/api/assistant", assistantRoutes);

// // app.use((error, _req, res, _next) => {
// //   console.error(error);

// //   res.status(500).json({
// //     message: error.message || "Internal server error"
// //   });
// // });

// // connectDb(env.mongoUri).finally(() => {
// //   app.listen(env.port, () => {
// //     console.log(`Server running on http://localhost:${env.port}`);
// //   });
// // });



// import cors from "cors";
// import express from "express";
// import { env } from "./config/env.js";
// import { connectDb } from "./db/connectDb.js";
// import assistantRoutes from "./routes/assistantRoutes.js";
// import authRoutes from "./routes/authRoutes.js";

// const app = express();

// const allowedOrigin = env.clientUrl || "http://localhost:5173";

// app.use(
//   cors({
//     origin: allowedOrigin,
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"]
//   })
// );

// app.use(express.json({ limit: "2mb" }));

// app.get("/api/health", (_req, res) => {
//   res.json({ ok: true, service: "smart-coding-assistant-api" });
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/assistant", assistantRoutes);

// app.use((error, _req, res, _next) => {
//   console.error(error);
//   res.status(500).json({
//     message: error.message || "Internal server error"
//   });
// });

// connectDb(env.mongoUri)
//   .then(() => {
//     app.listen(env.port, () => {
//       console.log(`Server running on http://localhost:${env.port}`);
//       console.log(`Allowed client origin: ${allowedOrigin}`);
//     });
//   })
//   .catch((error) => {
//     console.error("Database connection failed:", error);
//     process.exit(1);
//   });



import cors from "cors";
import express from "express";
import session from "express-session";
import { env } from "./config/env.js";
import { connectDb } from "./db/connectDb.js";
import assistantRoutes from "./routes/assistantRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import passport from "./config/passport.js";

const app = express();

const allowedOrigin = env.clientUrl || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json({ limit: "2mb" }));

app.use(
  session({
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false
    }
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "smart-coding-assistant-api" });
});

import executeRoutes from "./routes/executeRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api/assistant", assistantRoutes);
app.use("/api/execute", executeRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    message: error.message || "Internal server error"
  });
});

connectDb(env.mongoUri)
  .then(() => {
    app.listen(env.port, () => {
      console.log(`Server running on http://localhost:${env.port}`);
      console.log(`Allowed client origin: ${allowedOrigin}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
  });