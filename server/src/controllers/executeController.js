import axios from "axios";

const PISTON_API = "https://emkc.org/api/v2/piston";

export const executeCode = async (req, res) => {
  try {
    const { language, code } = req.body;

    if (!language || !code) {
      return res.status(400).json({ message: "Language and code are required." });
    }

    // Get runtimes to find the correct version
    const runtimesResponse = await axios.get(`${PISTON_API}/runtimes`);
    const runtimes = runtimesResponse.data;

    // Map common aliases
    let alias = language.toLowerCase();
    if (alias === 'c++') alias = 'cpp';
    if (alias === 'nodejs' || alias === 'javascript') alias = 'js';
    if (alias === 'python3') alias = 'python';

    const runtime = runtimes.find(r => r.language === alias || r.aliases.includes(alias));

    if (!runtime) {
      return res.status(400).json({ message: `Language ${language} is not supported.` });
    }

    const executeResponse = await axios.post(`${PISTON_API}/execute`, {
      language: runtime.language,
      version: runtime.version,
      files: [
        {
          content: code
        }
      ]
    });

    res.json({
      stdout: executeResponse.data.run.stdout,
      stderr: executeResponse.data.run.stderr,
      code: executeResponse.data.run.code
    });
  } catch (error) {
    console.error("Execution failed:", error.message);
    res.status(500).json({ message: "Failed to execute code." });
  }
};
