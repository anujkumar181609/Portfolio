import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BadgeCheck, BrainCircuit,
  BriefcaseBusiness, Check, Code2, Copy, Cpu, Database, Github,
  GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, Moon, Sparkles,
  Sun, Terminal, Trophy, X
} from "lucide-react";
import Robot3D from "./components/Robot3D";

const profile = {
  name: "Anuj Kumar",
  title: "AI/ML Engineer",
  email: "anujkumar181609@gmail.com",
  location: "Punjab, India",
  github: "https://github.com/anujkumar181609",
  linkedin: "https://www.linkedin.com/in/anujkumar2005/",
  leetcode: "https://leetcode.com/u/anujkumar181609/",
  gfg: "https://www.geeksforgeeks.org/profile/anujkumar181609",
  resume: "/Anuj-Kumar-Resume.pdf"
};

const projects = [
  {
    number: "01",
    name: "SwiftVisa",
    type: "AI · RAG · NLP",
    description: "An AI-powered visa eligibility screening agent that retrieves relevant information from official immigration documents and generates grounded answers.",
    stack: ["Python", "FAISS", "Sentence Transformers", "FLAN-T5", "Streamlit"],
    href: "https://github.com/anujkumar181609/AI-Visa-Eligibility-Screening-Agent",
    image: "/projects/swiftvisa.jpg",
    imageAlt: "SwiftVisa AI RAG document retrieval visual",
    featured: true
  },
  {
    number: "02",
    name: "Telco Customer Churn Prediction",
    type: "MACHINE LEARNING",
    description: "A customer churn prediction workflow comparing six classification models, evaluating performance, and serving predictions through an interactive app.",
    stack: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Streamlit"],
    href: "https://github.com/anujkumar181609/Telco-Customer-Churn-Prediction",
    image: "/projects/telco-churn.jpg",
    imageAlt: "Telco Customer Churn Prediction analytics visual"
  },
  {
    number: "03",
    name: "Spotify Hybrid Music Recommendation",
    type: "RECOMMENDER SYSTEM",
    description: "A music recommendation experience using clustering and cosine similarity across Spotify audio features, with an interactive dashboard.",
    stack: ["Python", "K-Means", "Cosine Similarity", "Scikit-learn", "Streamlit"],
    href: "https://github.com/anujkumar181609/Spotify-Hybrid-Music-Recommendation-System",
    image: "/projects/spotify-recsys.jpg",
    imageAlt: "Spotify Hybrid Music Recommendation audio cluster visual"
  },
  {
    number: "04",
    name: "Car Price Prediction Model 2.0",
    type: "MACHINE LEARNING",
    description: "A machine learning project focused on estimating vehicle prices from relevant input features.",
    stack: ["Python", "Machine Learning", "Scikit-learn"],
    href: "https://github.com/anujkumar181609/Car-Price-Prediction-Model-2.0",
    image: "/projects/car-price.jpg",
    imageAlt: "Car Price Prediction regression wireframe visual"
  },
  {
    number: "05",
    name: "Blood Donation Network",
    type: "FULL-STACK · SMART MATCHING",
    description: "A blood donation platform designed to connect donation requests with suitable donors through a smart-matching workflow.",
    stack: ["Full Stack", "Python", "Smart Matching"],
    href: "https://github.com/anujkumar181609/Blood-Donation-Network-Smart-Matching",
    image: "/projects/blood-network.jpg",
    imageAlt: "Blood Donation Network smart-matching graph visual"
  },
  {
    number: "06",
    name: "EMI Calculator",
    type: "WEB APPLICATION",
    description: "A focused utility application for calculating estimated loan instalments from principal, interest rate, and tenure.",
    stack: ["Web Development"],
    href: "https://github.com/anujkumar181609/EMI-Calculator",
    image: "/projects/emi-calc.jpg",
    imageAlt: "EMI Calculator financial breakdown visual"
  },
  {
    number: "07",
    name: "BMI Calculator",
    type: "WEB APPLICATION",
    description: "A simple BMI calculator that turns height and weight inputs into a body-mass-index estimate.",
    stack: ["Web Development"],
    href: "https://github.com/anujkumar181609/BMI-Calculator",
    image: "/projects/bmi-calc.svg",
    imageAlt: "BMI Calculator biometric gauge visual"
  }
];

