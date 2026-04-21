import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

// ─────────────────────────────────────────────────────────
// 🔑 STEP 1 — Replace these 3 values with your EmailJS keys
//    (see instructions below the component)
// ─────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = "service_1rkhnph";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_8ahsvcb";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY = "zb3ZXRN9PkT7QPiHk";  // e.g. "aBcDeFgHiJkLmNop"

// ── CV Data ──────────────────────────────────────────────
const ME = {
  name: "Sreya Manoharan P K",
  role: "React Developer",
  location: "Trivandrum, Kerala",
  email: "sreyamano345@gmail.com",
  phone: "+91 8137093584",
  linkedin: "linkedin.com/in/sreyamanoharan",
  github: "github.com/sreyamanoharan",
  summary:
    "Frontend Developer specialising in building responsive, performant web applications. I turn complex requirements into elegant, pixel-perfect React interfaces.",
  stats: [
    { n: "2+", label: "Years exp." },
    { n: "2", label: "Companies" },
    { n: "10+", label: "Technologies" },
  ],
  skills: [
    "React.js", "Next.js", "TypeScript", "JavaScript ES6+", "Redux Toolkit",
    "Context API", "Hooks", "Tailwind CSS", "ShadCN", "Material UI",
    "Node.js", "Express.js", "MongoDB", "REST API", "JWT", "Socket.io",
    "Stripe", "Cloudinary", "Mapbox", "Git", "Postman", "Vercel",
    // duplicated for seamless ticker loop
    "React.js", "Next.js", "TypeScript", "JavaScript ES6+", "Redux Toolkit",
  ],
  experience: [
    {
      role: "React Developer",
      company: "Appstation Pvt Ltd",
      period: "Apr 2025 – Mar 2026",
      location: "Trivandrum",
      accent: "#A78BFA",
      points: [
        "Developing responsive React.js applications for enterprise and government clients.",
        "Designing reusable UI components following React best practices.",
        "Managing state using Redux and Redux Toolkit.",
        "Integrating REST APIs and collaborating with backend, UI/UX, and QA teams.",
      ],
    },
    {
      role: "MERN Stack Intern",
      company: "Brototype",
      period: "Dec 2023 – Feb 2025",
      location: "Calicut",
      accent: "#34D399",
      points: [
        "Built scalable full-stack web applications using React.js, Node.js, MongoDB and Express.js.",
        "Developed RESTful APIs with JWT & bcrypt authentication.",
        "Built real-time chat functionality using Socket.io.",
        "Deployed applications on Render and Vercel.",
      ],
    },
  ],
  projects: [
    {
      num: "01",
      name: "Manateq — Unified Portal",
      type: "Professional",
      stack: ["React.js", "ShadCN", "Tailwind", "Redux", "REST API"],
      desc: "Large-scale CRM portal for Qatar government stakeholders. Built a dynamic JSON-driven architecture rendering Investment, Rental Relationship, Land Use Transfer and other government service modules.",
      accent: "#A78BFA",
    },
    {
      num: "02",
      name: "Qatar Museum Collection",
      type: "Professional",
      stack: ["Vue.js", "Nuxt.js"],
      desc: "Enhanced a digital gateway for thousands of cultural artifacts. Built an Object Comparison Tool with synchronised zoom/pan and an animated Interactive Timeline for chronological exploration.",
      accent: "#34D399",
    },
    {
      num: "03",
      name: "FeelHome — Property Booking",
      type: "Personal",
      stack: ["React.js", "Node.js", "MongoDB", "Redux Toolkit", "Socket.io", "Stripe", "Mapbox"],
      desc: "Full-stack property booking platform with User and Admin modules, real-time chat, Stripe payments, Cloudinary media, and Mapbox property visualisation.",
      accent: "#FB923C",
    },
  ],
  skillGroups: [
    { label: "Frontend", color: "#A78BFA", items: ["React.js", "Next.js", "TypeScript", "JavaScript ES6+", "Redux Toolkit", "Context API", "Hooks", "HTML5", "CSS3"] },
    { label: "Backend & DB", color: "#34D399", items: ["Node.js", "Express.js", "MongoDB", "REST API", "JWT", "bcrypt", "Socket.io"] },
    { label: "Styling", color: "#FB923C", items: ["Tailwind CSS", "ShadCN UI", "Bootstrap", "Material UI"] },
    { label: "Tools", color: "#60A5FA", items: ["Git", "GitHub", "Postman", "Stripe", "Cloudinary", "Mapbox", "Axios", "Vercel"] },
  ],
};

