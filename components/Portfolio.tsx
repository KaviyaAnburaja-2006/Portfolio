"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  ChevronUp,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { achievements, certifications, education, experience, navItems, profile, projects, skills } from "@/data/portfolio";
import { cn, formatNumber } from "@/lib/utils";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
};

type GitHubUser = {
  followers: number;
  public_repos: number;
  bio: string | null;
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setMouse({ x: event.clientX, y: event.clientY });
      document.documentElement.style.setProperty("--spot-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--spot-y", `${event.clientY}px`);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    async function loadGithub() {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUsername}`),
          fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`)
        ]);
        if (!userResponse.ok || !repoResponse.ok) return;
        setGithubUser(await userResponse.json());
        setRepos(await repoResponse.json());
      } catch {
        setGithubUser(null);
      }
    }
    loadGithub();
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const search = `${project.title} ${project.summary} ${project.tech.join(" ")}`.toLowerCase();
      return matchesCategory && search.includes(query.toLowerCase());
    });
  }, [category, query]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const valid = ["name", "email", "message"].every((key) => String(formData.get(key) || "").trim().length > 2);
    if (!valid) {
      setFormStatus("error");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      }
      setFormStatus("success");
      form.reset();
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main className="spotlight min-h-screen overflow-hidden text-ink dark:text-white">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <motion.div className="fixed left-0 top-0 z-50 h-1 origin-left bg-cornflower" style={{ scaleX }} />
      <div className="cursor-glow" style={{ left: mouse.x, top: mouse.y }} />
      <BackgroundOrnaments />
      <Nav dark={dark} setDark={setDark} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Skills />
      <Projects
        categories={categories}
        category={category}
        setCategory={setCategory}
        query={query}
        setQuery={setQuery}
        filteredProjects={filteredProjects}
        setSelectedProject={setSelectedProject}
      />
      <Experience />
      <EducationCerts />
      <Achievements />
      <GithubSection githubUser={githubUser} repos={repos} />
      <Contact formStatus={formStatus} handleSubmit={handleSubmit} />
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <BackToTop />
    </main>
  );
}

function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-white dark:bg-navy"
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          className="mx-auto grid size-16 place-items-center rounded-full border border-cornflower/30 bg-sky/20"
        >
          <Sparkles className="text-cornflower" />
        </motion.div>
        <p className="mt-5 font-heading text-3xl font-bold">Kaviya A</p>
        <p className="mt-1 text-sm text-muted dark:text-slate-300">Preparing a recruiter-ready portfolio</p>
      </motion.div>
    </motion.div>
  );
}

function BackgroundOrnaments() {
  return (
    <>
      <svg className="botanical right-6 top-28 z-0 h-32 w-32 text-cornflower" viewBox="0 0 120 120" fill="none">
        <path d="M18 98C46 80 62 52 76 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M48 66C40 54 26 52 20 57C31 71 42 73 48 66Z" fill="currentColor" opacity=".22" />
        <path d="M68 34C59 24 46 25 40 31C51 43 62 43 68 34Z" fill="currentColor" opacity=".18" />
        <circle cx="78" cy="18" r="7" fill="currentColor" opacity=".2" />
        <circle cx="90" cy="26" r="4" fill="currentColor" opacity=".18" />
      </svg>
    </>
  );
}

