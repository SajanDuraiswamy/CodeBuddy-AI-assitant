import React, { useEffect, useMemo, useState, startTransition } from "react";
import {
  clearRecentSessions,
  clearToken,
  fetchMe,
  fetchRecentSessions,
  generateWorkbenchStream,
  getToken
} from "./api";
import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import ChatThread from "./components/ChatThread";
import Composer from "./components/Composer";
import AuthModal from "./components/authModal";
import LandingPage from "./pages/LandingPage";

const modeConfig = {
  auto: {
    label: "Auto Detect",
    helper: "Automatically detects whether your prompt is a DSA problem, debugging issue, or theory question.",
    placeholder: "Ask anything..."
  },
  debugging: {
    label: "Debugging",
    helper: "Root-cause workflows, logs, instrumentation, and verification loops.",
    placeholder: "Ask for a debugging plan..."
  },
  dsa: {
    label: "DSA",
    helper: "Patterns, problem sequencing, and interview reps.",
    placeholder: "Ask for a DSA preparation plan..."
  },
  roadmap: {
    label: "Roadmap",
    helper: "Learning milestones, priorities, and skill progression.",
    placeholder: "Ask for a roadmap..."
  },
  code_explain: {
    label: "Explain Code",
    helper: "Explain pasted code line by line, find bugs, and suggest fixes.",
    placeholder: "Paste code and ask for explanation..."
  }
};

const initialForm = {
  mode: "auto",
  title: "",
  stack: "",
  currentLevel: "",
  timeframe: "",
  goals: "",
  prompt: "",
  context: ""
};

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi — I’m your CodeBuddy assistant. I can help with debugging plans, DSA prep, and learning roadmaps. Pick a mode and ask your first question."
  }
];



function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [sessions, setSessions] = useState([]);
  const [messages, setMessages] = useState(initialMessages);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oauthToken = params.get("token");
  
    if (oauthToken) {
      localStorage.setItem("token", oauthToken);
  
      // remove token from URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      try {
        const token = getToken();

        if (!token) {
          setAuthChecked(true);
          return;
        }

        const me = await fetchMe();
        setUser(me);
        setShowLanding(false);

        const data = await fetchRecentSessions().catch(() => []);
        setSessions(Array.isArray(data) ? data : []);
      } catch {
        clearToken();
        setUser(null);
      } finally {
        setAuthChecked(true);
      }
    };

    startTransition(() => {
      initialize();
    });
  }, []);

  const currentMode = modeConfig[form.mode];
  const groupedSessions = useMemo(
    () => (Array.isArray(sessions) ? sessions : []),
    [sessions]
  );

  const handleModeChange = (mode) => {
    setForm((current) => ({ ...current, mode }));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleNewChat = () => {
    setActiveSessionId(null);
    setError("");
    setMessages([
      {
        id: "welcome-new",
        role: "assistant",
        content:
          "New chat started. Tell me whether you want help with debugging, DSA, or a roadmap."
      }
    ]);
    setForm(initialForm);
  };

  const handleOpenSession = (session) => {
    setActiveSessionId(session._id);
    setForm((current) => ({
      ...current,
      mode: session.mode || "debugging",
      title: session.title || "",
      prompt: session.prompt || "",
      stack: session.stack || "",
      currentLevel: session.currentLevel || "",
      timeframe: session.timeframe || "",
      goals: session.goals || "",
      context: session.context || ""
    }));

    if (session.messages && session.messages.length > 0) {
      setMessages(
        session.messages.map((m) => ({
          id: `${session._id}-${Math.random()}`,
          role: m.role,
          content: m.content
        }))
      );
    } else {
      // Legacy support for older sessions
      setMessages([
        {
          id: `${session._id}-user`,
          role: "user",
          content: session.prompt || "Opened previous session."
        },
        {
          id: `${session._id}-assistant`,
          role: "assistant",
          content:
            session.result?.summary ||
            session.summary ||
            "This session was loaded from recent history."
        }
      ]);
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearRecentSessions();
      setSessions([]);
      setActiveSessionId(null);
      setMessages([
        {
          id: "cleared",
          role: "assistant",
          content: "Conversation history cleared successfully."
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `clear-error-${Date.now()}`,
          role: "assistant",
          content: "Failed to clear conversation history."
        }
      ]);
    }
  };

  const handleSend = async (event) => {
    event.preventDefault();

    if (!form.prompt.trim()) {
      setError("Enter a message first.");
      return;
    }

    setError("");

    const userText = form.prompt.trim();

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userText
    };

    setMessages((current) => [...current, userMessage]);
    setLoading(true);

    try {
      const assistantId = `assistant-${Date.now()}`;
      setMessages((current) => [
        ...current,
        { id: assistantId, role: "assistant", content: "" }
      ]);

      const payload = { ...form, sessionId: activeSessionId };

      await generateWorkbenchStream(payload, (data) => {
        if (data.type === "session_id") {
          setActiveSessionId(data.id);
        } else if (data.type === "mode_detected") {
          setForm((current) => ({ ...current, mode: data.mode }));
        } else if (data.type === "chunk") {
          setMessages((current) =>
            current.map((msg) =>
              msg.id === assistantId
                ? { ...msg, content: msg.content + data.content }
                : msg
            )
          );
        }
      });

      const latestSessions = await fetchRecentSessions().catch(() => []);
      setSessions(Array.isArray(latestSessions) ? latestSessions : []);

      setForm((current) => ({
        ...current,
        prompt: "",
        context: ""
      }));
    } catch (submitError) {
      setError(submitError.message || "Failed to generate response.");
    } finally {
      setLoading(false);
    }
  };

  const handleAuthenticated = async (authUser) => {
    setUser(authUser);
    setShowLanding(false);
    setAuthChecked(true);

    const data = await fetchRecentSessions().catch(() => []);
    setSessions(Array.isArray(data) ? data : []);
  };

  const handleLogout = () => {
    clearToken();
    setUser(null);
    setSessions([]);
    setActiveSessionId(null);
    setForm(initialForm);
    setMessages(initialMessages);
    setError("");
    setAuthMode("login");
    setShowLanding(true);
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
        Loading...
      </div>
    );
  }

  if (showLanding) {
    return (
      <LandingPage
        onEnter={() => {
          setAuthMode("signup");
          setShowLanding(false);
        }}
        onLogin={() => {
          setAuthMode("login");
          setShowLanding(false);
        }}
      />
    );
  }

  if (!user) {
    return (
      <AuthModal
        initialMode={authMode}
        onAuthenticated={handleAuthenticated}
        onBackToLanding={() => setShowLanding(true)}
      />
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="grid h-full lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar
          sessions={groupedSessions}
          activeSessionId={activeSessionId}
          formMode={form.mode}
          modeConfig={modeConfig}
          onNewChat={handleNewChat}
          onModeChange={handleModeChange}
          onOpenSession={handleOpenSession}
          onClearHistory={handleClearHistory}
          user={user}
          onUserUpdate={setUser}
          onLogout={handleLogout}
        />

        <main className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-white dark:bg-slate-950">
          <ChatHeader 
            currentMode={currentMode} 
            formMode={form.mode} 
            onModeChange={handleModeChange} 
            modeConfig={modeConfig} 
          />
          <ChatThread messages={messages} loading={loading} />
          <Composer
            form={form}
            currentMode={currentMode}
            error={error}
            loading={loading}
            onChange={handleInputChange}
            onSubmit={handleSend}
          />
        </main>
      </div>
    </div>
  );
}

export default App;