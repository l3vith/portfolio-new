export const demoPassages = [
  {
    title: "Workspace handbook",
    section: "Account access",
    topic: "Authentication",
    locator: "Page 4, Account access",
    terms: ["reset", "password", "account", "access", "login"],
    passage:
      "To reset your password, open Account settings and choose Reset password. The link expires after 30 minutes.",
  },
  {
    title: "Calibration guide",
    section: "Sensor setup",
    topic: "Calibration",
    locator: "Page 7, Sensor setup",
    terms: [
      "calibrate",
      "calibration",
      "sensor",
      "actuator",
      "zero",
      "reference",
    ],
    passage:
      "Calibrate the sensor against the zero reference before recording a measurement. Repeat after replacing the actuator.",
  },
  {
    title: "Transfer notes",
    section: "Interrupted transfers",
    topic: "File transfer",
    locator: "Section 3, Interrupted transfers",
    terms: ["resume", "transfer", "disconnect", "reconnect", "chunk", "file"],
    passage:
      "After reconnecting, the receiver reports which chunks are missing. The sender resumes with those chunks.",
  },
];

export function findDemoPassage(query) {
  const words = new Set(query.toLowerCase().match(/[a-z]+/g) ?? []);
  let best = null;
  let bestScore = 0;
  for (const entry of demoPassages) {
    const score = entry.terms.filter((term) => words.has(term)).length;
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}
