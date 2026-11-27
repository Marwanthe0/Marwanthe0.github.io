import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "hyperflow",
    title: "Hyperflow",
    description: "Distributed task orchestrator with real-time DAG scheduling and worker pooling.",
    longDescription:
      "A distributed DAG workflow runner written in Go and TypeScript. Features sub-millisecond dispatching, distributed worker pooling via Redis Streams, and state persistence in PostgreSQL.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Go", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com/marwan/hyperflow",
    liveUrl: "https://hyperflow-demo.dev",
    featured: true,
    status: "completed",
    year: 2024,
  },
  {
    id: "nexus-system",
    title: "Nexus Design System",
    description: "Accessible component primitives built on Radix UI with strict TypeScript contracts.",
    longDescription:
      "Headless and styled component architecture built on top of Radix primitives. Implements keyboard-first navigation, automated contrast auditing, and zero-runtime CSS tokens.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Storybook"],
    githubUrl: "https://github.com/marwan/nexus-system",
    liveUrl: "https://nexus-system.dev",
    featured: true,
    status: "completed",
    year: 2024,
  },
  {
    id: "metricspulse",
    title: "MetricsPulse",
    description: "Real-time telemetry dashboard handling high-frequency time-series data.",
    longDescription:
      "Telemetry visualization platform handling 50k events per second. Implements virtualized tables, Canvas time-series charts, and WebSocket synchronization.",
    techStack: ["Next.js", "TypeScript", "ClickHouse", "WebSockets"],
    githubUrl: "https://github.com/marwan/metricspulse",
    liveUrl: "https://metricspulse-demo.dev",
    featured: true,
    status: "completed",
    year: 2024,
  },
  {
    id: "cryptavault",
    title: "CryptaVault",
    description: "Client-side encrypted notes using Web Crypto API and Argon2id key derivation.",
    longDescription:
      "Offline-first personal knowledge base where encryption keys never leave browser memory. Implements AES-256-GCM cipher streams, CRDT sync, and full-text client indexing.",
    techStack: ["Next.js", "TypeScript", "Web Crypto API", "IndexedDB"],
    githubUrl: "https://github.com/marwan/cryptavault",
    featured: false,
    status: "in-progress",
    year: 2025,
  },
  {
    id: "devdocs-cli",
    title: "DevDocs CLI",
    description: "Terminal documentation viewer with fuzzy search and offline index synchronization.",
    longDescription:
      "Terminal developer documentation reader written in Rust. Features instant fuzzy searching through language manuals with syntax highlighting and offline caching.",
    techStack: ["Rust", "SQLite", "Ratatui"],
    githubUrl: "https://github.com/marwan/devdocs-cli",
    featured: false,
    status: "completed",
    year: 2023,
  },
  {
    id: "apigate-proxy",
    title: "ApiGate Proxy",
    description: "Sliding-window rate limiter and reverse proxy deployed on edge networks.",
    longDescription:
      "Reverse proxy providing sliding-window rate limiting, JWT validation, and distributed cache invalidation across edge points of presence.",
    techStack: ["TypeScript", "Cloudflare Workers", "Upstash Redis", "Hono"],
    githubUrl: "https://github.com/marwan/apigate",
    featured: false,
    status: "completed",
    year: 2023,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
