import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  FolderKanban,
  Lock,
  Mail,
} from 'lucide-react';
import { GithubIcon } from '../components/common/BrandIcons';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';
import PageHeader from '../components/common/PageHeader';
import TerminalBlock from '../components/common/TerminalBlock';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const { projects, personal } = PORTFOLIO_DATA;

  const projectIndex = projects.findIndex((item) => item.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  const fromCategory = location.state?.category;
  const backPath =
    fromCategory && fromCategory !== 'All'
      ? `/projects?category=${encodeURIComponent(fromCategory)}`
      : '/projects';

  useEffect(() => {
    const previous = document.title;
    document.title = project
      ? `${project.title} | ${personal.name}`
      : `Project Not Found | ${personal.name}`;
    return () => {
      document.title = previous;
    };
  }, [personal.name, project]);

  if (!project) {
    return (
      <div className="space-y-6">
        <PageHeader
          icon={CircleAlert}
          kicker="Project Registry"
          title="Project not found"
          description="No project matches this identifier in the registry."
          actions={
            <Button variant="outline" to="/projects">
              <ArrowLeft size={14} />
              Back to projects
            </Button>
          }
        />
        <TerminalBlock
          title="console — projects"
          lines={[
            `$ find /projects -id "${id}"`,
            `error: project '${id}' does not exist`,
            '$ ls /projects | wc -l',
            `${projects.length} registered projects`,
          ]}
        />
      </div>
    );
  }

  const metrics = Object.entries(project.metrics ?? {});
  const architecture = project.architecture ?? [];
  const features = project.features ?? [];
  const gallery = project.gallery ?? [];
  const tags = project.tags ?? [];
  const prevProject =
    projectIndex > 0
      ? projects[projectIndex - 1]
      : projects[projects.length - 1];
  const nextProject =
    projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : projects[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={backPath}
          className="inline-flex items-center gap-1.5 text-xs font-mono quiet-link"
        >
          <ArrowLeft size={14} />
          {fromCategory && fromCategory !== 'All'
            ? `Back to ${fromCategory} projects`
            : 'Back to all projects'}
        </Link>
        <span className="text-xs font-mono text-ink-muted">
          Project {projectIndex + 1} / {projects.length}
        </span>
      </div>

      <PageHeader
        icon={FolderKanban}
        kicker={project.category}
        title={project.title}
        description={project.shortDescription}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {project.demoUrl && (
              <Button href={project.demoUrl} target="_blank" rel="noreferrer">
                <ExternalLink size={14} />
                Live demo
              </Button>
            )}
            {project.githubUrl ? (
              <Button
                variant="outline"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={14} />
                Source
              </Button>
            ) : (
              <Badge>Private enterprise repo</Badge>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <GlassCard padding="p-0" className="overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[420px] object-cover object-top"
            />
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Overview
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {project.description}
            </p>
          </GlassCard>

          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.problem && (
                <GlassCard className="space-y-2">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                    Problem
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.problem}
                  </p>
                </GlassCard>
              )}
              {project.solution && (
                <GlassCard className="space-y-2">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                    Solution
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.solution}
                  </p>
                </GlassCard>
              )}
            </div>
          )}

          {architecture.length > 0 && (
            <GlassCard className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Architecture
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {architecture.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-ink-secondary bg-app border border-line rounded-xl px-3.5 py-2.5 leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          )}

          {features.length > 0 && (
            <GlassCard className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Key features
              </h2>
              <ul className="space-y-2">
                {features.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-success mt-0.5 flex-shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          )}

          {gallery.length > 1 && (
            <GlassCard className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {gallery.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} preview`}
                    className="h-36 w-full object-cover object-top rounded-xl border border-line"
                  />
                ))}
              </div>
            </GlassCard>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <GlassCard className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Project metadata
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
                <dt className="text-ink-muted text-xs font-mono">Category</dt>
                <dd className="flex flex-wrap gap-1.5 justify-end">
                  <Badge variant="info">{project.category}</Badge>
                  {tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
                <dt className="text-ink-muted text-xs font-mono">Status</dt>
                <dd>
                  <Badge status={project.status}>{project.status}</Badge>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted text-xs font-mono">Source</dt>
                <dd className="text-xs font-mono text-ink-secondary">
                  {project.githubUrl ? 'Public GitHub' : 'Private repository'}
                </dd>
              </div>
            </dl>
            {metrics.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-line">
                {metrics.map(([key, value]) => (
                  <Badge key={key}>
                    {key}: {value}
                  </Badge>
                ))}
              </div>
            )}
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Tech stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Links & inquiries
            </h2>
            <div className="flex flex-col gap-2">
              {project.demoUrl && (
                <Button
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  <ExternalLink size={14} />
                  Open live site
                </Button>
              )}
              {project.githubUrl ? (
                <Button
                  variant="outline"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  <GithubIcon size={14} />
                  View source on GitHub
                </Button>
              ) : (
                <div className="flex items-start gap-2 rounded-xl bg-app border border-line p-3 text-xs text-ink-secondary">
                  <Lock size={14} className="text-ink-muted mt-0.5 shrink-0" />
                  <span>
                    Enterprise client deployment — repository access is private.
                  </span>
                </div>
              )}
              <Button variant="outline" to="/contact" className="w-full">
                <Mail size={14} />
                Ask about this project
              </Button>
            </div>
          </GlassCard>
        </aside>
      </div>

      {projects.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Link
            to={`/projects/${prevProject.id}`}
            state={{ category: fromCategory }}
          >
            <GlassCard hover className="h-full space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-muted">
                <ArrowLeft size={12} />
                Previous project
              </span>
              <p className="font-semibold text-title truncate">
                {prevProject.title}
              </p>
              <p className="text-xs text-ink-secondary truncate">
                {prevProject.category}
              </p>
            </GlassCard>
          </Link>
          <Link
            to={`/projects/${nextProject.id}`}
            state={{ category: fromCategory }}
          >
            <GlassCard hover className="h-full space-y-1 sm:text-right">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-muted sm:justify-end">
                Next project
                <ArrowRight size={12} />
              </span>
              <p className="font-semibold text-title truncate">
                {nextProject.title}
              </p>
              <p className="text-xs text-ink-secondary truncate">
                {nextProject.category}
              </p>
            </GlassCard>
          </Link>
        </div>
      )}
    </div>
  );
}