// ── Global styles ────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{font-family:'Inter',sans-serif;background:#080808;color:#E8E6E0;overflow-x:hidden}
  a{text-decoration:none;color:inherit}
  @keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
  @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
  @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
  @keyframes gradShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
  @keyframes spin{to{transform:rotate(360deg)}}
  .grad-text{background:linear-gradient(135deg,#A78BFA 0%,#34D399 40%,#FB923C 70%,#A78BFA 100%);background-size:300% 300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gradShift 6s ease infinite}
`;

// ── useFade hook ─────────────────────────────────────────
function useFade(delay = 0) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); o.unobserve(el); } },
      { threshold: 0.08 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, {
    opacity: on ? 1 : 0,
    transform: on ? "none" : "translateY(28px)",
    transition: `opacity .7s ${delay}s ease, transform .7s ${delay}s ease`,
  }];
}

// ── Section heading ──────────────────────────────────────
function SHead({ label, title }) {
  const [ref, style] = useFade(0);
  return (
    <div ref={ref} style={{ ...style, marginBottom: 48 }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#A78BFA", marginBottom: 10 }}>{label}</div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(28px,4vw,44px)", letterSpacing: "-1px", color: "#fff" }}>{title}</h2>
    </div>
  );
}

// ── Nav ──────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 clamp(20px,4vw,48px)", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? "rgba(8,8,8,0.94)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? "1px solid #1A1A1A" : "none", transition: "all .4s" }}>
      <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>SM<span style={{ color: "#A78BFA" }}>.</span></span>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        {[["Work", "#work"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]].map(([l, h]) => (
          <a key={l} href={h} className="hide-mobile" style={{ fontSize: 13, color: "#9E9C96", transition: "color .2s" }}
            onMouseEnter={e => e.target.style.color = "#E8E6E0"}
            onMouseLeave={e => e.target.style.color = "#9E9C96"}>{l}</a>
        ))}
        <a href="#contact" style={{ padding: "8px 16px", background: "#A78BFA", color: "#fff", fontSize: 12, fontWeight: 700, borderRadius: 6, fontFamily: "'Syne',sans-serif", letterSpacing: "0.03em", transition: "opacity .2s" }}
          onMouseEnter={e => e.currentTarget.style.opacity = ".8"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}>Hire me</a>
      </div>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "clamp(100px,14vw,130px) clamp(20px,5vw,48px) 60px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(167,139,250,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,0.035) 1px,transparent 1px)", backgroundSize: "64px 64px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "15%", right: "8%", width: 500, height: 500, background: "radial-gradient(circle,rgba(167,139,250,0.1) 0%,transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", left: "3%", width: 350, height: 350, background: "radial-gradient(circle,rgba(52,211,153,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, position: "relative" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", border: "1px solid #1E1E1E", borderRadius: 100, marginBottom: 36, animation: "fadeUp .5s ease both" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", animation: "pulse 2s ease-in-out infinite", flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: "#9E9C96", letterSpacing: "0.06em" }}>Open to new opportunities ·</span>
        </div>

        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, lineHeight: 0.9, letterSpacing: "-3px", marginBottom: 28, animation: "fadeUp .6s .1s ease both" }}>
          <span style={{ display: "block", fontSize: "clamp(28px,7vw,64px)", color: "#fff", lineHeight: 1 }}>Sreya Manoharan <span className="grad-text">PK</span></span>
        </h1>

        <div style={{ display: "flex", gap: 32, alignItems: "flex-start", animation: "fadeUp .6s .2s ease both", marginBottom: 48, maxWidth: 700 }}>
          <div style={{ width: 2, background: "linear-gradient(to bottom,#A78BFA,transparent)", alignSelf: "stretch", flexShrink: 0, borderRadius: 2 }} />
          <div>
            <p style={{ fontSize: "clamp(15px,1.8vw,18px)", color: "#A8A6A0", lineHeight: 1.75, fontWeight: 300, marginBottom: 10 }}>{ME.summary}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["React", "Redux", "TypeScript", "Node.js", "MERN"].map(t => (
                <span key={t} style={{ fontSize: 12, color: "#A78BFA", background: "#1A1530", border: "1px solid #2D2550", padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, animation: "fadeUp .6s .3s ease both" }}>
          <a href="#work" style={{ padding: "14px 32px", background: "linear-gradient(135deg,#A78BFA,#7C3AED)", color: "#fff", fontSize: 14, fontWeight: 700, borderRadius: 8, fontFamily: "'Syne',sans-serif", transition: "transform .2s,opacity .2s", display: "inline-block" }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}>View my work →</a>
          <a href="#contact" style={{ padding: "14px 32px", border: "1px solid #2A2A2A", color: "#9E9C96", fontSize: 14, fontWeight: 400, borderRadius: 8, transition: "border-color .2s,color .2s", display: "inline-block" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "#E8E6E0"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#9E9C96"; }}>Say hello</a>
          <a href="/resume.pdf" download="Sreya_Manoharan_PK_Resume.pdf" style={{ background: "linear-gradient(135deg,#A78BFA,#7C3AED)", padding: "14px 32px", border: "1px solid #2A2A2A", color: "#eff1f3", fontSize: 14, fontWeight: 400, borderRadius: 8, transition: "border-color .2s,color .2s", display: "inline-flex", alignItems: "center", gap: 8 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#059669"; e.currentTarget.style.color = "#ebf2ef"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#e0eef3"; }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            Resume
          </a>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", marginTop: 60, borderTop: "1px solid #141414", paddingTop: 36, maxWidth: 1100, gap: 0 }}>
        {ME.stats.map((s, i) => (
          <div key={i} style={{ padding: "0 20px", borderRight: i < ME.stats.length - 1 ? "1px solid #141414" : "none" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(30px,3.5vw,44px)", fontWeight: 800, color: "#fff", letterSpacing: "-1px", lineHeight: 1 }}>{s.n}</div>
            <div style={{ fontSize: 11, color: "#9E9C96", marginTop: 6, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Ticker ───────────────────────────────────────────────
function Ticker() {
  return (
    <div style={{ borderTop: "1px solid #141414", borderBottom: "1px solid #141414", padding: "16px 0", overflow: "hidden", background: "#050505" }}>
      <div style={{ display: "flex", animation: "ticker 35s linear infinite", width: "max-content" }}>
        {ME.skills.map((s, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "0 20px", fontSize: 12, fontWeight: 600, color: i % 7 === 0 ? "#A78BFA" : i % 7 === 3 ? "#34D399" : i % 7 === 5 ? "#FB923C" : "#555550", whiteSpace: "nowrap", fontFamily: "'Syne',sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {s}<span style={{ width: 3, height: 3, borderRadius: "50%", background: "#2A2A2A", flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Projects ─────────────────────────────────────────────
function Projects() {
  return (
    <section id="work" style={{ padding: "clamp(60px,8vw,100px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SHead label="Selected work" title="Projects" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {ME.projects.map((p, i) => <ProjectRow key={i} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ p, i }) {
  const [ref, style] = useFade(i * 0.1);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{ ...style, borderTop: "1px solid #141414", padding: "36px 20px", display: "grid", gridTemplateColumns: "clamp(32px,5vw,72px) 1fr clamp(32px,5vw,48px)", gap: 16, alignItems: "center", background: hov ? "#0C0C0C" : "transparent", borderRadius: 8, transition: "background .3s", cursor: "default" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, color: "#6E6C66", fontWeight: 700, letterSpacing: "0.04em" }}>{p.num}</div>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(18px,2.2vw,24px)", fontWeight: 700, color: hov ? "#fff" : "#B0AEA8", transition: "color .3s", letterSpacing: "-0.3px" }}>{p.name}</h3>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 10px", borderRadius: 100, background: p.type === "Professional" ? "#1A1530" : "#0D2A1C", color: p.type === "Professional" ? "#A78BFA" : "#34D399", border: `1px solid ${p.type === "Professional" ? "#2D2550" : "#1A4430"}`, flexShrink: 0 }}>{p.type}</span>
        </div>
        <p style={{ fontSize: 14, color: "#9E9C96", lineHeight: 1.7, maxWidth: 640, fontWeight: 300, marginBottom: 16 }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {p.stack.map(t => <span key={t} style={{ fontSize: 11, fontWeight: 500, padding: "3px 10px", background: "#0F0F0F", border: "1px solid #1E1E1E", color: "#9E9C96", borderRadius: 4, letterSpacing: "0.03em" }}>{t}</span>)}
        </div>
      </div>
      <div style={{ width: 40, height: 40, border: `1px solid ${hov ? p.accent : "#222"}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: hov ? p.accent : "#333", fontSize: 18, transition: "all .3s", transform: hov ? "rotate(-45deg)" : "none", flexShrink: 0 }}>→</div>
    </div>
  );
}

