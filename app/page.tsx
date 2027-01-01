"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowRight, BookOpen, Braces, CheckCircle2, Code2, Compass, Flame, Github, GraduationCap, LayoutDashboard, LogOut, Menu, Play, Rocket, Search, ShieldCheck, Sparkles, Terminal, Trophy, X } from "lucide-react";

type Course = { id: string; title: string; slug: string; description: string; language?: string; level: string; };

const demoCourses: Course[] = [
  { id: "1", title: "Master JavaScript", slug: "javascript", description: "From fundamentals to modern ES6+, async code and real-world projects.", language: "JavaScript", level: "Beginner" },
  { id: "2", title: "React Developer Path", slug: "react", description: "Build responsive interfaces with components, hooks and state.", language: "React", level: "Intermediate" },
  { id: "3", title: "Python for Builders", slug: "python", description: "Write clean Python and create useful applications from scratch.", language: "Python", level: "Beginner" },
  { id: "4", title: "Backend with Node.js", slug: "nodejs", description: "APIs, databases, authentication and server-side development.", language: "Node.js", level: "Intermediate" },
  { id: "5", title: "SQL & Database Design", slug: "sql", description: "Model data, query confidently and understand relational databases.", language: "SQL", level: "Beginner" },
  { id: "6", title: "Git & GitHub Workflow", slug: "git", description: "Collaborate like a pro with branches, commits and pull requests.", language: "Git", level: "Beginner" }
];

