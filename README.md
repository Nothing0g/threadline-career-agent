# Threadline

**An evidence-first career agent that learns your signal.**

Threadline is a focused portfolio project inspired by the Elip Software Engineer role. It models the part of an AI career product that is hardest to fake in a demo: the learning loop between a candidate's goals, a changing job index, explainable ranking, agent memory, and evaluation.

The product is intentionally not a generic chatbot. A candidate can search with natural language, inspect why a role ranked highly, correct or extend agent memory, and review the quality checks behind the system.

## Why this project maps to the JD

| Elip signal | Threadline proof |
| --- | --- |
| LLM-powered agents with tools and memory | Career agent view with visible memory, tool-style search, and structured next steps |
| Retrieval, ranking and personalisation | Semantic job index with hybrid signals: similarity, profile evidence and preference alignment |
| Constantly changing jobs index | Index health, refresh activity, source counts and freshness indicators |
| Evaluate and improve LLM output | Evaluation workspace for ranking, groundedness and memory precision |
| Backend reliability and production thinking | System trace with latency, trace stages, schema validation and health states |
| Real product judgement | A narrow, practical workflow with explainability and feedback control instead of AI decoration |

## Demo flow

1. **Today** shows the personalized feed and a next step generated from the strongest fit gap.
2. **Discover** accepts natural-language search, reranks results, and exposes retrieval signals.
3. **Career agent** keeps editable candidate memory and uses it to shape future recommendations.
4. **System evals** shows release thresholds and curated evaluation cases.
5. **System trace** reveals the request lifecycle: query understanding → context retrieval → ranking → structured explanation.

## Technical shape

The current demo uses a deterministic in-browser fixture set so it works as a static deployment with no API key or database required. The UI is structured so each fixture can be replaced with a real service boundary:

```text
Candidate profile + memory
          ↓
Query understanding / intent extraction
          ↓
Semantic retrieval from jobs index
          ↓
Hybrid ranker: similarity + evidence + preference fit
          ↓
Structured explanation + next action
          ↓
Feedback loop → memory / weights / eval set
```

The repository is initialized with the Manus web starter (React + TypeScript + Vite + Express/Drizzle scaffolding), so it is ready to grow into a Python API or a separate service without throwing away the frontend. For a production version, the natural next steps are:

- Python/FastAPI retrieval service with PostgreSQL + pgvector.
- Embedding refresh worker for the jobs index.
- Typed ranking endpoint returning evidence, gaps, score components and confidence.
- Offline eval runner for ranking NDCG, groundedness and memory precision.
- Dockerfile + health checks for cloud deployment.

## Run locally

```bash
pnpm install
pnpm dev
```

Then open the local Vite URL. The production build is:

```bash
pnpm build
```

## Deploy to GitHub Pages

The app is a static Vite build and can be deployed from GitHub Actions. The included workflow runs `pnpm install --frozen-lockfile`, `pnpm build:static`, and publishes `dist/public` with the official GitHub Pages actions.

One GitHub account setting is required once: open **Repository → Settings → Pages**, set **Build and deployment / Source** to **GitHub Actions**, then re-run the `Deploy Threadline to GitHub Pages` workflow from the Actions tab. The repository token used for this build can push code but cannot change that account-level Pages setting automatically. If you later enable the Express/database path, deploy that service to a container host and keep GitHub Pages as the frontend host.

## Design decisions

- Geist for a contemporary product voice, with Geist Mono reserved for technical metadata.
- Lucide icons as one coherent SVG icon family.
- Light editorial workspace: paper surfaces, ink typography, electric blue actions, mineral green for confidence and amber for uncertainty.
- No gradients, fake chat theatrics, or decorative AI motifs. Motion is limited to drawer transitions and hover feedback, with reduced-motion support.
- Responsive sidebar collapses to an icon rail on small screens; primary workflows remain reachable by touch and keyboard.
