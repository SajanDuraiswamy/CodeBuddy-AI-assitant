// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5003/api";

// const sendRequest = async (path, payload) => {
//   const response = await fetch(API_BASE_URL + path, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(payload)
//   });

//   const data = await response.json();

//   if (response.ok === false) {
//     throw new Error(data.message || "Something went wrong");
//   }

//   return data;
// };

// export const generateWorkbench = (payload) => sendRequest("/assistant/workbench", payload);

// export const fetchRecentSessions = async () => {
//   const response = await fetch(API_BASE_URL + "/assistant/sessions");

//   if (response.ok === false) {
//     throw new Error("Failed to fetch recent sessions");
//   }

//   return response.json();
// };


// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5003/api/assistant"
// });

// export const generateWorkbench = async (payload) => {
//   const response = await api.post("/workbench", payload);
//   return response.data;
// };

// export const fetchRecentSessions = async () => {
//   const response = await api.get("/sessions");
//   return response.data;
// };

// export const clearRecentSessions = async () => {
//   const response = await api.delete("/sessions");
//   return response.data;
// };


// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5003/api"
// });

// export const generateWorkbench = async (payload) => {
//   const response = await api.post("/assistant/workbench", payload, {
//     headers: authHeader()
//   });
//   return response.data;
// };

// export const fetchRecentSessions = async () => {
//   const response = await api.get("/assistant/sessions", {
//     headers: authHeader()
//   });
//   return response.data;
// };

// export const clearRecentSessions = async () => {
//   const response = await api.delete("/assistant/sessions", {
//     headers: authHeader()
//   });
//   return response.data;
// };

// export const signupUser = async (payload) => {
//   const response = await api.post("/auth/signup", payload);
//   return response.data;
// };

// export const loginUser = async (payload) => {
//   const response = await api.post("/auth/login", payload);
//   return response.data;
// };

// export const fetchMe = async () => {
//   const response = await api.get("/auth/me", {
//     headers: authHeader()
//   });
//   return response.data;
// };

// export const updateMyProfile = async (payload) => {
//   const response = await api.put("/auth/profile", payload, {
//     headers: authHeader()
//   });
//   return response.data;
// };

// export const saveToken = (token) => {
//   localStorage.setItem("token", token);
// };

// export const getToken = () => {
//   return localStorage.getItem("token");
// };

// export const clearToken = () => {
//   localStorage.removeItem("token");
// };

// const authHeader = () => {
//   const token = getToken();
//   return token ? { Authorization: `Bearer ${token}` } : {};
// };



import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5003/api"
});

export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const clearToken = () => {
  localStorage.removeItem("token");
};

const authHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const loginUser = async (payload) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};

export const signupUser = async (payload) => {
  const response = await api.post("/auth/signup", payload);
  return response.data;
};

export const fetchMe = async () => {
  const response = await api.get("/auth/me", {
    headers: authHeader()
  });
  return response.data;
};

export const updateMyProfile = async (payload) => {
  const response = await api.put("/auth/profile", payload, {
    headers: authHeader()
  });
  return response.data;
};

export const fetchRecentSessions = async () => {
  const response = await api.get("/assistant/sessions", {
    headers: authHeader()
  });
  return response.data;
};

export const generateWorkbench = async (payload) => {
  const response = await api.post("/assistant/workbench", payload, {
    headers: authHeader()
  });
  return response.data;
};

export const generateWorkbenchStream = async (payload, onChunk) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json"
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch("http://localhost:5003/api/assistant/workbench-stream", {
    method: "POST",
    headers,
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to start stream");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let done = false;

  while (!done) {
    const { value, done: doneReading } = await reader.read();
    done = doneReading;
    if (value) {
      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n\n");
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          try {
            const data = JSON.parse(line.replace("data: ", ""));
            onChunk(data);
          } catch (e) {
            console.error("Parse chunk error", e);
          }
        }
      }
    }
  }
};

export const clearRecentSessions = async () => {
  const response = await api.delete("/assistant/sessions", {
    headers: authHeader()
  });
  return response.data;
};

export const startGoogleLogin = () => {
  window.location.href = "http://localhost:5003/api/auth/google";
};

export const executeCode = async (payload) => {
  const response = await api.post("/execute", payload, {
    headers: authHeader()
  });
  return response.data;
};

export const chunkFileContent = async (code, filename) => {
  const response = await api.post("/assistant/chunk", { code, filename }, {
    headers: authHeader()
  });
  return response.data;
};