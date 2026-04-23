const buildKeywordMatches = (text) => {
  const lowerText = text.toLowerCase();

  const patterns = [
    {
      when: ["undefined", "cannot read", "null", "is not a function"],
      insight: "A runtime error likely comes from a missing null check, invalid import, or stale state shape.",
      checks: [
        "Verify the object exists before accessing nested properties.",
        "Confirm function props and imports are spelled correctly."
      ]
    },
    {
      when: ["fetch", "axios", "api", "network", "500", "404", "cors"],
      insight: "The bug may be in request configuration, route paths, server availability, or CORS settings.",
      checks: [
        "Compare frontend request URLs with backend route definitions.",
        "Inspect browser network errors and backend logs for status codes."
      ]
    },
    {
      when: ["submit", "button", "click", "form", "save"],
      insight: "User interaction bugs often come from missing event handlers, prevented state updates, or default form behavior.",
      checks: [
        "Make sure the button is wired to the intended handler.",
        "Check whether `event.preventDefault()` is blocking expected behavior or missing where needed."
      ]
    },
    {
      when: ["useeffect", "rerender", "infinite loop", "state", "hook"],
      insight: "React hook dependencies or derived state may be causing repeated renders or stale values.",
      checks: [
        "Review the `useEffect` dependency array.",
        "Avoid setting state unconditionally inside an effect that depends on that state."
      ]
    }
  ];

  return patterns.filter((pattern) => pattern.when.some((item) => lowerText.includes(item)));
};

export const runHeuristicAnalysis = ({ bugDescription, codeContext }) => {
  const combinedText = `${bugDescription}\n${codeContext}`;
  const matches = buildKeywordMatches(combinedText);

  const quickWins = [
    "Reproduce the bug with the smallest possible input.",
    "Check console and server logs at the same time.",
    "Confirm environment variables are loaded as expected."
  ];

  const manualChecks = matches.flatMap((match) => match.checks);
  const likelyRootCause =
    matches.map((match) => match.insight).join(" ") ||
    "The issue likely lives in the interaction between UI state, API integration, or mismatched data flow.";

  return {
    summary: "Initial heuristic scan completed.",
    likelyRootCause,
    severity: "medium",
    confidence: matches.length ? 0.68 : 0.42,
    quickWins,
    suspectedFiles: [
      "Client component handling the failing workflow",
      "Relevant API route/controller",
      "Validation or state-management logic"
    ],
    manualChecks: [...new Set(manualChecks)]
  };
};