export default function Home() {
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [courses, setCourses] = useState<Course[]>(demoCourses);
  const [query, setQuery] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    supabase.from("courses").select("id,title,slug,description,language,level").eq("published", true).then(({ data }) => {
      if (data?.length) setCourses(data as Course[]);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function authenticate(e: React.FormEvent) {
    e.preventDefault(); setNotice("");
    if (!supabase) { setNotice("Add your Supabase URL and publishable key to .env.local first."); return; }
    setBusy(true);
    const result = mode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (result.error) setNotice(result.error.message);
    else if (mode === "signup" && !result.data.session) setNotice("Account created! Check your email to confirm, then sign in.");
    else { setAuthOpen(false); setNotice(""); }
  }

  async function logout() { await supabase?.auth.signOut(); setUser(null); }
  const filtered = courses.filter(c => (c.title + " " + c.description + " " + (c.language ?? "")).toLowerCase().includes(query.toLowerCase()));

  return <main>
    <nav className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark"><Code2 size={21}/></span>4<span className="brand-accent">_</span>coders</a>
      <div className="nav-links"><a href="#paths">Explore paths</a><a href="#why">Why 4_coders</a><a href="#community">Community</a></div>
      <div className="nav-actions">
        {user ? <><span className="user-email">{user.email}</span><button className="btn btn-ghost" onClick={logout}><LogOut size={16}/> Log out</button></> : <><button className="btn btn-ghost" onClick={() => {setMode("signin");setAuthOpen(true)}}>Log in</button><button className="btn btn-primary" onClick={() => {setMode("signup");setAuthOpen(true)}}>Get started <ArrowRight size={16}/></button></>}
      </div>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </nav>
    {mobileOpen && <div className="mobile-links"><a href="#paths" onClick={()=>setMobileOpen(false)}>Explore paths</a><a href="#why" onClick={()=>setMobileOpen(false)}>Why 4_coders</a><a href="#community" onClick={()=>setMobileOpen(false)}>Community</a></div>}

    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> THE LEARNING HUB FOR DEVELOPERS</div>
        <h1>Don’t just learn code.<br/><span>Build your future.</span></h1>
        <p className="hero-sub">A focused space for curious minds and ambitious developers. Learn in-demand skills, build real projects, and level up — one line at a time.</p>
        <div className="hero-buttons"><a className="btn btn-primary btn-large" href="#paths">Explore learning paths <ArrowRight size={18}/></a><button className="btn btn-outline btn-large" onClick={() => {setMode("signup");setAuthOpen(true)}}><Play size={16} fill="currentColor"/> Join the community</button></div>
        <div className="social-proof"><div className="avatar-stack"><span>H</span><span>A</span><span>Z</span><span>+</span></div><div><strong>Made for the makers</strong><small>Learn. Practice. Ship. Repeat.</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="glow"/>
        <div className="code-window"><div className="window-top"><div className="dots"><i/><i/><i/></div><span>your_future.js</span><span className="window-live">● LIVE</span></div>
          <div className="code-content"><div className="line"><em>01</em><span><b>const</b> developer = {"{"}</span></div><div className="line"><em>02</em><span>&nbsp; name: <strong>"You"</strong>,</span></div><div className="line"><em>03</em><span>&nbsp; mindset: <strong>"always learning"</strong>,</span></div><div className="line"><em>04</em><span>&nbsp; skills: [<i>"code"</i>, <i>"create"</i>],</span></div><div className="line"><em>05</em><span>{"}"};</span></div><div className="line gap-line"><em>06</em><span/></div><div className="line"><em>07</em><span><b>while</b> (you.keepGoing) {"{"}</span></div><div className="line"><em>08</em><span>&nbsp; developer.levelUp();</span></div><div className="line"><em>09</em><span>{"}"}</span></div><div className="terminal-status"><span>➜</span> Ready to build something great<span className="cursor">_</span></div></div>
        </div>
        <div className="float-card float-top"><span className="float-icon purple"><Flame size={17}/></span><div><b>Keep your streak</b><small>Consistency wins</small></div></div>
        <div className="float-card float-bottom"><span className="float-icon green"><Trophy size={17}/></span><div><b>Real skills</b><small>Real-world projects</small></div></div>
      </div>
    </section>

    <section className="stats wrap"><div><strong>01</strong><span>One coder community</span></div><div><strong>∞</strong><span>Room to grow</span></div><div><strong>100%</strong><span>Built for developers</span></div><div><strong>YOU</strong><span>Next success story</span></div></section>

    <section className="paths-section" id="paths"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">YOUR NEXT MOVE</div><h2>Choose your <span>learning path.</span></h2><p>Pick a skill. Follow a path. Turn knowledge into something real.</p></div><div className="course-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a course..."/></div></div>
      <div className="course-grid">{filtered.map((course,i)=><article className="course-card" key={course.id}><div className="course-top"><span className={"course-icon icon-"+(i%6)}>{[<Braces key="a"/>,<LayoutDashboard key="b"/>,<Terminal key="c"/>,<Code2 key="d"/>,<BookOpen key="e"/>,<Github key="f"/>][i%6]}</span><span className="level">{course.level}</span></div><div className="course-language">{course.language ?? "DEVELOPER TRACK"}</div><h3>{course.title}</h3><p>{course.description}</p><button className="course-link" onClick={()=>{if(user){setNotice("Course detail pages are coming next. Your account is connected!");}else{setMode("signup");setAuthOpen(true)}}}>Explore course <ArrowRight size={16}/></button></article>)}</div>
      {filtered.length===0 && <div className="empty">No courses match that search. Try another keyword.</div>}
      <div className="course-note"><Sparkles size={17}/> More learning paths are on the way. Keep an eye out.</div>
    </div></section>

    <section className="why-section wrap" id="why"><div className="why-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="big-code"><Code2 size={76}/><span>BUILD</span></div><div className="mini-chip chip-a">{"{ }"} JavaScript</div><div className="mini-chip chip-b">{"</>"} React</div><div className="mini-chip chip-c"># Python</div></div><div className="why-copy"><div className="eyebrow">NOT ANOTHER BORING LMS</div><h2>Made for people who <span>love to build.</span></h2><p>Learning to code should feel like creating something, not ticking boxes. 4_coders brings your learning journey, practice and projects into one developer-first space.</p><div className="feature"><span><GraduationCap/></span><div><b>Learn with direction</b><small>Structured paths that take you from beginner to builder.</small></div></div><div className="feature"><span><Rocket/></span><div><b>Build as you learn</b><small>Turn concepts into practical projects and a portfolio.</small></div></div><div className="feature"><span><ShieldCheck/></span><div><b>Grow with confidence</b><small>Track progress and celebrate every milestone.</small></div></div></div></section>

    <section className="community-section" id="community"><div className="wrap community-inner"><div className="community-icon"><Terminal size={28}/></div><div><div className="eyebrow">YOUR NEXT COMMIT STARTS HERE</div><h2>Ready to write your next chapter?</h2><p>Start learning with a community that speaks your language: code.</p></div><button className="btn btn-primary btn-large" onClick={()=>{setMode("signup");setAuthOpen(true)}}>Start learning <ArrowRight size={17}/></button></div></section>
    <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark"><Code2 size={18}/></span>4<span className="brand-accent">_</span>coders</a><span>Made for coders, by the love of code.</span><span>© 2026 4_coders</span></footer>

    {notice && <div className="toast" role="status"><CheckCircle2 size={18}/>{notice}<button onClick={()=>setNotice("")}><X size={16}/></button></div>}
    {authOpen && <div className="modal-backdrop" onClick={()=>setAuthOpen(false)}><div className="auth-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setAuthOpen(false)}><X/></button><div className="modal-logo"><Code2/></div><div className="eyebrow">WELCOME TO 4_CODERS</div><h2>{mode==="signup"?"Create your account":"Welcome back, coder."}</h2><p>{mode==="signup"?"Your next chapter starts with one small step.":"Pick up where your learning journey left off."}</p><form onSubmit={authenticate}><label>Email address</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/><label>Password</label><input type="password" minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" required/><button className="btn btn-primary auth-submit" disabled={busy}>{busy?"Please wait...":mode==="signup"?"Create account":"Log in"} <ArrowRight size={17}/></button></form>{notice && <div className="auth-notice">{notice}</div>}<div className="switch-auth">{mode==="signup"?"Already have an account?":"New to 4_coders?"} <button onClick={()=>{setMode(mode==="signup"?"signin":"signup");setNotice("")}}>{mode==="signup"?"Log in":"Create account"}</button></div></div></div>}
  </main>;
}