function Nav({
  dark,
  setDark,
  menuOpen,
  setMenuOpen
}: {
  dark: boolean;
  setDark: (value: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
}) {
  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-lg px-4 py-3">
        <a href="#home" className="font-heading text-2xl font-bold tracking-normal">
          Kaviya A
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-white/60 hover:text-ink dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white">
              {item}
            </a>
          ))}
          <a href={profile.github} target="_blank" className="rounded-full p-2 hover:bg-white/70 dark:hover:bg-white/10" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" className="rounded-full p-2 hover:bg-white/70 dark:hover:bg-white/10" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid size-10 place-items-center rounded-full bg-white/70 lg:hidden dark:bg-white/10" aria-label="Open menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="glass mx-auto mt-2 grid max-w-7xl gap-1 rounded-lg p-3 lg:hidden">
            {navItems.map((item) => (
              <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`} className="rounded-lg px-4 py-3 text-sm text-muted dark:text-slate-200">
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section id="home" className="section-shell flex min-h-screen items-center pt-32">
      <div className="template-frame grid w-full gap-0 overflow-hidden rounded-lg lg:grid-cols-[0.82fr_1.18fr]">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative bg-ink p-4 dark:bg-black/30"
        >
          <div className="relative mx-auto aspect-[4/5] max-w-[360px] overflow-hidden rounded-lg border border-white/20 bg-white/10 lg:max-w-none">
              <div className="absolute left-5 top-5 flex gap-2">
                <span className="size-3 rounded-full bg-sky" />
                <span className="size-3 rounded-full bg-lavender" />
                <span className="size-3 rounded-full bg-cornflower" />
              </div>
              {!photoMissing ? (
                <img
                  src="/profile.jpg"
                  alt="Kaviya A"
                  className="profile-photo"
                  onError={() => setPhotoMissing(true)}
                />
              ) : (
                <div className="grid h-full place-items-center px-8 text-center">
                  <div>
                    <div className="mx-auto grid size-40 place-items-center rounded-full bg-gradient-to-br from-sky via-white to-lavender shadow-glow dark:from-cornflower/30 dark:via-navy dark:to-lavender/20">
                      <span className="font-heading text-6xl font-bold text-cornflower">KA</span>
                    </div>
                    <p className="mt-6 font-heading text-3xl font-bold">Software-minded AI Engineer</p>
                    <p className="mt-3 text-sm leading-6 text-muted dark:text-slate-300">
                      Add your picture as <span className="font-semibold text-ink dark:text-white">public/profile.jpg</span>.
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/78 via-ink/18 to-transparent p-5 text-white">
                <p className="font-heading text-2xl font-bold">Kaviya A</p>
                <p className="mt-1 text-sm text-white/82">AI & Data Science | Java Developer</p>
              </div>
            </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-white">
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-heading text-2xl font-bold">8.0</p>
              <p className="text-xs text-white/70">CGPA</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-heading text-2xl font-bold">4</p>
              <p className="text-xs text-white/70">Projects</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-heading text-2xl font-bold">Java</p>
              <p className="text-xs text-white/70">Core</p>
            </div>
          </div>
        </motion.div>
        <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.11 }} className="p-7 sm:p-10 lg:p-14">
          <motion.p variants={fadeUp} className="section-kicker">Recruiter-ready engineering portfolio</motion.p>
          <motion.h1 variants={fadeUp} className="hero-name mt-5 font-heading text-[clamp(3.1rem,7vw,7rem)] font-bold tracking-normal">
            <span className="gradient-text block whitespace-nowrap">Kaviya A</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 max-w-3xl text-xl font-semibold text-ink/85 dark:text-slate-100">
            {profile.tagline}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-muted dark:text-slate-300">
            {profile.summary}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-2">
            {["Core Java", "Machine Learning", "NLP", "SQL", "React"].map((item) => (
              <Pill key={item}>{item}</Pill>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton href="#projects">View Projects <ArrowRight size={17} /></PrimaryButton>
            <SecondaryButton href="/Kaviya_A_Resume.pdf" download><Download size={17} /> Download Resume</SecondaryButton>
            <IconButton href={profile.github} label="GitHub"><Github size={18} /></IconButton>
            <IconButton href={profile.linkedin} label="LinkedIn"><Linkedin size={18} /></IconButton>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ["Role Target", "Software / Java Developer"],
              ["Data Strength", "EDA, dashboards, insights"],
              ["Builder Mode", "Full-stack AI tools"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-ink/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cornflower">{label}</p>
                <p className="mt-2 text-sm font-semibold leading-5">{value}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const points = ["Core Java", "SQL", "OOP", "DSA", "Machine Learning", "NLP", "Data Analytics", "Problem Solving"];
  return (
    <Section id="about" kicker="About" title="A practical builder with strong AI and software foundations.">
      <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="glass rounded-lg p-7">
          <p className="text-lg leading-8 text-muted dark:text-slate-300">{profile.about}</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {points.map((point, index) => (
            <Reveal key={point} delay={index * 0.04} className="glass rounded-lg p-5">
              <p className="font-button text-sm font-semibold text-cornflower">0{index + 1}</p>
              <p className="mt-3 text-lg font-semibold">{point}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" kicker="Skills" title="Technical range shaped for software and data roles.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.title} delay={index * 0.04} className="glass group rounded-lg p-6 transition hover:-translate-y-1 hover:shadow-glow">
              <div className="flex items-center justify-between">
                <div className="grid size-12 place-items-center rounded-lg bg-sky/25 text-cornflower"><Icon /></div>
                <span className="text-sm font-semibold text-muted dark:text-slate-300">{skill.level}%</span>
              </div>
              <h3 className="mt-5 text-xl font-bold">{skill.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.items.map((item) => <Pill key={item}>{item}</Pill>)}
              </div>
              <div className="mt-5 h-2 rounded-full bg-white/80 dark:bg-white/10">
                <motion.div whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} className="h-full rounded-full bg-gradient-to-r from-sky to-cornflower" />
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Projects({
  categories,
  category,
  setCategory,
  query,
  setQuery,
  filteredProjects,
  setSelectedProject
}: {
  categories: string[];
  category: string;
  setCategory: (value: string) => void;
  query: string;
  setQuery: (value: string) => void;
  filteredProjects: typeof projects;
  setSelectedProject: (project: (typeof projects)[number]) => void;
}) {
  return (
    <Section id="projects" kicker="Projects" title="Case-study focused work, built around real engineering problems.">
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="glass flex flex-wrap gap-2 rounded-lg p-2">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={cn("rounded-full px-4 py-2 font-button text-sm font-semibold transition", category === item ? "bg-ink text-white dark:bg-white dark:text-navy" : "text-muted hover:bg-white/80 dark:text-slate-300 dark:hover:bg-white/10")}>
              {item}
            </button>
          ))}
        </div>
        <label className="glass flex min-w-72 items-center gap-3 rounded-lg px-4 py-3">
          <Search size={18} className="text-muted" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or tech" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
        </label>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;
          return (
            <Reveal key={project.title} delay={index * 0.05} className={cn("glass overflow-hidden rounded-lg p-6", index % 2 ? "lg:translate-y-8" : "")}>
              <div className={cn("mb-5 flex h-48 items-center justify-center rounded-lg bg-gradient-to-br", project.accent)}>
                <Icon className="size-20 text-white drop-shadow" />
              </div>
              <p className="section-kicker">{project.category}</p>
              <h3 className="mt-2 font-heading text-3xl font-bold">{project.title}</h3>
              <p className="mt-3 leading-7 text-muted dark:text-slate-300">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.tech.map((tech) => <Pill key={tech}>{tech}</Pill>)}</div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => setSelectedProject(project)} className="magnetic inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-button text-sm font-semibold text-white dark:bg-white dark:text-navy">
                  Case Study <ArrowRight size={16} />
                </button>
                <a href={profile.github} target="_blank" className="magnetic inline-flex items-center gap-2 rounded-full border border-cornflower/30 px-5 py-3 font-button text-sm font-semibold">
                  <Github size={16} /> GitHub
                </a>
                <button className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-button text-sm text-muted dark:border-white/10 dark:text-slate-400">
                  <ExternalLink size={16} /> Demo soon
                </button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" kicker="Experience" title="Data internship experience with measurable analysis habits.">
      {experience.map((item) => (
        <Reveal key={item.company} className="glass rounded-lg p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h3 className="font-heading text-4xl font-bold">{item.title}</h3>
              <p className="mt-2 text-lg text-cornflower">{item.company}</p>
              <p className="mt-4 max-w-3xl leading-8 text-muted dark:text-slate-300">{item.impact}</p>
            </div>
            <Pill>{item.period}</Pill>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {item.bullets.map((bullet) => <div key={bullet} className="rounded-lg bg-white/55 p-4 text-sm leading-6 text-muted dark:bg-white/5 dark:text-slate-300">{bullet}</div>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{item.stack.map((tech) => <Pill key={tech}>{tech}</Pill>)}</div>
        </Reveal>
      ))}
    </Section>
  );
}

function EducationCerts() {
  return (
    <Section id="education" kicker="Education & Certifications" title="Academic progress and proof of continued learning.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {education.map((item, index) => (
            <Reveal key={item.school} delay={index * 0.05} className="glass rounded-lg p-6">
              <p className="section-kicker">{item.period}</p>
              <h3 className="mt-2 text-xl font-bold">{item.school}</h3>
              <p className="mt-2 text-muted dark:text-slate-300">{item.degree}</p>
              <p className="mt-4 font-semibold text-cornflower">{item.metric}</p>
            </Reveal>
          ))}
        </div>
        <div id="certifications" className="grid gap-4">
          {certifications.map((cert, index) => (
            <Reveal key={cert} delay={index * 0.05} className="glass relative overflow-hidden rounded-lg p-6">
              <div className="absolute right-0 top-0 rounded-bl-lg bg-cornflower px-4 py-2 text-xs font-bold text-white">CERTIFIED</div>
              <p className="pr-24 text-lg font-semibold leading-7">{cert}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Achievements() {
  return (
    <Section id="achievements" kicker="Achievements" title="Hackathons, workshops, and competitive momentum.">
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 0.05} className="glass rounded-lg p-6">
              <div className="flex gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-lavender text-cornflower dark:bg-white/10"><Icon /></div>
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-slate-300">{item.context}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function GithubSection({ githubUser, repos }: { githubUser: GitHubUser | null; repos: Repo[] }) {
  const languages = Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean))).slice(0, 5);
  return (
    <Section id="github" kicker="GitHub" title="Live development activity from GitHub.">
      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="glass rounded-lg p-7">
          <FaGithub className="text-5xl text-cornflower" />
          <h3 className="mt-5 font-heading text-4xl font-bold">@{profile.githubUsername}</h3>
          <p className="mt-3 leading-7 text-muted dark:text-slate-300">{githubUser?.bio || "Repositories, experiments, and project code for AI, data, and software development."}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Stat value={formatNumber(githubUser?.followers)} label="Followers" />
            <Stat value={formatNumber(githubUser?.public_repos)} label="Repositories" />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">{languages.map((language) => <Pill key={language}>{language}</Pill>)}</div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {(repos.length ? repos : fallbackRepos).slice(0, 6).map((repo, index) => (
            <Reveal key={repo.id} delay={index * 0.04} className="glass rounded-lg p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold">{repo.name}</h3>
                <a href={repo.html_url} target="_blank" aria-label={repo.name}><ExternalLink size={16} /></a>
              </div>
              <p className="mt-3 line-clamp-3 min-h-16 text-sm leading-6 text-muted dark:text-slate-300">{repo.description || "Recent repository from Kaviya's GitHub profile."}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted dark:text-slate-400">
                <span>{repo.language || "Code"}</span>
                <span>{new Date(repo.updated_at).toLocaleDateString()}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

const fallbackRepos: Repo[] = projects.map((project, index) => ({
  id: index,
  name: project.title.replaceAll(" ", "-").toLowerCase(),
  html_url: profile.github,
  description: project.summary,
  language: project.tech[0],
  stargazers_count: 0,
  updated_at: new Date().toISOString()
}));

function Contact({ formStatus, handleSubmit }: { formStatus: "idle" | "success" | "error"; handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <Section id="contact" kicker="Contact" title="Ready for software, Java, AI, and data opportunities.">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="glass rounded-lg p-7">
          <h3 className="font-heading text-3xl font-bold">Let&apos;s connect</h3>
          <div className="mt-6 space-y-4 text-muted dark:text-slate-300">
            <a className="flex items-center gap-3" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
            <p>{profile.phone}</p>
            <a className="flex items-center gap-3" href={profile.github} target="_blank"><Github size={18} /> GitHub</a>
            <a className="flex items-center gap-3" href={profile.linkedin} target="_blank"><Linkedin size={18} /> LinkedIn</a>
          </div>
        </Reveal>
        <Reveal className="glass rounded-lg p-7">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <input name="name" placeholder="Your name" className="rounded-lg border border-white/70 bg-white/60 px-4 py-4 outline-none focus:border-cornflower dark:border-white/10 dark:bg-white/5" />
            <input name="email" type="email" placeholder="Your email" className="rounded-lg border border-white/70 bg-white/60 px-4 py-4 outline-none focus:border-cornflower dark:border-white/10 dark:bg-white/5" />
            <textarea name="message" placeholder="Message" rows={5} className="resize-none rounded-lg border border-white/70 bg-white/60 px-4 py-4 outline-none focus:border-cornflower dark:border-white/10 dark:bg-white/5" />
            <button className="magnetic inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-button text-sm font-semibold text-white dark:bg-white dark:text-navy">
              <Send size={16} /> Send message
            </button>
            {formStatus === "success" && <p className="text-sm font-semibold text-cornflower">Message validated. Add EmailJS keys to send it live.</p>}
            {formStatus === "error" && <p className="text-sm font-semibold text-red-500">Please complete your name, email, and message.</p>}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-10">
      <div className="mx-auto max-w-7xl border-t border-cornflower/20 pt-8 text-center">
        <svg className="mx-auto mb-5 h-10 w-60 text-cornflower/60" viewBox="0 0 240 40" fill="none">
          <path d="M8 24C58 4 182 4 232 24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="88" cy="14" r="4" fill="currentColor" opacity=".35" />
          <circle cx="122" cy="10" r="5" fill="currentColor" opacity=".24" />
          <circle cx="156" cy="14" r="4" fill="currentColor" opacity=".35" />
        </svg>
        <div className="flex justify-center gap-3">
          <IconButton href={profile.github} label="GitHub"><Github size={18} /></IconButton>
          <IconButton href={profile.linkedin} label="LinkedIn"><Linkedin size={18} /></IconButton>
        </div>
        <p className="mt-5 text-sm text-muted dark:text-slate-400">Copyright 2026 Kaviya A. Built for clarity, confidence, and recruiter momentum.</p>
      </div>
    </footer>
  );
}

function ProjectModal({ project, onClose }: { project: (typeof projects)[number] | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-ink/50 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} onClick={(event) => event.stopPropagation()} className="glass max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-kicker">{project.category}</p>
                <h2 className="mt-2 font-heading text-4xl font-bold">{project.title}</h2>
              </div>
              <button onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/70 dark:bg-white/10" aria-label="Close modal"><X size={18} /></button>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ["Problem", project.problem],
                ["Solution", project.solution],
                ["Architecture", project.architecture],
                ["Challenges", project.challenges],
                ["Future Improvements", project.future]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-white/55 p-5 dark:bg-white/5">
                  <h3 className="font-bold">{label}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-slate-300">{value}</p>
                </div>
              ))}
              <div className="rounded-lg bg-white/55 p-5 dark:bg-white/5">
                <h3 className="font-bold">Features</h3>
                <div className="mt-3 flex flex-wrap gap-2">{project.features.map((feature) => <Pill key={feature}>{feature}</Pill>)}</div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-kicker">{kicker}</p>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.55, delay }} className={className}>
      {children}
    </motion.div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-cornflower/20 bg-white/55 px-3 py-1 text-xs font-semibold text-muted dark:bg-white/10 dark:text-slate-200">{children}</span>;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg bg-white/55 p-4 dark:bg-white/5">
      <p className="font-heading text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[.14em] text-muted dark:text-slate-400">{label}</p>
    </div>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="magnetic inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-button text-sm font-semibold text-white shadow-glow dark:bg-white dark:text-navy">{children}</a>;
}

function SecondaryButton({ href, children, download }: { href: string; children: React.ReactNode; download?: boolean }) {
  return <a href={href} download={download} className="magnetic inline-flex items-center gap-2 rounded-full border border-cornflower/30 bg-white/60 px-6 py-3 font-button text-sm font-semibold dark:bg-white/10">{children}</a>;
}

function IconButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} className="magnetic grid size-11 place-items-center rounded-full border border-cornflower/30 bg-white/60 dark:bg-white/10">{children}</a>;
}

function BackToTop() {
  return (
    <a href="#home" className="glass fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full" aria-label="Back to top">
      <ChevronUp size={20} />
    </a>
  );
}
