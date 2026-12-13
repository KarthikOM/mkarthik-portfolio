"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { projects } from "../lib/projects";
import { getProjectMedia } from "../lib/media";

type Project = (typeof projects)[number];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Artwork({ project }: { project: Project }) {
  const media = getProjectMedia(project);
  return (
    <div className={`artwork artwork-${project.visual}${media.poster ? " has-poster" : ""}`} aria-label={`${project.title} poster`}>
      {media.poster ? (
        <img
          className="artwork-poster"
          src={media.poster}
          alt={`${project.title} film poster`}
          style={{ objectFit:"cover", objectPosition:"center 25%" }}
          loading="lazy"
          decoding="async"
          onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.parentElement?.classList.remove("has-poster"); }}
        />
      ) : (
        <>
          <div className="artwork-grain" />
          {project.visual === "lion" && <><span className="sun-disc" /><span className="lion-shape">♌</span><span className="art-caption">A TALE OF KINDNESS</span></>}
          {project.visual === "grapes" && <><span className="grape-cluster">● ●<br/> ● ● ●<br/> ● ●</span><span className="grape-leaf">⌁</span><span className="art-caption">THE GRASS ISN’T ALWAYS GREENER</span></>}
          {project.visual === "monkey" && <><span className="monkey-shape">◉</span><span className="cat-shapes">⌁　⌁</span><span className="art-caption">A CLEVER LITTLE TRICK</span></>}
          {project.visual === "robot" && <><span className="robot-orb">M</span><span className="robot-ring" /><span className="art-caption">METAL HEART RISING</span></>}
          {project.visual === "ramayana" && <><span className="epic-sun" /><span className="bow-shape">⌒</span><span className="art-caption">AN EPIC RETOLD</span></>}
          {project.visual === "fashion" && <><span className="fashion-figure" /><span className="fashion-type">FORM<br/> & FUNCTION</span><span className="art-caption">CONTEMPORARY EDIT</span></>}
          {project.visual === "vaiba" && <><span className="vase vase-one" /><span className="vase vase-two" /><span className="vase vase-three" /><span className="art-caption">OBJECTS FOR SLOW LIVING</span></>}
          {(project.visual === "fizz" || project.visual === "fizz-two") && <><span className="epic-sun" /><span className="robot-orb">FIZZ</span><span className="art-caption">REFRESH YOUR MOMENT</span></>}
          {project.visual === "robot-two" && <><span className="robot-orb">M2</span><span className="robot-ring" /><span className="art-caption">A NEW METAL HEART</span></>}
          {project.visual === "hare" && <><span className="sun-disc" /><span className="lion-shape">♞</span><span className="art-caption">THE RACE IS ON</span></>}
        </>
      )}
      <span className="art-number">{project.number}</span>
      <span className="artwork-watch">VIEW PROJECT ↗</span>
    </div>
  );
}