function ExperienceCard({ job, i }) {
  const [ref, style] = useFade(i * 0.15);
  return (
    <div ref={ref} style={{ ...style, padding: "32px", border: "1px solid #1A1A1A", borderRadius: 12, background: "#0A0A0A", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${job.accent},transparent)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, color: "#E8E6E0", marginBottom: 4 }}>{job.role}</div>
          <div style={{ fontSize: 13, color: job.accent, fontWeight: 500 }}>{job.company} · {job.location}</div>
        </div>
        <span style={{ fontSize: 11, color: "#7A7870", background: "#111", border: "1px solid #1E1E1E", padding: "4px 12px", borderRadius: 100, whiteSpace: "nowrap", letterSpacing: "0.04em" }}>{job.period}</span>
      </div>
      <ul style={{ paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        {job.points.map((pt, j) => <li key={j} style={{ fontSize: 13, color: "#9E9C96", lineHeight: 1.65, fontWeight: 300 }}>{pt}</li>)}
      </ul>
    </div>
  );
}

function EducationCard() {
  const [ref, style] = useFade(0.3);
  return (
    <div ref={ref} style={{ ...style, padding: "24px 32px", border: "1px solid #1A1A1A", borderRadius: 12, background: "#0A0A0A", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: "#E8E6E0", marginBottom: 4 }}>B.Tech — Electronics & Communication Engineering</div>
        <div style={{ fontSize: 13, color: "#9E9C96" }}>Sree Narayana Guru College of Engineering & Technology, Payyanur</div>
      </div>
      <span style={{ fontSize: 11, color: "#7A7870", background: "#111", border: "1px solid #1E1E1E", padding: "4px 12px", borderRadius: 100, letterSpacing: "0.04em" }}>2013 – 2017</span>
    </div>
  );
}

function SkillGroupCard({ g, i }) {
  const [ref, style] = useFade(i * 0.1);
  return (
    <div ref={ref} style={{ ...style, padding: "28px", border: "1px solid #1A1A1A", borderRadius: 12, background: "#0A0A0A", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: `linear-gradient(90deg,${g.color},transparent)` }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: g.color, flexShrink: 0 }} />
        <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: g.color }}>{g.label}</span>
      </div>
      {g.items.map((item, j) => (
        <div key={j} style={{ fontSize: 14, color: "#9E9C96", fontWeight: 300, padding: "9px 0", borderBottom: j < g.items.length - 1 ? "1px solid #111" : "none", transition: "color .2s", cursor: "default" }}
          onMouseEnter={e => e.target.style.color = "#E8E6E0"}
          onMouseLeave={e => e.target.style.color = "#9E9C96"}>{item}</div>
      ))}
    </div>
  );
}

