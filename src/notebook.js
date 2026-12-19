export const notebookEntries = [
  {
    id: "separate-the-graphs",
    date: "2026-12-19",
    project: "Indexer",
    slug: "indexer",
    title: "Two graphs, two questions",
    context:
      "Where does this passage belong? What other passages are about the same thing? A document outline and a topic graph answer different questions.",
    decision:
      "Indexer keeps the outline and topic links separate. A result carries its source location and document revision, so a reader can reopen the evidence even when the workspace changes.",
    revisit:
      "Try asking the same question with and without nearby section context. Keep the original passage visible so a reader can see what the added context contributed.",
  },
  {
    id: "follow-up-queries",
    date: "2026-12-19",
    project: "Indexer",
    slug: "indexer",
    title: "When a search misses half the question",
    context:
      "A compound query can return good evidence for one clause and miss another. One strong passage makes that gap easy to overlook.",
    decision:
      "Run bounded follow-up searches for uncovered parts. The reader can select from retrieved evidence, and the answer can show which parts still lack support.",
    revisit:
      "Test a query that names a section number whose source uses different wording. Inspect the search trace before judging the answer.",
  },
  {
    id: "resume-the-missing-chunks",
    date: "2026-12-19",
    project: "Warp",
    slug: "warp",
    title: "Resume from the missing chunks",
    context:
      "A direct browser transfer can lose its connection halfway through a file. The receiver already has some of the file and may be missing pieces in the middle.",
    decision:
      "Keep the receiver's chunk state so a reconnect can request the missing chunks while both peers remain available. The signaling service coordinates the connection and never receives file contents.",
    revisit:
      "Test reconnects in two real browsers under background suspension. The local transfer tests cover simulated data channels.",
  },
  {
    id: "pixel-scene",
    date: "2026-12-19",
    project: "Portfolio",
    slug: "notebook",
    title: "Drawing the waterfront",
    context:
      "The first skyline was a row of lit rectangles. Its silhouettes had the same rhythm, and the animated packet trails competed with the intro text.",
    decision:
      "Use separate layers for distant roofs, foreground buildings, and the harbor. Keep stronger warm highlights around the arch and dome, and move the menu up to give the packet arcs space.",
    revisit:
      "Look at the scene on a phone before adding more details. The tall viewport changes how much space the sky and the water occupy.",
  },
];
