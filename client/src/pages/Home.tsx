import { useMemo, useState, type CSSProperties, type Dispatch, type SetStateAction } from "react";
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Code2,
  Database,
  Filter,
  Gauge,
  GitBranch,
  Layers3,
  Lightbulb,
  MessageSquareText,
  Network,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings2,
  Sparkles,
  Target,
  TerminalSquare,
  ThumbsDown,
  ThumbsUp,
  X,
  Zap,
} from "lucide-react";

type View = "overview" | "discover" | "agent" | "evaluation";
type Job = {
  id: number;
  company: string;
  role: string;
  location: string;
  type: string;
  posted: string;
  score: number;
  logo: string;
  accent: string;
  summary: string;
  strengths: string[];
  gaps: string[];
  tags: string[];
  source: string;
  salary: string;
};

type Message = { role: "agent" | "user"; text: string; time: string };

const jobs: Job[] = [
  {
    id: 1,
    company: "Lumen Labs",
    role: "Founding ML Engineer",
    location: "Bengaluru · Hybrid",
    type: "Full-time",
    posted: "2h ago",
    score: 94,
    logo: "LL",
    accent: "#f4b860",
    summary: "Own retrieval, evaluation and agent infrastructure for an AI-first customer support product.",
    strengths: ["Python + FastAPI", "RAG pipelines", "Production ownership"],
    gaps: ["No direct eval harness listed"],
    tags: ["LLM agents", "RAG", "Python"],
    source: "semantic_index/jobs_2026_12_05",
    salary: "₹24–38L",
  },
  {
    id: 2,
    company: "Arcway",
    role: "Software Engineer, Search",
    location: "Gurugram · On-site",
    type: "Full-time",
    posted: "5h ago",
    score: 89,
    logo: "A",
    accent: "#6b8afd",
    summary: "Build low-latency search and recommendation systems for a fast-growing marketplace.",
    strengths: ["SQL + APIs", "Ranking systems", "Shipped side projects"],
    gaps: ["Embeddings experience unclear"],
    tags: ["Search", "Ranking", "TypeScript"],
    source: "semantic_index/jobs_2026_12_05",
    salary: "₹18–30L",
  },
  {
    id: 3,
    company: "Terraform",
    role: "Applied AI Engineer",
    location: "Remote · India",
    type: "Full-time",
    posted: "1d ago",
    score: 83,
    logo: "T",
    accent: "#70b79e",
    summary: "Design agent workflows that help climate teams turn messy data into decisions.",
    strengths: ["Tool use + structured outputs", "Backend systems"],
    gaps: ["Cloud deployment evidence", "Evaluation depth"],
    tags: ["Agents", "Python", "APIs"],
    source: "semantic_index/jobs_2026_12_05",
    salary: "₹20–34L",
  },
  {
    id: 4,
    company: "Northstar",
    role: "Backend Engineer, Platform",
    location: "Pune · Hybrid",
    type: "Full-time",
    posted: "2d ago",
    score: 76,
    logo: "N",
    accent: "#c58bd8",
    summary: "Ship reliable services and data products used by thousands of independent teams.",
    strengths: ["Python services", "SQL + observability"],
    gaps: ["Limited recommender experience", "No LLM project detected"],
    tags: ["Backend", "SQL", "Docker"],
    source: "semantic_index/jobs_2026_12_05",
    salary: "₹16–27L",
  },
];

const navItems: { id: View; label: string; icon: typeof Target }[] = [
  { id: "overview", label: "Today", icon: Target },
  { id: "discover", label: "Discover", icon: Search },
  { id: "agent", label: "Career agent", icon: Sparkles },
  { id: "evaluation", label: "System evals", icon: Gauge },
];

