import React, { useState, useRef } from "react";
import { Paperclip, Mic, Send } from "lucide-react";

function Composer({ form, currentMode, error, loading, onChange, onSubmit }) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result;
      
      try {
        const { chunkFileContent } = await import("../api");
        const res = await chunkFileContent(text, file.name);
        
        let formatted = `--- File: ${file.name} ---\n`;
        res.chunks.forEach(chunk => {
          formatted += `\n[${chunk.type}: ${chunk.name}]\n${chunk.content.trim()}\n`;
        });
        
        const newContext = form.context ? `${form.context}\n\n${formatted}` : formatted;
        onChange({ target: { name: "context", value: newContext } });
        setShowAdvanced(true);
      } catch (err) {
        console.error("Chunking failed, falling back to raw text", err);
        const newContext = form.context ? `${form.context}\n\n--- File: ${file.name} ---\n${text}` : `--- File: ${file.name} ---\n${text}`;
        onChange({ target: { name: "context", value: newContext } });
        setShowAdvanced(true);
      }
    };
    reader.readAsText(file);
    e.target.value = null; // reset
  };

  const toggleVoice = () => {
    if (isListening) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const newPrompt = form.prompt ? `${form.prompt} ${transcript}` : transcript;
      onChange({ target: { name: "prompt", value: newPrompt } });
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  return (
    <div className="relative z-10 w-full px-4 pb-8 pt-2">
      <form
        onSubmit={onSubmit}
        className="mx-auto w-full max-w-3xl"
      >
        <div className="group relative flex flex-col rounded-[32px] border border-slate-200 bg-white p-2 shadow-2xl transition-all focus-within:border-emerald-500/50 dark:border-white/10 dark:bg-slate-900/90 dark:backdrop-blur-xl">
          
          {showAdvanced && (
            <div className="mb-2 grid gap-3 border-b border-slate-100 p-4 dark:border-white/5">
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  name="title"
                  value={form.title}
                  onChange={onChange}
                  placeholder="Session title"
                  className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500/30 dark:border-white/5 dark:bg-slate-950 dark:text-white"
                />
                <input
                  name="stack"
                  value={form.stack}
                  onChange={onChange}
                  placeholder="Stack (e.g. React, Node)"
                  className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500/30 dark:border-white/5 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <textarea
                name="context"
                value={form.context}
                onChange={onChange}
                placeholder="Optional context or code..."
                rows={2}
                className="w-full rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500/30 dark:border-white/5 dark:bg-slate-950 dark:text-white"
              />
            </div>
          )}

          <div className="flex items-end gap-2 px-2">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept=".txt,.js,.jsx,.py,.cpp,.java,.json,.md"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mb-1 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/5 dark:hover:text-slate-200"
            >
              <Paperclip size={20} />
            </button>

            <textarea
              name="prompt"
              value={form.prompt}
              onChange={onChange}
              placeholder={currentMode.placeholder}
              rows={1}
              className="max-h-60 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-3 text-base text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  onSubmit(e);
                }
              }}
            />

            <div className="mb-1 flex items-center gap-1">
              <button
                type="button"
                onClick={toggleVoice}
                className={`rounded-full p-2 transition ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
              >
                <Mic size={20} />
              </button>

              <button
                type="submit"
                disabled={loading || !form.prompt.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 dark:disabled:bg-white/10 dark:disabled:text-slate-600"
              >
                {loading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 pb-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showAdvanced ? "Hide options" : "Advanced Options"}
            </button>
            <span className="text-[10px] font-medium text-slate-400">
              {currentMode.label} mode
            </span>
          </div>
        </div>

        {error && <p className="mt-2 text-center text-xs font-medium text-red-500">{error}</p>}
      </form>
    </div>
  );
}

export default Composer;