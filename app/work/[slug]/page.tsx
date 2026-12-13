import Link from "next/link";
import { notFound } from "next/navigation";
import VideoPlayer from "../../../components/VideoPlayer";
import { getProject, projects } from "../../../lib/projects";
import { getProjectMedia } from "../../../lib/media";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const media = getProjectMedia(project);
  const isWebsite = project.category === "Web Design";

  return (
    <main className="watch-page">
      <header className="watch-header">
        <Link className="wordmark" href="/#home">M<span>.</span>KARTHIK</Link>
        <Link className="back-work" href="/#work">← BACK TO SELECTED WORK</Link>
      </header>
      <section className="watch-content">
        <div className="watch-kicker"><span>{project.number} / {project.category.toUpperCase()}</span><span>{project.tag}</span></div>
        <h1>{project.title}</h1>
        <p className="watch-description">{project.description}</p>
        {isWebsite ? (
          <div className="video-player video-missing">
            <span className="missing-play">↗</span>
            <strong>Website project</strong>
            <p>{project.websiteUrl ? "Open the live website to explore this project." : "The live website link has not been added yet. Add its URL in lib/projects.ts when it is ready."}</p>
            {project.websiteUrl && <a className="website-project-link" href={project.websiteUrl} target="_blank" rel="noreferrer">VISIT WEBSITE ↗</a>}
          </div>
        ) : project.youtubeVideoId ? (
          <div className="youtube-player-wrap">
            <div className="video-player video-player-youtube">
              <iframe
                src={`https://www.youtube.com/embed/${project.youtubeVideoId}?rel=0`}
                title={`${project.title} on YouTube`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="origin"
                loading="eager"
                allowFullScreen
              />
            </div>
            <a
              className="youtube-fallback-link"
              href={`https://www.youtube.com/watch?v=${project.youtubeVideoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              IF THE PLAYER DOES NOT LOAD, WATCH ON YOUTUBE ↗
            </a>
          </div>
        ) : (
          <VideoPlayer src={media.video} poster={media.poster} captions={media.captions} title={project.title} />
        )}
        <div className="watch-meta"><div><span>PROJECT TYPE</span><strong>{project.type}</strong></div><div><span>CREATED BY</span><strong>M. Karthik</strong></div><div><span>{isWebsite ? "PROJECT FORMAT" : "PLAYBACK"}</span><strong>{isWebsite ? "Website experience" : "HD video · Full-screen viewing"}</strong></div></div>
        <div className="watch-bottom"><Link href="/#work">← ALL PROJECTS</Link><span>THANK YOU FOR VISITING.</span></div>
      </section>
    </main>
  );
}
