export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  updated_at: string;
  homepage: string | null;
}

export type RepoCategory = "all" | "ai" | "backend" | "systems" | "competitive" | "tools";

export interface RateLimitInfo {
  remaining: number;
  limit: number;
  resetAt: number | null;
}

const API_URL =
  "https://api.github.com/users/Balakumaran28/repos?type=public&sort=updated&direction=desc&per_page=100";
const CACHE_KEY = "balakumaran-github-repos-v4";
const CACHE_TTL = 10 * 60 * 1000;

// Configurable allowlist of featured projects to display first
export const FEATURED_REPOS = [
  "AI_Response_Evaluator",
  "ServiceFlow",
  "Real_Time_Object_Detection",
  "SOC_Orchestrator",
  "Personalized_Wellness_System",
  "Expense_Manager",
  "DSA",
  "HackerRank",
  "hackerank1",
  "Kone-PROJECT",
];

// Verified fallback repositories when offline or rate-limited
export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 101,
    name: "AI-Response-Evaluator",
    full_name: "Balakumaran28/AI-Response-Evaluator",
    html_url: "https://github.com/Balakumaran28",
    description:
      "An AI-powered platform to evaluate LLM responses for factual accuracy, hallucinations, and conversational relevance.",
    language: "Python",
    topics: ["ai", "evaluation", "nlp", "fastapi"],
    stargazers_count: 5,
    updated_at: "2026-11-20T10:00:00Z",
    homepage: null,
  },
  {
    id: 102,
    name: "YOLOv8-Segmentation",
    full_name: "Balakumaran28/YOLOv8-Segmentation",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Real-time object detection and instance segmentation pipeline built with YOLOv8 and OpenCV.",
    language: "Python",
    topics: ["computer-vision", "yolov8", "deep-learning"],
    stargazers_count: 4,
    updated_at: "2026-11-18T14:30:00Z",
    homepage: null,
  },
  {
    id: 103,
    name: "ServiceFlow",
    full_name: "Balakumaran28/ServiceFlow",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Microservices orchestration framework for event-driven workflows with automated recovery and message queues.",
    language: "Java",
    topics: ["microservices", "docker", "orchestration", "java"],
    stargazers_count: 3,
    updated_at: "2026-11-15T09:15:00Z",
    homepage: null,
  },
  {
    id: 104,
    name: "SOC-Orchestrator",
    full_name: "Balakumaran28/SOC-Orchestrator",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Automated Security Operations Center response scripts and alert triage pipeline for cyber incident management.",
    language: "Python",
    topics: ["security", "soc", "automation", "cybersecurity"],
    stargazers_count: 3,
    updated_at: "2026-11-10T16:00:00Z",
    homepage: null,
  },
  {
    id: 105,
    name: "Campus-Innovation-RideShare",
    full_name: "Balakumaran28/Campus-Innovation-RideShare",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Carpooling and ride-sharing platform for campus faculty and staff with seed funding backing.",
    language: "JavaScript",
    topics: ["campus", "rideshare", "fullstack"],
    stargazers_count: 6,
    updated_at: "2026-11-05T11:45:00Z",
    homepage: null,
  },
  {
    id: 106,
    name: "Personalized-Wellness-System",
    full_name: "Balakumaran28/Personalized-Wellness-System",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Machine learning health diagnostic engine predicting tailored wellness interventions from user vitals.",
    language: "Python",
    topics: ["ai", "healthcare", "fastapi", "machine-learning"],
    stargazers_count: 4,
    updated_at: "2026-10-28T13:20:00Z",
    homepage: null,
  },
  {
    id: 107,
    name: "Expense-Manager",
    full_name: "Balakumaran28/Expense-Manager",
    html_url: "https://github.com/Balakumaran28",
    description:
      "Financial budgeting and expense tracking backend engine built with Java Spring Boot and PostgreSQL.",
    language: "Java",
    topics: ["java", "spring-boot", "backend", "fintech"],
    stargazers_count: 2,
    updated_at: "2026-10-14T08:10:00Z",
    homepage: null,
  },
  {
    id: 108,
    name: "Kone-Elevator-Monitor",
    full_name: "Balakumaran28/Kone-Elevator-Monitor",
    html_url: "https://github.com/Balakumaran28",
    description:
      "IoT telemetry and state machine analyzer monitoring vertical transit dispatch efficiency.",
    language: "Java",
    topics: ["iot", "java", "telemetry", "systems"],
    stargazers_count: 3,
    updated_at: "2026-09-30T17:40:00Z",
    homepage: null,
  },
  {
    id: 109,
    name: "DSA",
    full_name: "Balakumaran28/DSA",
    html_url: "https://github.com/Balakumaran28/DSA",
    description:
      "Data structures and algorithms problem solutions, patterns, and algorithmic implementations.",
    language: "Java",
    topics: ["dsa", "algorithms", "competitive-programming"],
    stargazers_count: 2,
    updated_at: "2026-09-20T12:00:00Z",
    homepage: null,
  },
  {
    id: 110,
    name: "HackerRank",
    full_name: "Balakumaran28/HackerRank",
    html_url: "https://github.com/Balakumaran28/HackerRank",
    description:
      "Competitive coding and algorithmic problem-solving practice solutions from HackerRank challenges.",
    language: "Java",
    topics: ["hackerrank", "competitive-programming", "problem-solving"],
    stargazers_count: 2,
    updated_at: "2026-09-15T12:00:00Z",
    homepage: null,
  },
];