const skills = [
  { icon: Code2, title: "Programming", items: "Python · C++ · Dart · SQL" },
  { icon: BrainCircuit, title: "Machine Learning", items: "Scikit-learn · XGBoost · Supervised Learning · Feature Engineering" },
  { icon: Cpu, title: "AI, Deep Learning & NLP", items: "LLMs · RAG · FAISS · Semantic Search · Transformers · Neural Networks" },
  { icon: Database, title: "Data Science", items: "Pandas · NumPy · Matplotlib · Seaborn · EDA · Data Cleaning" },
  { icon: Layers3, title: "Tools & Development", items: "Streamlit · Git · GitHub · Joblib · Model Deployment" },
  { icon: Terminal, title: "Core Computer Science", items: "Data Structures & Algorithms · OOP · DBMS" }
];

const achievements = [
  ["70", "GeeksforGeeks institute rank"],
  ["750+", "DSA problems solved"],
  ["1st", "Code Trinity coding competition"],
  ["3×", "Class Representative"]
];

const highlights = [
  {
    icon: Award,
    title: "Smart India Hackathon (SIH) 2026",
    description: "Cleared the internal university round with team \"git happens\" — built RetinEx for a biotechnology-domain problem statement.",
    badge: "NATIONAL HACKATHON",
    featured: true
  },
  {
    icon: Trophy,
    title: "Code Trinity",
    description: "1st Position · Coding Competition"
  },
  {
    icon: Trophy,
    title: "NEP Quiz 2025",
    description: "Reached the final round"
  },
  {
    icon: GraduationCap,
    title: "Campus Leadership",
    description: "Class Representative 3 times · TPP CR 2 times"
  },
  {
    icon: Sparkles,
    title: "Hackathons & Ideation",
    description: "AlgoLympia 2026 · University Ideathon"
  }
];

const certifications = [
  { title: "Microsoft Azure AI-901", issuer: "Microsoft", featured: true },
  { title: "Fundamentals of Deep Learning", issuer: "NVIDIA" },
  { title: "Foundations of AI & ML", issuer: "Microsoft" },
  { title: "Generative AI", issuer: "IBM SkillsBuild" },
  { title: "Python for Data Science", issuer: "IBM" },
  { title: "Software Foundation (C++)", issuer: "IBM" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte · Forage" }
];

const experienceStack = ["RAG", "FAISS", "Sentence Transformers", "FLAN-T5", "Streamlit"];

const codingProfiles = [
  {
    icon: Code2,
    platform: "LeetCode",
    handle: "leetcode.com/u/anujkumar181609",
    tag: "ALGORITHMS · INTERVIEW PREP",
    description: "Practicing data structures, dynamic programming, trees, graphs, and algorithmic problem solving in C++ and Python.",
    href: profile.leetcode,
    cta: "Open LeetCode Profile",
    accent: "leetcode"
  },
  {
    icon: Terminal,
    platform: "GeeksforGeeks",
    handle: "geeksforgeeks.org/profile/anujkumar181609",
    tag: "DSA · INSTITUTE LEADERBOARD",
    description: "Consistent competitive programming and core CS problem solving across arrays, recursion, trees, and greedy algorithms.",
    href: profile.gfg,
    cta: "Open GeeksforGeeks Profile",
    accent: "gfg"
  }
];

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } }
};

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } }
};

const gridStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } }
};

const cardItem = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easeOut } }
};

