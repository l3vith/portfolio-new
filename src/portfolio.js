export const person = {
  name: "Smit Barve",
  wordmark: "SMIT",
  email: "smitbarve666@gmail.com",
  github: "https://github.com/l3vith",
  linkedin: "https://www.linkedin.com/in/smit-barve-8a3277305/",
  intro: "I build software for search, machine learning, and the web.",
  tagline: "From document retrieval to peer-to-peer systems.",
  description:
    "Smit Barve is a computer science student and developer in Mumbai. Explore projects in document retrieval, networking, and frontend engineering.",
};

const picture = (file, alt) => ({ src: `/img/smit/${file}.jpg`, alt });
const repo = (name) => ({
  label: `GitHub: ${name}`,
  href: `${person.github}/${name}`,
});

export const projects = [
  {
    slug: "axisol",
    name: "Axisol",
    client: "Frontend developer intern",
    when: "Nov to Dec 2025",
    summary: [
      "I helped redesign Axisol's website and build responsive components during my frontend internship.",
    ],
    built: [
      "I worked on the redesign with designers and backend developers, added structured metadata, and used lazy loading and code splitting to improve page performance.",
    ],
    tech: "React, TypeScript, Tailwind CSS",
    frame: 1.78,
    shots: [
      picture(
        "axisol",
        "Diagram of the Axisol website redesign, responsive components, and performance work",
      ),
    ],
    links: [],
  },
  {
    slug: "indexer",
    demo: { label: "Try the Indexer demo", href: "#indexer-demo" },
    name: "Indexer",
    when: "Document retrieval",
    summary: [
      "Indexer turns local documents into a searchable workspace where you can open the exact source passage behind a result.",
    ],
    built: [
      "I built ingestion for PDF, Word, PowerPoint, and Markdown, with document structure, semantic topic links, and evidence stored in SQLite. The Python API, CLI, MCP server, and web workspace can share the same index.",
    ],
    hard: [
      "I kept source locators and document revisions attached to retrieved passages so readers can trace evidence back to the version that produced it.",
    ],
    tech: "Python, SQLite, MCP, embeddings",
    frame: 1.78,
    shots: [
      picture(
        "indexer",
        "Diagram showing documents split into outline and topic graphs, then searched for source evidence",
      ),
      picture(
        "evidence",
        "Diagram showing a query leading to a retrieved passage and its source location",
      ),
    ],
    links: [],
  },
  {
    slug: "recall",
    name: "Recall",
    when: "Local file search",
    summary: [
      "Recall is a semantic search engine for a local filesystem. A natural-language query can find documents and images by their contents.",
    ],
    built: [
      "I designed a pipeline that turns files into embeddings and compares queries against those representations.",
    ],
    tech: "Python, multimodal embeddings, vector search",
    frame: 1.78,
    shots: [
      picture(
        "recall",
        "Diagram of documents and images indexed for natural-language file search",
      ),
    ],
    links: [],
  },
  {
    slug: "warp",
    name: "Warp",
    when: "Browser file transfer",
    summary: [
      "Warp is a peer-to-peer file-transfer prototype. A signaling service connects the browsers, and the file travels over their WebRTC data channel.",
    ],
    built: [
      "I worked on chunked transfer, receiver consent, flow control, and resuming missing chunks after a reconnect. I also built a Rust signaling server as part of the project.",
    ],
    tech: "WebRTC, JavaScript, Rust",
    frame: 1.78,
    shots: [
      picture(
        "warp",
        "Diagram showing direct file transfer between two browsers over WebRTC",
      ),
    ],
    links: [repo("warp")],
  },
  {
    slug: "torr",
    name: "Torr",
    when: "BitTorrent client",
    summary: [
      "Torr is a BitTorrent client I built in Rust to learn how peer-to-peer downloading works.",
    ],
    built: [
      "I wrote a Bencode parser and implemented peer downloads using an actor-based design to coordinate connections.",
    ],
    tech: "Rust, BitTorrent, concurrency",
    frame: 1.78,
    shots: [
      picture(
        "torr",
        "Diagram showing three peers exchanging file pieces with the Torr client",
      ),
    ],
    links: [repo("torr")],
  },
  {
    slug: "chip8",
    name: "CHIP-8",
    when: "Emulator",
    summary: [
      "I built a Rust emulator for CHIP-8, including its 64 by 32 monochrome display and 16-key input.",
    ],
    built: [
      "The emulator implements instruction decoding, memory, timers, and sprite rendering with collision detection.",
    ],
    tech: "Rust, emulation",
    frame: 1.78,
    shots: [
      picture(
        "chip8",
        "Diagram showing CHIP-8 opcodes, emulator state, and monochrome display",
      ),
    ],
    links: [repo("chip8")],
  },
  {
    slug: "notebook",
    name: "Notebook",
    when: "Engineering notes",
    summary: [
      "A leatherbound notebook about the decisions behind my projects, what broke, and what I'd revisit.",
    ],
    demo: { label: "Open the notebook", href: "#engineering-notebook" },
    links: [],
  },
];