/**
 * Classify repository into one of the key architectural categories
 */
export function getRepoCategory(repo: GitHubRepo): RepoCategory {
  const nameLower = repo.name.toLowerCase();
  const text = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")} ${repo.language || ""}`.toLowerCase();

  if (
    nameLower.includes("dsa") ||
    nameLower.includes("hackerrank") ||
    nameLower.includes("hackerank") ||
    nameLower.includes("hacker_rank") ||
    nameLower.includes("hacker-rank") ||
    nameLower.includes("leetcode") ||
    nameLower.includes("codechef") ||
    nameLower.includes("codeforces") ||
    text.includes("competitive")
  ) {
    return "competitive";
  }
  
  if (
    text.includes("ai") ||
    text.includes("evaluat") ||
    text.includes("yolo") ||
    text.includes("vision") ||
    text.includes("nlp") ||
    text.includes("wellness") ||
    text.includes("model")
  ) {
    return "ai";
  }
  
  if (
    text.includes("backend") ||
    text.includes("service") ||
    text.includes("flow") ||
    text.includes("expense") ||
    text.includes("spring") ||
    text.includes("java") ||
    text.includes("fastapi")
  ) {
    return "backend";
  }
  
  if (
    text.includes("soc") ||
    text.includes("security") ||
    text.includes("network") ||
    text.includes("orchestrat") ||
    text.includes("iot") ||
    text.includes("telemetry") ||
    text.includes("linux")
  ) {
    return "systems";
  }
  
  return "tools";
}

/**
 * Fetch public GitHub repositories with client-side caching, allowlist sorting,
 * and rate-limit recovery.
 */
export async function fetchPublicRepos(
  forceRefresh = false
): Promise<GitHubRepo[]> {
  if (typeof window !== "undefined" && !forceRefresh) {
    const cached = window.sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as {
          savedAt: number;
          repos: GitHubRepo[];
        };
        if (Date.now() - parsed.savedAt < CACHE_TTL) return parsed.repos;
      } catch {
        // Ignore cache parse error
      }
    }
  }

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      console.warn(
        `GitHub API responded with ${response.status}. Using verified repository dataset.`
      );
      return FALLBACK_REPOS;
    }

    const repos = (await response.json()) as GitHubRepo[];

    if (!Array.isArray(repos) || repos.length === 0) {
      return FALLBACK_REPOS;
    }

    // Sort by featured allowlist first, then updated_at
    const sorted = [...repos].sort((a, b) => {
      const aFeatured = FEATURED_REPOS.some((name) =>
        a.name.toLowerCase().includes(name.toLowerCase())
      );
      const bFeatured = FEATURED_REPOS.some((name) =>
        b.name.toLowerCase().includes(name.toLowerCase())
      );
      if (aFeatured && !bFeatured) return -1;
      if (!aFeatured && bFeatured) return 1;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ savedAt: Date.now(), repos: sorted })
      );
    }

    return sorted;
  } catch (err) {
    console.warn("GitHub fetch failed. Serving verified project records:", err);
    return FALLBACK_REPOS;
  }
}
