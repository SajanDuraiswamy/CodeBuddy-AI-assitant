// import React, { useEffect, useState } from "react";
// import { loginUser, saveToken, signupUser, startGoogleLogin } from "../api";

// function AuthModal({ initialMode = "login", onAuthenticated, onBackToLanding }) {
//   const [mode, setMode] = useState(initialMode);
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     setMode(initialMode);
//   }, [initialMode]);

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setForm((current) => ({ ...current, [name]: value }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response =
//         mode === "login"
//           ? await loginUser({
//               email: form.email,
//               password: form.password
//             })
//           : await signupUser(form);

//       saveToken(response.token);
//       onAuthenticated(response.user);
//     } catch (submitError) {
//       setError(submitError?.response?.data?.message || "Authentication failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-slate-900"
//       >
//         <button
//           type="button"
//           onClick={onBackToLanding}
//           className="mb-4 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
//         >
//           ← Back to Home
//         </button>

//         <h1 className="text-2xl font-semibold">
//           {mode === "login" ? "Login" : "Create account"}
//         </h1>

//         <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//           Access your Prep Workbench account.
//         </p>

//         <div className="mt-6 space-y-3">
//           {mode === "signup" && (
//             <input
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Name"
//               className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
//             />
//           )}

//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Email"
//             className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
//           />

//           <input
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//             placeholder="Password"
//             className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
//           />
//         </div>

//         {error && (
//           <p className="mt-3 text-sm text-red-500 dark:text-red-300">{error}</p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-5 w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-70"
//         >
//           {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
//         </button>

//         <button
//           type="button"
//           onClick={() =>
//             setMode((current) => (current === "login" ? "signup" : "login"))
//           }
//           className="mt-3 w-full text-sm text-slate-500 dark:text-slate-400"
//         >
//           {mode === "login"
//             ? "Need an account? Sign up"
//             : "Already have an account? Login"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AuthModal;




import React, { useEffect, useState } from "react";
import {
  loginUser,
  saveToken,
  signupUser,
  startGoogleLogin
} from "../api";

function AuthModal({ initialMode = "login", onAuthenticated, onBackToLanding }) {
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response =
        mode === "login"
          ? await loginUser({
              email: form.email,
              password: form.password
            })
          : await signupUser(form);

      saveToken(response.token);
      onAuthenticated(response.user);
    } catch (submitError) {
      setError(
        submitError?.response?.data?.message || "Authentication failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-slate-900"
      >
        {/* Back */}
        <button
          type="button"
          onClick={onBackToLanding}
          className="mb-4 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          ← Back to Home
        </button>

        {/* Title */}
        <h1 className="text-2xl font-semibold">
          {mode === "login" ? "Login" : "Create account"}
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Access your CodeBuddy account.
        </p>

        {/* Inputs */}
        <div className="mt-6 space-y-3">
          {mode === "signup" && (
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
            />
          )}

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="mt-3 text-sm text-red-500 dark:text-red-300">
            {error}
          </p>
        )}

        {/* Email Auth Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-70"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Login"
            : "Sign up"}
        </button>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-300 dark:bg-white/10" />
          <span className="text-xs text-slate-500">OR</span>
          <div className="h-px flex-1 bg-slate-300 dark:bg-white/10" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          onClick={startGoogleLogin}
          className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-white/10 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Continue with Google
        </button>

        {/* Switch Mode */}
        <button
          type="button"
          onClick={() =>
            setMode((current) =>
              current === "login" ? "signup" : "login"
            )
          }
          className="mt-4 w-full text-sm text-slate-500 dark:text-slate-400"
        >
          {mode === "login"
            ? "Need an account? Sign up"
            : "Already have an account? Login"}
        </button>
      </form>
    </div>
  );
}

export default AuthModal;