export const about = {
  banner: {
    ...picture(
      "about",
      "Smit Barve, with document retrieval, machine learning, and systems projects",
    ),
    ratio: 2.4,
  },
  place: "Mumbai, India",
  hello: [
    "I'm Smit, a computer science student in Mumbai. I work on document retrieval, machine learning, and web interfaces.",
    "My projects range from local semantic search to peer-to-peer file transfer and a CHIP-8 emulator.",
  ],
  sections: [
    {
      label: "Experience",
      list: [
        "Axisol: Frontend Developer Intern, Nov to Dec 2025.",
        "Microsoft Learn Student Club: AI/ML Dev Coordinator since Aug 2024. I worked on a retrieval-augmented chatbot for Coherence and mentored members on AI/ML projects.",
      ],
    },
    {
      label: "Education",
      text: [
        "BE in Computer Science, Vidyavardhini's College of Engineering and Technology. Expected July 2027. CGPA 8.94/10.",
      ],
    },
    {
      id: "skills",
      label: "Skill set",
      list: [
        "Languages: Python, Rust, TypeScript, JavaScript, C, C++, SQL.",
        "Frontend: React, Next.js, Tailwind CSS.",
        "Machine learning and backend: PyTorch, scikit-learn, FastAPI, SQLite, PostgreSQL.",
      ],
    },
    {
      label: "Awards",
      list: [
        "HackFusion: Web Development domain winner.",
        "Oscillation 2025: Paper Presentation winner.",
        "VNPS 2025: First place in Product Showcase.",
      ],
    },
    {
      label: "Elsewhere",
      links: [
        { label: "GitHub", href: person.github },
        { label: "LinkedIn", href: person.linkedin },
      ],
    },
  ],
};

export const contact = {
  email: person.email,
  line: "Email is the fastest way to reach me.",
};

export const wordmarkGlyphs = {
  S: [
    ".XXXXXX",
    "XXXXXXX",
    "XX.....",
    "XXXXXXX",
    ".....XX",
    "XXXXXXX",
    "XXXXXX.",
  ],
  M: [
    "XX...XX",
    "XXX.XXX",
    "XXXXXXX",
    "XX.X.XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
  ],
  I: [
    "XXXXXXX",
    "XXXXXXX",
    "..XXX..",
    "..XXX..",
    "..XXX..",
    "XXXXXXX",
    "XXXXXXX",
  ],
  T: [
    "XXXXXXX",
    "XXXXXXX",
    "..XXX..",
    "..XXX..",
    "..XXX..",
    "..XXX..",
    "..XXX..",
  ],
};

export const projectSections = [
  ["What I built", "built"],
  ["The hard part", "hard"],
  ["How it turned out", "outcome"],
];
