import type { SiteContent } from "@/lib/types";

/* ============================================================================
 * SITE CONTENT
 * ----------------------------------------------------------------------------
 * Everything the site renders comes from this one object. No copy lives in
 * components — to change the portfolio, change this file.
 * ========================================================================== */

export const content: SiteContent = {
  profile: {
    name: "Mohammad Gous Alam",
    headline: ["Backend &", "infrastructure", "engineer"],
    role: "Backend & Infrastructure Engineer",
    location: "India",
    status: "Open for work",
    email: "gousalam0786@gmail.com",
    resumeUrl: "/resume.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/gous0786",
        handle: "@gous0786",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/mohammad-gous",
        handle: "in/mohammad-gous",
      },
      {
        label: "Email",
        href: "mailto:gousalam0786@gmail.com",
        handle: "gousalam0786@gmail.com",
      },
    ],
    codingProfiles: [
      {
        label: "LeetCode",
        href: "https://leetcode.com/u/gousalam0786/",
        handle: "gousalam0786",
      },
      {
        label: "Codeforces",
        href: "https://codeforces.com/profile/gous0786",
        handle: "gous0786 — Specialist",
      },
    ],
  },

  /* Paragraphs support `**bold**` — see `src/lib/emphasis.tsx`. */
  about: {
    statement:
      "I build the systems underneath the systems — backend services, infrastructure, and deployment pipelines where reliability matters.",
    paragraphs: [
      "I'm interested in building **reliable backend systems and cloud infrastructure** — from APIs and distributed services to Kubernetes clusters, CI/CD pipelines, observability, and automated deployments.",
      "My interests sit at the intersection of **DevOps, Infrastructure, Backend Engineering, FinTech, Data Security, and Applied AI**. I enjoy working on problems where reliability, security, and correctness matter more than simply making something work.",
      "I've contributed to open-source projects and worked on systems involving **Kubernetes, Helm, Docker, cloud-native deployments, payment infrastructure, and reconciliation workflows**, including my Google Summer of Code 2026 work with Mifos Initiative.",
      "Currently studying **Information Technology at KNIT Sultanpur**, I'm looking for opportunities to work on **backend, platform, DevOps, and infrastructure engineering** while exploring how AI can make these systems smarter without compromising their reliability.",
    ],
    stats: [
      { value: "GSoC '26", label: "Mifos Initiative" },
      { value: "10+", label: "PRs shipped to production" },
      { value: "5+", label: "Hackathon prototypes" },
    ],
  },

  experience: [
    {
      id: "exp-gsoc",
      company: "Mifos Initiative",
      role: "Contributor — Google Summer of Code 2026",
      start: "May 2026",
      end: "Aug 2026",
      location: "Remote",
      href: "https://mifos.org",
      logo: {
        src: "/gsoc-logo.svg",
        alt: "Google Summer of Code",
        width: 1608,
        height: 176,
      },
      highlight: {
        label: "Read the final submission",
        href: "https://medium.com/@gousalam0786/integrating-openg2p-into-mifos-gazelle-my-gsoc-2026-journey-573bbd8e97f5",
      },
      points: [
        "Integrated OpenG2P as a first-class Digital Public Good in Mifos Gazelle using Helm, Kubernetes deployment orchestration, configuration, and ingress.",
        "Automated post-deployment setup with Bash, provisioning beneficiary data, programmes, eligibility, entitlements, funding, and PaymentHub EE/Mojaloop connectivity for end-to-end G2P demonstrations.",
        "Added ARM64 and multi-architecture support using Docker Buildx, enabling OpenG2P deployment across AMD64 and ARM64 environments.",
        "Implemented callback-driven payment reconciliation between OpenG2P PBMS and PaymentHub EE, tracking actual payment outcomes through the Operations API.",
      ],
      stack: [
        "Helm",
        "Kubernetes",
        "Docker Buildx",
        "Bash",
        "OpenG2P",
        "PaymentHub EE",
        "Mojaloop",
      ],
    },
    {
      id: "exp-zymo",
      company: "Zymo Cars",
      role: "Web Developer Intern",
      start: "2025",
      end: "2025",
      location: "Remote",
      points: [
        "Built and shipped features across the React-based web and partner platforms, including OTP input, login flows, test-drive workflows, rental subscriptions, and an earnings calculator.",
        "Fixed production issues across customer and admin interfaces involving location fetching, form focus, user-profile editing, and dynamic vehicle pricing.",
        "Implemented test-drive profile data synchronization across web and mobile application databases, keeping data consistent across platforms.",
        "Delivered 10+ merged pull requests across two production repositories, participating in code reviews and collaborative Git-based development.",
      ],
      stack: ["React", "JavaScript", "REST APIs", "Git"],
    },
  ],

  skills: [
    {
      id: "sk-lang",
      title: "Languages",
      items: ["Java", "Python", "C/C++", "JavaScript", "SQL", "Bash"],
    },
    {
      id: "sk-backend",
      title: "Backend",
      items: [
        "Spring Boot",
        "Quarkus",
        "Node.js",
        "REST APIs",
        "WebSockets",
        "JUnit",
      ],
    },
    {
      id: "sk-infra",
      title: "Cloud & Infrastructure",
      items: ["Kubernetes", "Helm", "Docker", "k3s", "RKE2", "Nginx", "Linux"],
    },
    {
      id: "sk-data",
      title: "Databases",
      items: ["PostgreSQL", "MySQL"],
    },
    {
      id: "sk-tools",
      title: "Tooling & AI",
      items: [
        "Git",
        "GitHub Actions",
        "Fabric8",
        "LiteLLM",
        "LangChain4j",
        "Gitleaks",
      ],
    },
  ],

  /* Every card is the same size — no `featured` flags — so this lays out as an
     even 2x2 grid and the order is purely strongest-first. */
  projects: [
    {
      id: "p-kubepilot",
      index: "01",
      title: "KubePilot",
      tagline: "An AI-SRE agent that proves the fault before it explains it.",
      description:
        "A full-stack AI-SRE platform: a React/Vite UI over a Quarkus backend that uses Fabric8 to snapshot and analyze live Kubernetes cluster resources. An extensible analyzer pipeline resolves workload owners and aggregates findings to detect crash loops, ImagePullBackOffs, unschedulable pods, and init-container failures. Cloud and local LLMs are integrated through LiteLLM for diagnosis and remediation suggestions, with fingerprint-based caching to avoid redundant model calls, plus credential redaction and Gitleaks CI scanning to keep AI operations from leaking secrets.",
      year: "2026",
      stack: ["Java", "Quarkus", "React", "Kubernetes", "Fabric8", "LiteLLM"],
      cover: "/projects/kubepilot.svg",
      links: [
        { label: "Source", href: "https://github.com/Gous0786/KubePilot" },
      ],
    },
    {
      id: "p-helmwise",
      index: "02",
      title: "helmwise",
      tagline: "Makes undocumented Helm charts understandable.",
      description:
        "Renders a chart with real Helm, then traces every value in values.yaml to the exact Kubernetes resources and fields it affects. Attribution is deterministic: it re-renders while perturbing one value at a time and diffs the output, so it catches values that reach the manifest through helpers and subcharts, not just direct references. An LLM layer then narrates the already-verified map without inventing chart behaviour. Ships as a CLI and a VS Code extension; the deterministic core works fully offline with no API key.",
      year: "2026",
      stack: [
        "TypeScript",
        "Helm",
        "Kubernetes",
        "VS Code API",
        "Vercel AI SDK",
      ],
      cover: "/projects/helmwise.svg",
      links: [
        { label: "Source", href: "https://github.com/Gous0786/helmwise" },
      ],
    },
    {
      id: "p-aura",
      index: "03",
      title: "Aura",
      tagline: "Real-time messaging where the server only ever holds ciphertext.",
      description:
        "A full-stack messaging platform on React, Spring Boot, MySQL and Docker Compose, separating REST-based application control from WebSocket/STOMP message delivery. Direct messages are end-to-end encrypted with the Signal Protocol (X3DH + Double Ratchet), with all key generation happening browser-side via WebCrypto. JWT-based stateless auth with Spring Security and BCrypt covers 22 REST endpoints, and key management spans pre-key bundles, one-time prekeys, and password-protected encrypted key backups using PBKDF2 and AES-GCM.",
      year: "2025",
      stack: ["React", "Java", "Spring Boot", "MySQL", "Docker", "WebCrypto"],
      cover: "/projects/aura.svg",
    },
    {
      id: "p-grocerai",
      index: "04",
      title: "GrocerAI",
      tagline: "A voice-first grocery commerce app.",
      description:
        "A grocery delivery application built around a hands-free voice assistant rather than a search box. Powered by ElevenLabs conversational AI over a Supabase backend, with authentication, cart, order history, and delivery management.",
      year: "2025",
      stack: ["TypeScript", "React", "Supabase", "ElevenLabs"],
      cover: "/projects/grocerai.svg",
      links: [
        { label: "Live", href: "https://groceryai-eight.vercel.app" },
        { label: "Source", href: "https://github.com/Gous0786/GrocerAI" },
      ],
    },
  ],

  achievements: [
    {
      id: "ach-canara-2025",
      title: "Winner",
      event: "Canara Bank Cyber Suraksha Hackathon",
      detail:
        "Won the national-level cybersecurity hackathon run by Canara Bank with the Department of Financial Services and the Indian Banks' Association. Led the team and took the ₹5,00,000 first prize.",
      year: "2025",
      image: {
        src: "/achievements/canara-2025-win.jpg",
        alt: "Receiving the ₹5,00,000 Canara Bank Cyber Suraksha Hackathon winners' cheque and trophy on stage.",
        width: 929,
        height: 1600,
        // Faces and the cheque sit just above centre in a tall frame.
        objectPosition: "50% 38%",
      },
    },
    {
      id: "ach-gff-2025",
      title: "Presenter",
      event: "Global Fintech Fest",
      detail:
        "Pitched the winning Cyber Suraksha solution on stage at Global Fintech Fest, to an audience of banking and fintech leadership.",
      year: "2025",
      image: {
        src: "/achievements/gff-2025-pitch.jpg",
        alt: "Presenting on stage at Global Fintech Fest 2025.",
        width: 1280,
        height: 960,
        objectPosition: "50% 45%",
      },
    },
    {
      id: "ach-canara-2026",
      title: "Finalist",
      event: "Canara Bank Cyber Suraksha Hackathon",
      detail:
        "Returned the following year and reached the national finals again, placing in the top 9 teams.",
      year: "2026",
      image: {
        src: "/achievements/canara-2026-finalist.jpg",
        alt: "With the team at the Canara Bank Cyber Suraksha Hackathon 2026 finals.",
        width: 1200,
        height: 1600,
        // Full-body group shot; anchor high so heads survive the crop.
        objectPosition: "50% 28%",
      },
    },
  ],

  marquee: [
    "KUBERNETES",
    "DISTRIBUTED SYSTEMS",
    "OPEN SOURCE",
    "DIGITAL PUBLIC GOODS",
  ],
};