const filters = ["All work", "Film & Animation", "Web Design"] as const;

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(
    () => filter === "All work" ? projects : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <main>
      <header className="site-header">
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE −" : "MENU +"}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK <span>01</span></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT <span>02</span></a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>EXPERIENCE <span>03</span></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT <span>04</span></a>
        </nav>
        {/* <a className="availability" href="#contact"><i /> AVAILABLE FOR SELECT PROJECTS</a> */}
      </header>

      <section className="hero" id="home">
        <div className="hero-kicker"><span>FULL STACK DEVELOPER</span><span>FRONTEND&nbsp; / &nbsp;WEB DEVELOPMENT</span></div>
        <div className="hero-main" id="about">
          <div className="hero-identity">
            <h2>M.KARTHIK</h2>
            <a className="resume-button" href="/resume.pdf" target="_blank" rel="noreferrer">View My Resume</a>
          </div>
          <h1>About <em>Me</em></h1>
          <div className="hero-bottom">
            <p>I’m M. Karthik, a full stack developer with two years of experience in frontend and website development, along with other related technical work. I build responsive web pages using modern web technologies.</p>
          </div>
        </div>
        <div className="hero-foot"><span>BASED IN CHENNAI, INDIA</span><span>WEB DEVELOPMENT&nbsp; / &nbsp;DIGITAL EXPERIENCES</span><span>© 2026</span></div>
        <div className="hero-stamp"><span>®</span></div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-topline"><span>01 / My projects</span></div>
        <div className="section-heading">
          <div><p className="eyebrow">A FEW THINGS I’VE MADE</p><div className="about-title"><h2>My <em>Projects</em></h2></div></div>
          {/* <p className="section-description">A collection of stories, experiments and digital experiences built with curiosity and intention.</p> */}
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}<span>{item === "All work" ? String(projects.length).padStart(2, "0") : String(projects.filter((p) => p.category === item).length).padStart(2, "0")}</span></button>)}
        </div>
        {(() => {
          const bySlug = (slug: string) => projects.find((project) => project.slug === slug)!;
          const featured = [bySlug("the-power-of-ramayana")];
          const screenStories = [bySlug("metal-heart-rising"), bySlug("metal-heart-rising-version-2"), bySlug("fizz-soda-ad"), bySlug("fizz-soda-ad-2")];
          const fables = [bySlug("hare-vs-tortoise"), bySlug("sour-grapes"), bySlug("lion-and-the-mouse"), bySlug("monkey-and-two-cats")];
          const websites = [bySlug("clothing-store"), bySlug("vaiba-crafts")];
          const allowed = new Set(visibleProjects.map((project) => project.slug));
          const renderCards = (items: Project[], className = "") => (
            <div className={`project-grid ${className}`}>
              {items.filter((project) => allowed.has(project.slug)).map((project) => (
                <Link className="project-card" href={`/work/${project.slug}`} key={project.slug} aria-label={`Open ${project.title}`}>
                  <Artwork project={project} />
                  <div className="project-info">
                    <div><p className="project-type">{project.category} <span>—</span> {project.type}</p><h3>{project.title}</h3></div>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <div className="project-foot"><p>{project.description}</p><span>{project.tag}</span></div>
                </Link>
              ))}
            </div>
          );
          return (
            <div className="portfolio-groups">
              {filter !== "Web Design" && <>{renderCards(featured, "project-grid-featured")}<div className="project-group-heading"><span>01 / FILM & CAMPAIGNS</span><p>Science fiction, characters and brand stories</p></div>{renderCards(screenStories, "project-grid-four")}<div className="project-group-heading project-group-heading-spaced"><span>02 / ANIMATED STORIES</span><p>Short films, fables and timeless lessons</p></div>{renderCards(fables, "project-grid-four")}</>}
              {false &&filter !== "Film & Animation" && <div className="website-projects"><div className="project-group-heading project-group-heading-spaced"><span>03 / DIGITAL EXPERIENCES</span><p>Websites and e-commerce projects</p></div>{renderCards(websites, "project-grid-websites")}</div>}
            </div>
          );
        })()}
        <p className="work-note">SELECT A PROJECT TO WATCH THE FILM OR EXPLORE THE PROJECT DETAILS.</p>
      </section>

      <section className="about-section" id="experience">
        <div className="section-shell about-shell">
          <div className="section-topline"><span>02 / EXPERIENCE</span></div>
          <div className="about-layout">
            <div className="about-title"><h2>Work <em>Experience</em></h2></div>
            <div className="about-copy">
              <p className="about-lead">K7 Computing Pvt. Ltd. — Full Stack Developer | Apr 2025 – Jun 2026</p>
              <p>Created an internal tool to support antivirus troubleshooting and issue resolution. Worked on testing, version management and technical documentation, and converted design mock-ups into responsive HTML email pages.</p>
              <p className="about-lead">Air Calibre Systems — Frontend Developer | Apr 2023 – Apr 2025</p>
              <p>Contributed to the ACS website, including responsive page layouts, the ACS Report Module, database-driven HTML tables and login forms using HTML, CSS, JavaScript, Bootstrap, PHP and MySQL.</p>
              <p className="about-lead">Web Developer | Jun 2022 – Mar 2023</p>
              <p>Developed and maintained home décor, wedding photography and online shopping websites, focusing on responsive and visually clear interfaces.</p>
            </div>
          </div>
          <div className="capabilities">
            <div className="capability-label" style={{ fontSize: '19px' }}>CORE SKILLS</div>
            <div className="capability-list" style={{display: 'flex', flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '16px 18px',
    maxWidth: '680px', // Adjust to '480px' for 3 lines
    margin: '0 auto', }}><span>HTML & CSS</span><span>JAVASCRIPT</span><span>BOOTSTRAP</span><span>PHP & MYSQL</span><span>REACT.JS</span><span>PYTHON</span><span>WEB DESIGN</span><span>RESPONSIVE DESIGN</span><span>TESTING & DEBUGGING</span><span>DOCUMENTATION</span></div>
          </div>
        </div>
      </section>

      {/* <section className="contact-section section-shell" id="contact">
        <div className="section-topline"><span>04 / LET’S CONNECT</span><span>GOOD IDEAS START WITH A CONVERSATION</span></div>
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <h2>Let’s make<br/><em>it meaningful.</em></h2>
        <div className="contact-bottom"><p>Whether it’s a story waiting to be told or a digital experience waiting to be built, I’d love to hear about it.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
      </section> */}

      <footer className="site-footer" id="contact">
        <a className="wordmark" href="#home">M<span>.</span>KARTHIK</a>
        <p>MADE WITH CURIOSITY & CARE.</p>
        <span className="footer-whatsapp" style={{ fontSize: '13px' }}>WHATSAPP: +91-9176197240</span>
        <a href="mailto:emailmekarthik@gmail.com" target="_blank" rel="noreferrer"><span className="footer-whatsapp" style={{ fontSize: '13px' }}>Email: emailmekarthik@gmail.com</span></a>
        <span>© 2026 M. KARTHIK</span>
      </footer>
    </main>
  );
}
