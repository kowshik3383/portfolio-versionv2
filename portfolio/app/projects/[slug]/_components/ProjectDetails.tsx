import Image from 'next/image';
import Link from 'next/link';
import parse from 'html-react-parser';
import { PageHero } from '@/components/portfolio/Design';
import type { IProject } from '@/types';

export default function ProjectDetails({ project }: { project: IProject }) {
    const targetUrl = project.liveUrl || project.link;

    return (
        <article>
            <PageHero title={project.title}>
                <p className="editorial-meta">
                    Case study{project.year ? ` / ${project.year}` : ''}
                </p>
                <div className="editorial-actions">
                    {targetUrl &&
                        (targetUrl.startsWith('/') ? (
                            <Link className="btn" href={targetUrl}>
                                Explore platform ↗
                            </Link>
                        ) : (
                            <a
                                className="btn"
                                href={targetUrl}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Live preview ↗
                            </a>
                        ))}
                    {project.sourceCode && (
                        <a
                            className="editorial-chip"
                            href={project.sourceCode}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Source code ↗
                        </a>
                    )}
                    <Link className="editorial-link" href="/#work">
                        ← Selected work
                    </Link>
                </div>
            </PageHero>
            <div className="page-wrap article-page">
                <section className="editorial-panel">
                    <h2>Technologies</h2>
                    <ul className="editorial-actions">
                        {project.techStack.map((tech) => (
                            <li className="editorial-chip" key={tech}>
                                {tech}
                            </li>
                        ))}
                    </ul>
                    {project.role && (
                        <p>
                            <strong>Role</strong> {parse(project.role)}
                        </p>
                    )}
                </section>
                <section className="prose-content project-copy">
                    <h2>Project overview</h2>
                    <div>{parse(project.description)}</div>
                </section>
                {project.images.length > 0 && (
                    <section className="project-gallery">
                        <h2>Project screenshots</h2>
                        {project.images.map((image, index) => {
                            const screenshot = (
                                <Image
                                    src={image}
                                    alt={`${project.title} screenshot ${index + 1}`}
                                    fill
                                    sizes="(max-width: 1040px) 100vw, 980px"
                                />
                            );
                            return targetUrl ? (
                                <a
                                    className="project-shot"
                                    href={targetUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    key={image}
                                >
                                    {screenshot}
                                </a>
                            ) : (
                                <div className="project-shot" key={image}>
                                    {screenshot}
                                </div>
                            );
                        })}
                    </section>
                )}
            </div>
        </article>
    );
}
