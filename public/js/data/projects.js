/* PROJECTS. Descriptions come from the repositories and resume. Empty repo/demo means no button.
   screenshots: [{ src: 'assets/projects/name.png', alt: '...' }] */
const gh = (name) => `https://github.com/abrahamdhadee0/${name}`;
const soon = 'Details will be added.';

const list = [
  { id: 'amrut', title: 'AMRUT AI', art: 'wide', clip: 9757, meta: 'AI · Data', tags: ['FastAPI', 'Python', 'SQL', 'LangChain', 'Groq'],
    summary: 'Ask a database questions in plain English.', repo: gh('databaseamrut'),
    description: 'A natural-language database querying application so non-technical users can reach data without writing SQL.',
    highlights: ['FastAPI backend with a chat-style web frontend.', 'LLM agents that turn questions into queries.', 'Works with SQL databases and uploaded documents.'] },
  { id: 'lincam', title: 'LinCam', art: 'tall', clip: 1728, meta: 'AI · Website builder', tags: ['Java', 'Spring Boot', 'Spring AI', 'React', 'Kafka', 'Kubernetes'],
    summary: 'Describe an app, get a live-previewed React build.', repo: gh('react-builder-'),
    description: 'My Lovable-style website builder, a generative AI web development platform: it turns a specification into a generated, built and live-previewed React application.',
    highlights: ['The LLM creates and edits project files through tool calling.', 'Model output is parsed and validated before it is applied.', 'Spring Boot microservices kept consistent with a SAGA over Kafka.', 'Preview pods isolated with Kubernetes network policies; JWT and Stripe billing.'] },
  { id: 'social', title: 'Social Media', art: 'serif', clip: 4205, meta: 'Social · Microservices', tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Kafka', 'Neo4j'],
    summary: 'loop: posts and thoughts, no chats, no reels.', repo: gh('socialmedia'), demo: 'https://socialmedia-wine-one.vercel.app',
    description: 'loop is a professional-network app meant to be non-addictive: posts and thoughts only, built as Spring Boot services behind one gateway with a React frontend.',
    highlights: ['Signup and login with JWT through an API gateway.', 'Posts, feed and likes, with Kafka-driven notifications.', 'Connection requests on a Neo4j social graph.', 'Image uploads through Cloudinary.'] },
  { id: 'cppgen', title: 'C++ Generator', art: 'tall', clip: 34838, meta: 'Developer tools', tags: ['C++'],
    summary: soon, repo: '', description: 'C++ code generation project. ' + soon, highlights: [] },
  { id: 'dpi', title: 'Deep Packet Inspection', art: 'tall', clip: 23215, meta: 'Systems · Networking', tags: ['C++', 'Multithreading', 'Networking'],
    summary: 'Network traffic analysis and packet inspection.', repo: gh('deep-packet-inspection'),
    description: 'A DPI engine that reads traffic from PCAP captures, identifies the application behind each connection and applies blocking rules.',
    highlights: ['Packet capture parsing.', 'Application detection, including TLS SNI extraction.', 'Five-tuple flow tracking in a multi-threaded pipeline.', 'Rule-based blocking and traffic reports.'] },
  { id: 'news', title: 'AI News Generator', art: 'serif', clip: 41192, meta: 'AI · Automation', tags: ['Python', 'LLMs', 'Web Scraping'],
    summary: 'Collects AI news and summarises it.', repo: '',
    description: 'AI-powered news collection and summarisation.',
    highlights: ['Automated news collection.', 'LLM-written summaries.'] },
  { id: 'vector', title: 'Vector Database From Scratch', art: 'tall', clip: 47051, meta: 'Systems · Search', tags: ['C++', 'HNSW', 'Similarity Search'],
    summary: 'Vector storage and similarity search in C++.', repo: gh('vector-db'),
    description: 'A vector database written from scratch in C++, with a web UI, to show how similarity search works.',
    highlights: ['High-dimensional vector storage.', 'HNSW, KD-tree and brute-force search.', 'Cosine, Euclidean and Manhattan distance.', 'REST API and a retrieval-augmented answering demo.'] }
];

export const projects = list.map((p) => ({
  ...p,
  sections: [
    p.highlights.length ? { title: 'Highlights', items: p.highlights } : null,
    { title: 'Screenshots', images: p.screenshots, placeholder: 'No screenshots added yet.' }
  ].filter(Boolean)
}));

const pick = (...ids) => ids.map((id) => projects.find((p) => p.id === id));

export const hero = {
  clips: [23215, 47051, 9757],
  eyebrow: 'AN ABRAHAM ORIGINAL',
  title: 'PROJECTS',
  headline: "Things I've built.",
  text: 'AI applications, distributed web platforms and systems programming in C++.'
};

export const rows = [
  { id: 'originals', title: 'Abraham Originals', poster: true, items: projects },
  { id: 'ai', title: 'Intelligent by Design', items: pick('amrut', 'lincam', 'news') },
  { id: 'systems', title: 'Under the Hood', items: pick('dpi', 'vector', 'cppgen') },
  { id: 'web', title: 'For the Web', items: pick('social', 'lincam', 'amrut') }
];
