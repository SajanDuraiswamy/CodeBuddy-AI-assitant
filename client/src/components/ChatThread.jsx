import React from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeEditor from "./CodeEditor";

const renderSafe = (data) => {
  if (data === null || data === undefined) return "";

  if (typeof data === "object") {
    return (
      <pre className="whitespace-pre-wrap text-xs text-slate-300">
        {JSON.stringify(data, null, 2)}
      </pre>
    );
  }

  return data;
};

function AssistantStructuredMessage({ content }) {
  if (typeof content === "string") {
    return (
      <div className="prose prose-slate dark:prose-invert max-w-none prose-pre:bg-slate-900 prose-pre:p-0 prose-pre:rounded-xl">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              return !inline && match ? (
                <CodeEditor initialCode={String(children).replace(/\n$/, "")} defaultLanguage={match[1]} />
              ) : (
                <code {...props} className={`${className} bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-slate-200 px-1.5 py-0.5 rounded text-sm`}>
                  {children}
                </code>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-2">
      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {renderSafe(content.headline)}
        </h3>
        <div className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {renderSafe(content.summary)}
        </div>
      </div>

      {/* Solution Section */}
      {content.solution && (
        <div className="border-l-4 border-emerald-500/30 pl-6 py-1">
          <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">Solution</h4>
          <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
            {renderSafe(content.solution)}
          </div>
        </div>
      )}

      {/* Action Plan / Steps */}
      {content.actionPlan?.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-6">Action Plan</h4>
          <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-slate-200 dark:before:bg-white/10">
            {content.actionPlan.map((item, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-500 text-[10px] font-bold text-emerald-500">
                  {index + 1}
                </div>
                <h5 className="font-bold text-slate-900 dark:text-white">{item?.title || `Step ${index + 1}`}</h5>
                <div className="mt-1 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {renderSafe(item?.detail || item)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Approaches */}
      {content.approaches?.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {content.approaches.map((item, index) => (
            <div key={index} className="rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 p-5 transition-hover hover:border-emerald-500/30">
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Option {index + 1}</p>
              <h5 className="font-bold text-slate-900 dark:text-white mb-2">{item?.type || "Approach"}</h5>
              <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {renderSafe(item?.explanation || item)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Code Blocks */}
      {content.code && (
        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm">
          <div className="bg-slate-100 dark:bg-slate-900 px-4 py-2 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Snippet</span>
          </div>
          <CodeEditor initialCode={content.code} defaultLanguage="javascript" />
        </div>
      )}

      {/* Practice Items */}
      {content.practiceItems?.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Practice Reps</h4>
          <div className="space-y-3">
            {content.practiceItems.map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <div className="mt-1 text-emerald-500 font-bold">✓</div>
                <div>
                  <h6 className="font-bold text-slate-900 dark:text-white">{item?.title || `Practice ${index + 1}`}</h6>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{renderSafe(item?.detail || item)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complexity / Edge Cases */}
      {(content.complexity || content.edgeCases?.length > 0) && (
        <div className="grid gap-6 md:grid-cols-2 pt-4 border-t border-slate-100 dark:border-white/5">
          {content.complexity && (
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Complexity</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 italic">{renderSafe(content.complexity)}</p>
            </div>
          )}
          {content.edgeCases?.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Edge Cases</h4>
              <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-300">
                {content.edgeCases.map((ec, i) => <li key={i} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-emerald-500" /> {renderSafe(ec)}
                </li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ChatThread({ messages, loading }) {
  return (
    <section className="min-h-0 overflow-y-auto bg-white dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8 sm:px-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col ${
              message.role === "user" ? "items-end" : "items-start"
            }`}
          >
            {/* Role Header */}
            <div className={`mb-2 flex items-center gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ${
                message.role === "user" 
                  ? "bg-blue-500 text-white" 
                  : "bg-emerald-500 text-white"
              }`}>
                {message.role === "user" ? "Y" : "A"}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {message.role === "user" ? "You" : "Assistant"}
              </span>
            </div>

            {/* Message Body */}
            <div
              className={`w-full ${
                message.role === "user"
                  ? "max-w-2xl self-end rounded-2xl bg-slate-100 px-4 py-3 text-slate-900 dark:bg-white/5 dark:text-slate-100"
                  : "text-slate-900 dark:text-slate-100"
              }`}
            >
              {message.role === "assistant" ? (
                message.content ? (
                  <AssistantStructuredMessage content={message.content} />
                ) : (
                  <div className="flex items-center gap-2 text-slate-400 py-2">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                  </div>
                )
              ) : (
                <p className="whitespace-pre-wrap leading-relaxed">
                  {message.content}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ChatThread;