// ── Experience ───────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" style={{ padding: "clamp(60px,8vw,100px) clamp(20px,5vw,48px)", background: "#050505", borderTop: "1px solid #141414" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SHead label="Career" title="Experience" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20, marginBottom: 20 }}>
          {ME.experience.map((job, i) => <ExperienceCard key={i} job={job} i={i} />)}
        </div>
        <EducationCard />
      </div>
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" style={{ padding: "clamp(60px,8vw,100px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SHead label="Tech stack" title="Skills" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
          {ME.skillGroups.map((g, i) => <SkillGroupCard key={i} g={g} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ── Contact (with real EmailJS) ──────────────────────────
function Contact() {
  const formRef = useRef(null); // EmailJS reads directly from the form DOM
  const [ref, style] = useFade(0);

  // status: "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");

  const submit = async e => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,       // passes the whole form element
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      formRef.current.reset(); // clear all fields on success
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inp = {
    fontFamily: "'Inter',sans-serif",
    fontSize: 14,
    fontWeight: 300,
    background: "#0D0D0D",
    border: "1px solid #1E1E1E",
    color: "#E8E6E0",
    borderRadius: 8,
    padding: "12px 16px",
    outline: "none",
    width: "100%",
    transition: "border-color .2s",
  };

  const links = [
    ["Email", ME.email, `mailto:${ME.email}`],
    ["Phone", ME.phone, `tel:${ME.phone}`],
    ["LinkedIn", ME.linkedin, "https://linkedin.com"],
    ["GitHub", ME.github, "https://github.com"],
  ];

  return (
    <section id="contact" style={{ padding: "clamp(60px,8vw,100px) clamp(20px,5vw,48px)", background: "#050505", borderTop: "1px solid #141414" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div ref={ref} style={{ ...style, marginBottom: 60 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#A78BFA", marginBottom: 12 }}>Say hello</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(36px,5vw,64px)", letterSpacing: "-1.5px", lineHeight: 1, color: "#fff" }}>
            Let's build something<br /><span className="grad-text">great together.</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 40, alignItems: "start" }}>

          {/* Left — info */}
          <div>
            <p style={{ fontSize: 15, fontWeight: 300, color: "#9E9C96", lineHeight: 1.8, marginBottom: 40 }}>
              Open to full-time roles and freelance projects. If the work is interesting, I'd love to hear about it.
            </p>
            {links.map(([label, val, href], i) => (
              <a key={i} href={href} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid #141414", color: "#9E9C96", fontSize: 14, transition: "color .2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#E8E6E0"}
                onMouseLeave={e => e.currentTarget.style.color = "#9E9C96"}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6C66" }}>{label}</span>
                {val}
              </a>
            ))}
          </div>

          {/* Right — EmailJS form */}
          <form ref={formRef} onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Success banner */}
            {status === "success" && (
              <div style={{ padding: "14px 18px", background: "#0A2018", border: "1px solid #1A4030", borderRadius: 8, fontSize: 13, color: "#34D399", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>✓</span>
                Message sent! I'll get back to you soon.
              </div>
            )}

            {/* Error banner */}
            {status === "error" && (
              <div style={{ padding: "14px 18px", background: "#220A0A", border: "1px solid #4A1A1A", borderRadius: 8, fontSize: 13, color: "#F87171", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>✕</span>
                Something went wrong. Please email me directly at {ME.email}
              </div>
            )}

            {/* Name + Email row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>

              {/* ⚠️ name attribute must match your EmailJS template variable */}
              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6C66", marginBottom: 8 }}>Name</label>
                <input
                  type="text"
                  name="from_name"          /* matches {{from_name}} in template */
                  placeholder="Your name"
                  required
                  style={inp}
                  onFocus={e => e.target.style.borderColor = "#A78BFA"}
                  onBlur={e => e.target.style.borderColor = "#1E1E1E"}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6C66", marginBottom: 8 }}>Email</label>
                <input
                  type="email"
                  name="reply_to"           /* matches {{reply_to}} in template */
                  placeholder="your@email.com"
                  required
                  style={inp}
                  onFocus={e => e.target.style.borderColor = "#A78BFA"}
                  onBlur={e => e.target.style.borderColor = "#1E1E1E"}
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6C66", marginBottom: 8 }}>Message</label>
              <textarea
                name="message"              /* matches {{message}} in template */
                placeholder="Tell me about your project..."
                required
                style={{ ...inp, height: 130, resize: "none" }}
                onFocus={e => e.target.style.borderColor = "#A78BFA"}
                onBlur={e => e.target.style.borderColor = "#1E1E1E"}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "sending"}
              style={{ padding: "14px 28px", background: status === "sending" ? "#2A2A2A" : "linear-gradient(135deg,#A78BFA,#7C3AED)", color: status === "sending" ? "#666" : "#fff", fontSize: 14, fontWeight: 700, borderRadius: 8, border: "none", cursor: status === "sending" ? "not-allowed" : "pointer", fontFamily: "'Syne',sans-serif", letterSpacing: "0.02em", alignSelf: "flex-start", transition: "opacity .2s,transform .2s", display: "flex", alignItems: "center", gap: 10 }}
              onMouseEnter={e => { if (status !== "sending") { e.currentTarget.style.opacity = ".8"; e.currentTarget.style.transform = "translateY(-2px)"; } }}
              onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}>
              {status === "sending" && (
                <span style={{ width: 14, height: 14, border: "2px solid #555", borderTopColor: "#888", borderRadius: "50%", animation: "spin .7s linear infinite", display: "inline-block" }} />
              )}
              {status === "sending" ? "Sending..." : "Send message →"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ padding: "20px clamp(20px,5vw,48px)", background: "#030303", borderTop: "1px solid #111", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 12, color: "#222", fontFamily: "'Syne',sans-serif", fontWeight: 600 }}>© 2026 Sreya Manoharan P K</span>
      <a href="#" style={{ fontSize: 12, color: "#222", transition: "color .2s" }}
        onMouseEnter={e => e.target.style.color = "#9E9C96"}
        onMouseLeave={e => e.target.style.color = "#222"}>↑ Back to top</a>
    </footer>
  );
}

// ── App ──────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <>
      <style>{G}</style>
      <Nav />
      <Hero />
      <Ticker />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}