const time = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function ScoreRing({ score, size = "md" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "score-ring score-ring-lg" : size === "sm" ? "score-ring score-ring-sm" : "score-ring";
  return (
    <div className={sizeClass} style={{ "--score": `${score * 3.6}deg` } as CSSProperties} aria-label={`${score}% match`}>
      <div className="score-ring-inner">
        <strong>{score}</strong>
        <span>match</span>
      </div>
    </div>
  );
}

function JobCard({ job, onOpen, saved, onSave, compact = false }: { job: Job; onOpen: () => void; saved: boolean; onSave: () => void; compact?: boolean }) {
  return (
    <article className={`job-card ${compact ? "job-card-compact" : ""}`}>
      <div className="job-card-top">
        <div className="company-mark" style={{ background: job.accent }}>{job.logo}</div>
        <div className="job-card-heading">
          <div className="eyebrow-row"><span>{job.company}</span><span className="dot-separator">·</span><span>{job.posted}</span></div>
          <h3>{job.role}</h3>
          <p>{job.location} <span className="dot-separator">·</span> {job.type}</p>
        </div>
        <ScoreRing score={job.score} size="sm" />
      </div>
      {!compact && <p className="job-summary">{job.summary}</p>}
      <div className="tag-row">
        {job.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      {!compact && <div className="signal-row"><span><Check size={13} /> {job.strengths[0]}</span><span className="muted-signal"><Lightbulb size={13} /> {job.gaps[0]}</span></div>}
      <div className="job-card-footer">
        <span className="salary">{job.salary}</span>
        <div className="card-actions">
          <button className={`icon-button ${saved ? "is-saved" : ""}`} onClick={onSave} aria-label={saved ? "Remove saved job" : "Save job"} title={saved ? "Saved" : "Save job"}><Bookmark size={16} fill={saved ? "currentColor" : "none"} /></button>
          <button className="text-button" onClick={onOpen}>View trace <ArrowUpRight size={14} /></button>
        </div>
      </div>
    </article>
  );
}

function Sidebar({ view, setView }: { view: View; setView: (view: View) => void }) {
  return (
    <aside className="sidebar">
      <div className="brand-lockup">
        <div className="brand-symbol"><span /><span /><span /></div>
        <span className="brand-name">threadline</span>
      </div>
      <div className="workspace-switcher"><div className="avatar avatar-amber">SK</div><div><strong>Shubham's path</strong><span>Candidate workspace</span></div><ChevronRight size={15} /></div>
      <nav aria-label="Main navigation">
        <span className="nav-label">Workspace</span>
        {navItems.map((item) => { const Icon = item.icon; return <button className={`nav-item ${view === item.id ? "active" : ""}`} key={item.id} onClick={() => setView(item.id)}><Icon size={17} /><span>{item.label}</span>{item.id === "discover" && <span className="nav-count">12</span>}</button>; })}
      </nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-signal"><div className="signal-orbit"><Network size={15} /></div><div><span>Index health</span><strong>98.4% fresh</strong></div><span className="status-dot" /></div>
      <button className="nav-item"><Settings2 size={17} /><span>Preferences</span></button>
      <div className="sidebar-footer"><span className="live-dot" /> <span>Live prototype</span><span className="mono">v0.4.2</span></div>
    </aside>
  );
}

function Topbar({ view, onTrace }: { view: View; onTrace: () => void }) {
  const labels: Record<View, string> = { overview: "Today", discover: "Discover opportunities", agent: "Career agent", evaluation: "System evaluations" };
  return <header className="topbar"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{labels[view]}</strong></div><div className="topbar-actions"><button className="trace-button" onClick={onTrace}><TerminalSquare size={15} /> <span>System trace</span><kbd>⌘K</kbd></button><button className="icon-button"><Bell size={17} /><span className="notification-dot" /></button><div className="avatar avatar-blue">SK</div></div></header>;
}

function Overview({ onOpen, saved, onSave, setView }: { onOpen: (job: Job) => void; saved: number[]; onSave: (id: number) => void; setView: (view: View) => void }) {
  return <>
    <section className="welcome-row"><div><div className="section-kicker"><span className="live-dot" /> MONDAY, 08 DECEMBER 2026</div><h1>Your next move has a signal.</h1><p className="lede">Threadline learns what you want, then shows the reasoning behind every opportunity.</p></div><button className="primary-button" onClick={() => setView("discover")}><Search size={16} /> Explore roles <ArrowUpRight size={15} /></button></section>
    <section className="context-banner"><div className="context-icon"><Sparkles size={18} /></div><div className="context-copy"><strong>Agent context is up to date</strong><span>Last refined 14 min ago from your profile, saved roles and conversation memory.</span></div><button className="quiet-button" onClick={() => setView("agent")}>Review memory <ChevronRight size={15} /></button></section>
    <div className="metric-grid"><div className="metric-card"><div className="metric-icon blue"><BriefcaseBusiness size={17} /></div><span className="metric-label">Roles worth a look</span><strong>12</strong><small><span className="trend-up">+4</span> since Friday</small></div><div className="metric-card"><div className="metric-icon green"><Zap size={17} /></div><span className="metric-label">Avg. match signal</span><strong>86<span className="metric-unit">%</span></strong><small><span className="trend-up">+8 pts</span> after your feedback</small></div><div className="metric-card"><div className="metric-icon amber"><Clock3 size={17} /></div><span className="metric-label">Time saved this week</span><strong>2.4<span className="metric-unit">h</span></strong><small>by pre-screening fit</small></div><div className="metric-card"><div className="metric-icon purple"><MessageSquareText size={17} /></div><span className="metric-label">Agent confidence</span><strong>0.91</strong><small><span className="trend-neutral">calibrated</span> on 40 examples</small></div></div>
    <div className="content-grid"><div className="main-column"><div className="section-header"><div><span className="section-kicker">RECOMMENDED FOR YOU</span><h2>Strongest signals this week</h2></div><button className="link-button" onClick={() => setView("discover")}>See all 12 <ArrowUpRight size={14} /></button></div><div className="job-list">{jobs.slice(0, 3).map((job) => <JobCard key={job.id} job={job} onOpen={() => onOpen(job)} saved={saved.includes(job.id)} onSave={() => onSave(job.id)} />)}</div></div><aside className="right-column"><div className="panel-card"><div className="panel-header"><div><span className="section-kicker">WHY THIS NOW</span><h3>One useful next step</h3></div><Lightbulb size={18} className="panel-muted-icon" /></div><div className="next-step"><div className="step-index">01</div><div><strong>Prove evaluation depth</strong><p>Lumen Labs values LLM quality loops. Add your response-eval project to move this from 94% to 97%.</p><button className="inline-action" onClick={() => setView("agent")}>Ask the agent <ArrowUpRight size={13} /></button></div></div><div className="mini-divider" /><div className="signal-list"><div><span className="signal-check"><Check size={12} /></span><span>3 strengths matched</span></div><div><span className="signal-check"><Check size={12} /></span><span>1 gap with a clear action</span></div><div><span className="signal-check"><Check size={12} /></span><span>Re-ranked after your feedback</span></div></div></div><div className="panel-card activity-card"><div className="panel-header"><div><span className="section-kicker">RECENT ACTIVITY</span><h3>Learning loop</h3></div><RefreshCw size={16} className="panel-muted-icon" /></div><div className="activity-item"><div className="activity-icon"><ThumbsUp size={14} /></div><div><strong>You liked “search + agents”</strong><span>Ranking weight updated · 14m</span></div></div><div className="activity-item"><div className="activity-icon purple"><MessageSquareText size={14} /></div><div><strong>Agent remembered a goal</strong><span>“Work on products with real users” · 1h</span></div></div><div className="activity-item"><div className="activity-icon amber"><Database size={14} /></div><div><strong>Jobs index refreshed</strong><span>3,842 new or changed listings · 4h</span></div></div></div></aside></div>
  </>;
}

function Discover({ onOpen, saved, onSave }: { onOpen: (job: Job) => void; saved: number[]; onSave: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Best fit");
  const filtered = useMemo(() => {
    const stopWords = new Set(["a", "an", "and", "for", "i", "in", "me", "of", "roles", "the", "to", "with"]);
    const terms = query.toLowerCase().split(/\s+/).filter((term) => term && !stopWords.has(term));
    return jobs.filter((job) => {
      if (terms.length === 0) return true;
      const jobText = `${job.role} ${job.company} ${job.tags.join(" ")} ${job.summary} ${job.strengths.join(" ")} ${job.gaps.join(" ")}`.toLowerCase();
      return terms.some((term) => jobText.includes(term) || (term.includes("backend") && /python|platform|api/.test(jobText)) || (term.includes("llm") && /ai|agent|rag/.test(jobText)) || (term.includes("evaluation") && /eval|quality/.test(jobText)));
    }).sort((a, b) => activeFilter === "Newest" ? a.id - b.id : b.score - a.score);
  }, [query, activeFilter]);
  return <><section className="welcome-row compact-welcome"><div><div className="section-kicker">SEMANTIC JOB INDEX</div><h1>Find work with a reason.</h1><p className="lede">Search like you think. Threadline blends meaning, evidence and your current direction.</p></div><div className="index-status"><span className="live-dot" /><div><strong>3,842</strong><span>roles indexed</span></div></div></section><div className="search-shell"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “backend roles with real LLM ownership”" aria-label="Search jobs" /><kbd>/</kbd></div><div className="filter-row"><div className="filter-group"><Filter size={14} /><span>Sort by</span>{["Best fit", "Newest"].map((filter) => <button className={`filter-chip ${activeFilter === filter ? "active" : ""}`} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div><div className="filter-note"><span className="status-dot" /> Personalised to your current path</div></div><div className="discover-layout"><div className="discover-results"><div className="result-header"><span><strong>{filtered.length}</strong> opportunities</span><span className="mono">query_latency 42ms</span></div>{filtered.length ? filtered.map((job) => <JobCard key={job.id} job={job} onOpen={() => onOpen(job)} saved={saved.includes(job.id)} onSave={() => onSave(job.id)} />) : <div className="empty-state"><Search size={20} /><strong>No close signals yet</strong><span>Try a broader query or ask the agent to explore adjacent roles.</span></div>}</div><aside className="index-panel"><div className="panel-header"><div><span className="section-kicker">RETRIEVAL TRACE</span><h3>What shaped this list</h3></div><Network size={17} className="panel-muted-icon" /></div><div className="trace-score"><div><span>Semantic similarity</span><strong>0.84</strong></div><div className="bar"><span style={{ width: "84%" }} /></div></div><div className="trace-score"><div><span>Profile evidence</span><strong>0.79</strong></div><div className="bar green"><span style={{ width: "79%" }} /></div></div><div className="trace-score"><div><span>Preference alignment</span><strong>0.91</strong></div><div className="bar amber"><span style={{ width: "91%" }} /></div></div><div className="mini-divider" /><span className="section-kicker">RETRIEVED FROM</span><div className="source-pill"><Database size={13} /> jobs.semantic_index <span>3.8k</span></div><div className="source-pill"><Layers3 size={13} /> profile.memory <span>18</span></div><div className="source-pill"><GitBranch size={13} /> feedback.loop <span>24</span></div><p className="panel-note">The ranking layer favors evidence over keyword overlap, then explains the remaining uncertainty.</p></aside></div></>;
}

function Agent({ messages, setMessages, setView }: { messages: Message[]; setMessages: Dispatch<SetStateAction<Message[]>>; setView: (view: View) => void }) {
  const [draft, setDraft] = useState("");
  const sendMessage = () => { if (!draft.trim()) return; const text = draft.trim(); setMessages((current) => [...current, { role: "user", text, time: time() }, { role: "agent", text: text.toLowerCase().includes("search") ? "I’ll widen the semantic search around backend + applied AI roles, while keeping “real users” and India-based teams as hard signals. I found 12 roles; the top three are now on your Today view." : "That’s useful context. I’ve added it as a working preference and will use it to rerank future roles. I’ll keep the memory editable so you stay in control.", time: time() }]); setDraft(""); };
  return <><section className="welcome-row compact-welcome"><div><div className="section-kicker">AGENT MEMORY / ACTIVE</div><h1>Think out loud. I’ll keep the thread.</h1><p className="lede">A tool-using career agent with visible memory—not a black-box chat window.</p></div><button className="secondary-button" onClick={() => setView("discover")}><Search size={16} /> Search with agent</button></section><div className="agent-layout"><div className="chat-panel"><div className="chat-header"><div className="agent-avatar"><Sparkles size={17} /></div><div><strong>Threadline agent</strong><span><span className="status-dot" /> Ready · memory synced</span></div><button className="icon-button"><CircleHelp size={17} /></button></div><div className="chat-messages">{messages.map((message, index) => <div className={`message-row ${message.role}`} key={`${message.time}-${index}`}><div className="message-avatar">{message.role === "agent" ? <Sparkles size={14} /> : "SK"}</div><div><div className="message-bubble">{message.text}</div><span className="message-time">{message.time}</span></div></div>)}</div><div className="suggestion-row"><button onClick={() => setDraft("Find backend roles where I can own the LLM evaluation loop")}>Find roles with LLM evals <ArrowUpRight size={13} /></button><button onClick={() => setDraft("Remember that I want products used by real people")}>Save a preference <Plus size={13} /></button></div><div className="composer"><input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }} placeholder="Tell me what you’re looking for…" aria-label="Message the career agent" /><button className="send-button" onClick={sendMessage} aria-label="Send message"><Send size={16} /></button></div></div><aside className="memory-panel"><div className="panel-header"><div><span className="section-kicker">VISIBLE MEMORY</span><h3>What I’m carrying forward</h3></div><button className="icon-button"><Plus size={16} /></button></div><div className="memory-card"><div className="memory-card-top"><span className="memory-type">GOAL</span><span className="memory-confidence">0.94 confidence</span></div><strong>Build products used by real people</strong><span>Added from your conversation · 1h ago</span></div><div className="memory-card"><div className="memory-card-top"><span className="memory-type">PREFERENCE</span><span className="memory-confidence">0.88 confidence</span></div><strong>Early-stage team with meaningful ownership</strong><span>Inferred from saved roles · 3d ago</span></div><div className="memory-card"><div className="memory-card-top"><span className="memory-type">SKILL SIGNAL</span><span className="memory-confidence">0.81 confidence</span></div><strong>Python · retrieval · backend APIs</strong><span>Evidence from projects + profile · 5d ago</span></div><button className="memory-footer-button">Manage all memory <ArrowUpRight size={14} /></button></aside></div></>;
}

function Evaluation() {
  const [selected, setSelected] = useState("Personalized ranking");
  const evals = [{ name: "Personalized ranking", score: "0.91", change: "+0.08", desc: "Does the top result reflect the candidate’s stated direction?", cases: "42 cases" }, { name: "Agent groundedness", score: "0.96", change: "+0.03", desc: "Are recommendations supported by retrieved profile or job evidence?", cases: "38 cases" }, { name: "Memory precision", score: "0.88", change: "+0.11", desc: "Does the agent retain useful preferences without inventing facts?", cases: "26 cases" }];
  const selectedEval = evals.find((item) => item.name === selected) ?? evals[0];
  return <><section className="welcome-row compact-welcome"><div><div className="section-kicker">QUALITY CONTROL / LAST RUN 4 MIN AGO</div><h1>Make the agent better on purpose.</h1><p className="lede">A small evaluation workspace for the loops that matter: retrieval, grounding and memory.</p></div><button className="primary-button"><RefreshCw size={15} /> Run evaluation</button></section><div className="eval-summary"><div className="eval-score"><span className="section-kicker">OVERALL QUALITY SCORE</span><div><strong>0.92</strong><span className="trend-up">+0.07 this week</span></div><div className="quality-bar"><span /></div><p>Above your 0.85 release threshold</p></div><div className="eval-note"><div className="metric-icon green"><Check size={16} /></div><div><strong>All critical checks passed</strong><span>Latest run used 106 curated examples with human-labelled expected signals.</span></div></div></div><div className="eval-layout"><div className="eval-list"><div className="section-header"><div><span className="section-kicker">EVALUATION SUITE</span><h2>What we measure</h2></div><span className="mono">eval_run_018</span></div>{evals.map((item) => <button className={`eval-item ${selected === item.name ? "selected" : ""}`} key={item.name} onClick={() => setSelected(item.name)}><div className="eval-item-icon"><Gauge size={16} /></div><div className="eval-item-copy"><strong>{item.name}</strong><span>{item.desc}</span><small>{item.cases} · last run today</small></div><div className="eval-item-score"><strong>{item.score}</strong><span className="trend-up">{item.change}</span></div><ChevronRight size={16} /></button>)}</div><aside className="eval-detail panel-card"><div className="panel-header"><div><span className="section-kicker">SELECTED METRIC</span><h3>{selectedEval.name}</h3></div><Code2 size={17} className="panel-muted-icon" /></div><div className="big-metric"><strong>{selectedEval.score}</strong><span>target ≥ 0.85</span></div><div className="eval-bars"><div><span>Grounded evidence</span><strong>94%</strong></div><div className="bar"><span style={{ width: "94%" }} /></div><div><span>Preference fit</span><strong>91%</strong></div><div className="bar green"><span style={{ width: "91%" }} /></div><div><span>Uncertainty handling</span><strong>87%</strong></div><div className="bar amber"><span style={{ width: "87%" }} /></div></div><div className="mini-divider" /><div className="eval-example"><span className="section-kicker">LATEST EXAMPLE</span><p>“Find me roles where I can work on search quality.”</p><div className="example-result"><div className="example-check"><Check size={13} /></div><div><strong>Passed · 0.94</strong><span>Returned 3 search / ranking roles with evidence for each.</span></div></div></div></aside></div></>;
}

function TraceDrawer({ onClose }: { onClose: () => void }) {
  return <div className="drawer-backdrop" onClick={onClose}><aside className="trace-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><span className="section-kicker">OBSERVABILITY</span><h2>System trace</h2><span className="drawer-subtitle">Last request · 42ms · successful</span></div><button className="icon-button" onClick={onClose} aria-label="Close trace"><X size={18} /></button></div><div className="trace-step done"><div className="trace-step-icon"><Check size={13} /></div><div><strong>Query understood</strong><span>intent: personalised_job_search</span></div><span className="mono">4ms</span></div><div className="trace-step done"><div className="trace-step-icon"><Database size={13} /></div><div><strong>Retrieved context</strong><span>jobs.semantic_index · profile.memory</span></div><span className="mono">18ms</span></div><div className="trace-step done"><div className="trace-step-icon"><GitBranch size={13} /></div><div><strong>Ranked candidates</strong><span>hybrid_score · 12 results</span></div><span className="mono">13ms</span></div><div className="trace-step done"><div className="trace-step-icon"><Sparkles size={13} /></div><div><strong>Generated explanation</strong><span>structured_output · confidence 0.91</span></div><span className="mono">7ms</span></div><div className="trace-json"><div className="trace-json-header"><span>response.explainability</span><span className="status-pill">valid schema</span></div><pre>{`{\n  "match_score": 0.94,\n  "evidence": 3,\n  "gaps": 1,\n  "next_action": "add_eval_project",\n  "confidence": 0.91\n}`}</pre></div><div className="drawer-footer"><span><span className="live-dot" /> trace stored locally</span><button className="secondary-button" onClick={onClose}>Close trace</button></div></aside></div>;
}

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [saved, setSaved] = useState<number[]>([2]);
  const [traceOpen, setTraceOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", text: "Good morning, Shubham. I found 12 roles that line up with your current signal. Your strongest edge is the combination of backend ownership and retrieval work.", time: "09:18" },
    { role: "agent", text: "Want me to look for teams where you can own the LLM quality loop—not just wire up prompts?", time: "09:18" },
  ]);
  const toggleSave = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  return <div className="app-shell"><Sidebar view={view} setView={setView} /><div className="app-main"><Topbar view={view} onTrace={() => setTraceOpen(true)} /><main className="page-content">{view === "overview" && <Overview onOpen={setSelectedJob} saved={saved} onSave={toggleSave} setView={setView} />}{view === "discover" && <Discover onOpen={setSelectedJob} saved={saved} onSave={toggleSave} />}{view === "agent" && <Agent messages={messages} setMessages={setMessages} setView={setView} />}{view === "evaluation" && <Evaluation />}</main></div>{selectedJob && <div className="drawer-backdrop" onClick={() => setSelectedJob(null)}><aside className="job-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><div className="company-mark large" style={{ background: selectedJob.accent }}>{selectedJob.logo}</div><div className="drawer-title"><span className="eyebrow-row">{selectedJob.company} <span className="dot-separator">·</span> {selectedJob.posted}</span><h2>{selectedJob.role}</h2><span>{selectedJob.location} · {selectedJob.type}</span></div></div><button className="icon-button" onClick={() => setSelectedJob(null)} aria-label="Close job details"><X size={18} /></button></div><div className="drawer-score"><ScoreRing score={selectedJob.score} size="lg" /><div><span className="section-kicker">MATCH EXPLANATION</span><h3>Strong signal, one clear gap.</h3><p>We found {selectedJob.strengths.length} pieces of evidence from your profile that align with this role.</p></div></div><div className="drawer-section"><span className="section-kicker">EVIDENCE FROM YOUR PROFILE</span>{selectedJob.strengths.map((strength) => <div className="evidence-row" key={strength}><span className="evidence-check"><Check size={13} /></span><span>{strength}</span><span className="evidence-source">profile</span></div>)}</div><div className="drawer-section gap-section"><span className="section-kicker">UNCERTAINTY TO RESOLVE</span>{selectedJob.gaps.map((gap) => <div className="evidence-row" key={gap}><span className="evidence-gap"><Lightbulb size={13} /></span><span>{gap}</span><span className="evidence-source">next step</span></div>)}</div><div className="drawer-section"><span className="section-kicker">ROLE SUMMARY</span><p className="drawer-summary">{selectedJob.summary}</p></div><div className="drawer-footer"><button className={`secondary-button ${saved.includes(selectedJob.id) ? "saved-button" : ""}`} onClick={() => toggleSave(selectedJob.id)}><Bookmark size={15} fill={saved.includes(selectedJob.id) ? "currentColor" : "none"} /> {saved.includes(selectedJob.id) ? "Saved" : "Save role"}</button><button className="primary-button" onClick={() => setTraceOpen(true)}>Open trace <ArrowUpRight size={15} /></button></div></aside></div>}{traceOpen && <TraceDrawer onClose={() => setTraceOpen(false)} />}</div>;
}