function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div
      className="section-heading"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return localStorage.getItem("portfolio-theme") || "light";
  });
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#050811" : "#f4f8fc");
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 28, restDelta: 0.001 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="navbar-wrap">
          <div className="navbar">
            <a className="brand" href="#home" onClick={closeMenu}>
              <span className="brand-mark">AK</span>
              <span>ANUJ KUMAR<span className="brand-dot">.</span></span>
            </a>
            <div className="nav-right">
              <nav className={menuOpen ? "nav-links open" : "nav-links"}>
                {["About", "Skills", "Projects", "Experience", "Coding", "Contact"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
                ))}
                <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
                  Resume <ArrowUpRight size={15} />
                </a>
              </nav>
              <motion.button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    className="theme-toggle-icon"
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <button
                className="mobile-menu"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="mobile-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMenu}
              />
            )}
          </AnimatePresence>
        </header>

        <main>
          <section className="hero section-wrap" id="home">
            <motion.div className="hero-copy" initial="hidden" animate="show" variants={heroStagger}>
              <motion.div className="availability" variants={heroItem}>
                <span className="status-pulse" /> OPEN TO LEARNING & OPPORTUNITIES
              </motion.div>
              <motion.p className="hero-kicker" variants={heroItem}>HELLO, I'M</motion.p>
              <motion.h1 variants={heroItem}>Anuj Kumar<span className="blue-period">.</span></motion.h1>
              <motion.div className="hero-role" variants={heroItem}>
                <span className="role-line" /> AI/ML Engineer
              </motion.div>
              <motion.p className="hero-description" variants={heroItem}>
                I build intelligent, data-driven applications — from machine learning systems and recommendation engines to retrieval-augmented AI experiences.
              </motion.p>
              <motion.div className="hero-actions" variants={heroItem}>
                <motion.a
                  className="button button-primary"
                  href="#projects"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore my work <ArrowUpRight size={17} />
                </motion.a>
                <motion.a
                  className="button button-ghost"
                  href={`mailto:${profile.email}`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get in touch <ArrowRight size={16} />
                </motion.a>
              </motion.div>
              <motion.div className="hero-socials" variants={heroItem}>
                <motion.a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}><Github /></motion.a>
                <motion.a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}><Linkedin /></motion.a>
                <motion.a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode" whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}><Code2 /></motion.a>
                <motion.a href={profile.gfg} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks" title="GeeksforGeeks" whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}><Terminal /></motion.a>
                <motion.a href={`mailto:${profile.email}`} aria-label="Email" title="Email" whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}><Mail /></motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: easeOut }}
            >
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="robot-aura" />
              <Robot3D theme={theme} />
              <motion.div
                className="float-chip chip-top"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: easeOut }}
              >
                <BrainCircuit size={16} /> Building with AI
              </motion.div>
              <motion.div
                className="float-chip chip-bottom"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: easeOut }}
              >
                <Sparkles size={16} /> Curious by default
              </motion.div>
              <div className="robot-hint"><span className="robot-hint-dot" /> LIVE 3D · CLICK TO WAVE · DRAG TO ROTATE</div>
              <div className="visual-cross cross-one">+</div>
              <div className="visual-cross cross-two">+</div>
            </motion.div>

            <motion.a
              href="#about"
              className="scroll-cue"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6 }}
            >
              <span className="scroll-wheel" /> SCROLL TO EXPLORE <ArrowDown size={13} />
            </motion.a>
          </section>

          <section className="about section-wrap section-space" id="about">
            <SectionHeading eyebrow="01 / ABOUT" title="A little about me." text="Curiosity drives the work. Building useful things keeps me going." />
            <div className="about-grid">
              <motion.div
                className="about-copy"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <p className="lead">
                  I'm an AI/ML undergraduate at <strong>Chandigarh University</strong>, focused on turning data and ideas into practical intelligent systems.
                </p>
                <p>
                  My work spans supervised machine learning, recommendation systems, NLP, and Retrieval-Augmented Generation. I enjoy understanding how systems work end-to-end — from preparing data and training models to building interfaces people can actually use.
                </p>
                <p>
                  I'm currently in my third year of B.Tech in Computer Science Engineering (AI & ML), expected to graduate in 2028.
                </p>
                <div className="about-meta">
                  <span><GraduationCap size={16} /> Chandigarh University · Class of 2028</span>
                  <span><Code2 size={16} /> Python · C++ · SQL</span>
                  <span><MapPin size={16} /> {profile.location}</span>
                </div>
              </motion.div>

              <motion.div
                className="stats-grid"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={gridStagger}
              >
                <motion.div className="stat-card stat-large" variants={cardItem} whileHover={{ y: -4 }}>
                  <span className="stat-number">8.87<span>/10</span></span>
                  <span className="stat-label">CURRENT CGPA · B.TECH CSE (AI & ML)</span>
                </motion.div>
                {achievements.map(([value, label]) => (
                  <motion.div className="stat-card" key={label} variants={cardItem} whileHover={{ y: -4 }}>
                    <span className="stat-number">{value}</span>
                    <span className="stat-label">{label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          <section className="skills section-wrap section-space" id="skills">
            <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with." text="A growing toolkit for building, evaluating, and shipping intelligent applications." />
            <motion.div
              className="skills-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={gridStagger}
            >
              {skills.map(({ icon: Icon, title, items }) => (
                <motion.div
                  className="skill-card"
                  key={title}
                  variants={cardItem}
                  whileHover={{ y: -5, transition: { duration: 0.22 } }}
                >
                  <div className="skill-icon"><Icon size={20} /></div>
                  <h3>{title}</h3>
                  <p>{items}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section className="projects section-wrap section-space" id="projects">
            <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects in practice." text="A selection of projects where I explore machine learning, AI, and useful software." />
            <div className="projects-grid">
              {projects.map((project, i) => (
                <motion.article
                  className={`project-card ${project.featured ? "project-featured" : ""}`}
                  key={project.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.52, delay: (i % 3) * 0.06, ease: easeOut }}
                >
                  <div className="project-art">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="project-image"
                    />
                    <div className="project-art-overlay" />
                    <span className="project-art-badge">{project.type}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-top">
                      <span className="project-number">{project.number} / 07</span>
                      {project.featured && <span className="featured-pill">FEATURED</span>}
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="tag-list">
                      {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                      View on GitHub <ArrowUpRight size={16} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="experience section-wrap section-space" id="experience">
            <SectionHeading eyebrow="04 / EXPERIENCE" title="Learning by building." text="Applied learning through a structured industry internship." />
            <motion.div
              className="experience-card"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="experience-icon"><BriefcaseBusiness size={22} /></div>
              <div className="experience-main">
                <div className="experience-heading">
                  <div>
                    <h3>AI Intern</h3>
                    <p>Infosys Springboard 6.0</p>
                  </div>
                  <div className="experience-badges">
                    <span className="role-pill">INTERNSHIP</span>
                    <span className="date-pill">AUG 2025 — OCT 2025</span>
                  </div>
                </div>
                <p>
                  Developed SwiftVisa, an AI-powered visa eligibility screening agent using RAG, semantic search, FAISS, Sentence Transformers, and FLAN-T5 to answer visa-policy questions from official PDF documents.
                </p>
                <ul>
                  <li>Built a document-to-answer pipeline covering PDF extraction, chunking, embeddings, vector indexing, retrieval, and grounded response generation.</li>
                  <li>Implemented a Streamlit interface for document upload, indexing, conversational querying, and source references.</li>
                </ul>
                <div className="tag-list experience-tags">
                  {experienceStack.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <a className="text-link" href="https://github.com/anujkumar181609/AI-Visa-Eligibility-Screening-Agent" target="_blank" rel="noreferrer">
                  Explore SwiftVisa <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </section>

          <section className="achievements section-wrap section-space">
            <SectionHeading eyebrow="05 / HIGHLIGHTS & CREDENTIALS" title="Milestones that matter." text="Competitive engineering milestones, leadership roles, and verified technical certifications." />
            <motion.div
              className="achievement-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={gridStagger}
            >
              {highlights.map(({ icon: Icon, title, description, badge, featured }) => (
                <motion.div
                  className={`achievement-card ${featured ? "achievement-featured" : ""}`}
                  key={title}
                  variants={cardItem}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <div className="achievement-icon"><Icon size={20} /></div>
                  <div className="achievement-content">
                    <div className="achievement-header">
                      <h3>{title}</h3>
                      {badge && <span className="milestone-badge">{badge}</span>}
                    </div>
                    <p>{description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="cert-section">
              <div className="cert-header">
                <span className="eyebrow">CERTIFICATIONS</span>
                <span className="cert-count">{certifications.length} VERIFIED CREDENTIALS</span>
              </div>
              <motion.div
                className="cert-grid"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={gridStagger}
              >
                {certifications.map((cert) => (
                  <motion.div
                    className={`cert-card ${cert.featured ? "cert-featured" : ""}`}
                    key={cert.title}
                    variants={cardItem}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  >
                    <div className="cert-top">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <BadgeCheck size={15} className="cert-icon" />
                    </div>
                    <h4>{cert.title}</h4>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          <section className="coding section-wrap section-space" id="coding">
            <SectionHeading
              eyebrow="06 / CODING PROFILES"
              title="Problem solving in practice."
              text="750+ DSA problems solved across LeetCode and GeeksforGeeks using Python and C++."
            />
            <motion.div
              className="coding-grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={gridStagger}
            >
              {codingProfiles.map(({ icon: Icon, platform, handle, tag, description, href, cta, accent }) => (
                <motion.a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`coding-card coding-${accent}`}
                  variants={cardItem}
                  whileHover={{ y: -4, transition: { duration: 0.22 } }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="coding-card-top">
                    <div className="coding-icon"><Icon size={21} /></div>
                    <span className="coding-tag">{tag}</span>
                  </div>
                  <h3>{platform}</h3>
                  <p className="coding-handle">{handle}</p>
                  <p className="coding-desc">{description}</p>
                  <span className="project-link coding-cta">{cta} <ArrowUpRight size={16} /></span>
                </motion.a>
              ))}
            </motion.div>
          </section>

          <section className="contact section-wrap section-space" id="contact">
            <motion.div
              className="contact-panel"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="contact-glow" />
              <span className="eyebrow">07 / CONTACT</span>
              <h2>Have a problem<br />worth <span>solving?</span></h2>
              <p>
                I'm always interested in learning, collaborating, and exploring meaningful opportunities in AI and machine learning.
              </p>
              <div className="contact-actions">
                <motion.a
                  className="button button-primary"
                  href={`mailto:${profile.email}`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Let's talk <ArrowUpRight size={17} />
                </motion.a>
                <motion.button
                  type="button"
                  className="button button-ghost"
                  onClick={handleCopyEmail}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {copiedEmail ? <><Check size={16} /> Email copied</> : <><Copy size={16} /> Copy email</>}
                </motion.button>
              </div>
              <div className="contact-details">
                <a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
                <span><span className="location-dot" /> {profile.location}</span>
              </div>
            </motion.div>
          </section>
        </main>

        <footer className="footer section-wrap">
          <a className="brand" href="#home">
            <span className="brand-mark">AK</span>
            <span>ANUJ KUMAR<span className="brand-dot">.</span></span>
          </a>
          <span>Designed & built with curiosity. © {new Date().getFullYear()} Anuj Kumar.</span>
          <div className="footer-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode"><Code2 /></a>
            <a href={profile.gfg} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks" title="GeeksforGeeks"><Terminal /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email"><Mail /></a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
