import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import { executeCode } from "../api";
import { Play, Copy, Check, Download } from "lucide-react";

const getFileExtension = (lang) => {
  switch (lang) {
    case "python": return "py";
    case "cpp": return "cpp";
    case "java": return "java";
    case "javascript": return "js";
    default: return "txt";
  }
};

function CodeEditor({ initialCode, defaultLanguage = "javascript" }) {
  const [code, setCode] = useState(initialCode || "");
  const [language, setLanguage] = useState(defaultLanguage);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRun = async () => {
    if (!code) return;
    setIsRunning(true);
    setOutput("Running...");
    try {
      const result = await executeCode({ language, code });
      if (result.stderr) {
        setOutput(result.stderr);
      } else {
        setOutput(result.stdout || "Execution completed with no output.");
      }
    } catch (error) {
      setOutput(error.response?.data?.message || "Failed to execute code.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code", err);
    }
  };

  const handleDownload = () => {
    const ext = getFileExtension(language);
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-800/50 px-4 py-2">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="rounded border border-white/10 bg-slate-900 px-2 py-1 text-xs text-slate-300 outline-none"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            title="Copy code"
            className="flex items-center gap-1 rounded bg-slate-700/50 px-3 py-1 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </button>
          
          <button
            onClick={handleDownload}
            title="Download code file"
            className="flex items-center gap-1 rounded bg-slate-700/50 px-3 py-1 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            <Download size={12} />
            Download
          </button>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-1 rounded bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/30 disabled:opacity-50"
          >
            <Play size={12} />
            {isRunning ? "Running..." : "Run Code"}
          </button>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineHeight: 1.5,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
          }}
        />
      </div>

      {output && (
        <div className="border-t border-white/10 bg-black p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Output</p>
          <pre className="whitespace-pre-wrap text-sm text-slate-300 font-mono">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}

export default CodeEditor;
